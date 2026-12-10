// ============================================
// Series Group Card — R3 (Layout Redesign)
// ============================================
// Aynı seriesGroupId'ye sahip 2+ MediaItem'ı tek bir aç/kapat kart altında
// toplar. R3 turunda görsel/yerleşim güçlendirildi: featured-collection
// hissi veren header, üst accent şeridi, sağda kompakt ilerleme paneli ve
// child item'lar için daha temiz bir iç container. Veri/logic akışı
// (computeGroupProgress, getOngoingItem, describeOngoingLabel, props
// arayüzü) aynen korunuyor. Child kartlar hâlâ MediaCard.

"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronUp, Layers, Plus, Pencil } from "lucide-react";
import { MediaItem, withMediaClassification } from "@/lib/types";
import { MediaItemGroup } from "@/lib/series-group";
import { getProgressLabel } from "@/lib/progress";
import MediaCard from "@/components/media-card";
import { MediaClassificationBadges } from "@/components/theme-accent";

interface SeriesGroupCardProps {
  group: MediaItemGroup;
  onIncrement: (id: string) => void;
  onComplete: (id: string) => void;
  onEdit: (item: MediaItem) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (item: MediaItem) => void;
  onAddRelatedParts?: (item: MediaItem) => void;
  resolveRelatedAction?: (item: MediaItem) => { canAdd: boolean; label: string };
  onOpenGroupEdit?: (item: MediaItem) => void;
  // R18.3: Child MediaCard'lara hızlı puanlama prop'unu geçirmek için passthrough.
  onUpdateRating?: (id: string, rating: number | null) => void;
}

function isItemCompleted(item: MediaItem): boolean {
  if (item.status === "completed") return true;
  if (item.totalProgress > 0 && item.currentProgress >= item.totalProgress) {
    return true;
  }
  return false;
}

function isItemActive(item: MediaItem): boolean {
  if (item.status === "watching" || item.status === "reading") return true;
  if (
    item.status !== "completed" &&
    item.status !== "dropped" &&
    item.currentProgress > 0 &&
    (item.totalProgress === 0 || item.currentProgress < item.totalProgress)
  ) {
    return true;
  }
  return false;
}

function getOngoingItem(items: MediaItem[]): MediaItem | undefined {
  // groupMediaItems zaten orderIndex/seasonNumber sıralı veriyor.
  return items.find(isItemActive) ?? items.find((it) => !isItemCompleted(it));
}

function shortTitle(title: string | undefined, max = 32): string {
  if (!title) return "Parça";
  const trimmed = title.trim();
  if (trimmed.length <= max) return trimmed;
  return trimmed.slice(0, max - 1).trimEnd() + "…";
}

/**
 * Devam edilen parça için kullanıcıya gösterilecek kısa label.
 * orderIndex/releaseYear ASLA "Parça X" olarak gösterilmez — onlar yalnızca
 * sıralama hint'idir. Güvenilir sezon/role bilgisi yoksa item title'ından
 * kısa, okunur bir başlık döner.
 */
function describeOngoingLabel(item: MediaItem): string {
  if (typeof item.seasonNumber === "number" && item.seasonNumber > 0) {
    return `Sezon ${item.seasonNumber}`;
  }
  switch (item.seriesRelationType) {
    case "season":
      return shortTitle(item.title);
    case "movie":
      return "Film";
    case "ova":
      return "OVA";
    case "ona":
      return "ONA";
    case "special":
      return "Special";
    case "recap":
      return "Recap";
    case "spin_off":
      return "Spin-off";
    case "side_story":
      return "Yan Hikaye";
    default:
      return shortTitle(item.title);
  }
}

/**
 * Grup için, child item'ların currentProgress/totalProgress toplamına dayalı
 * yüzde hesaplar. totalProgress yoksa fallback olarak completed/total oranı kullanılır.
 */
function computeGroupProgress(items: MediaItem[]): {
  percent: number;
  current: number;
  total: number;
  hasUnitTotals: boolean;
} {
  let current = 0;
  let total = 0;
  let hasUnitTotals = false;
  for (const it of items) {
    const t = typeof it.totalProgress === "number" ? it.totalProgress : 0;
    const c = typeof it.currentProgress === "number" ? it.currentProgress : 0;
    if (t > 0) {
      hasUnitTotals = true;
      total += t;
      current += Math.min(Math.max(c, 0), t);
    }
  }
  if (hasUnitTotals && total > 0) {
    return {
      percent: Math.round((current / total) * 100),
      current,
      total,
      hasUnitTotals: true,
    };
  }
  // Fallback: completed/total parça oranı (eski davranış)
  const completedCount = items.filter(isItemCompleted).length;
  const totalCount = items.length;
  return {
    percent: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    current: completedCount,
    total: totalCount,
    hasUnitTotals: false,
  };
}

export default function SeriesGroupCard({
  group,
  onIncrement,
  onComplete,
  onEdit,
  onDelete,
  onToggleFavorite,
  onOpenDetail,
  onAddRelatedParts,
  resolveRelatedAction,
  onOpenGroupEdit,
  onUpdateRating,
}: SeriesGroupCardProps) {
  const [open, setOpen] = useState(false);

  const items = group.items;
  const total = items.length;
  const completed = items.filter(isItemCompleted).length;

  // yüzde, child item'ların gerçek progress toplamına göre hesaplanır.
  // currentProgress/totalProgress değişince anında güncellenir.
  const groupProgress = computeGroupProgress(items);
  const percent = groupProgress.percent;

  // Toplam bilinen birim (bölüm/chapter) — child'lardan toplanır; bilinmeyen
  // (totalProgress=0) child'lar dahil edilmez.
  const unitTotal = groupProgress.hasUnitTotals ? groupProgress.total : 0;
  const unitCurrent = groupProgress.hasUnitTotals ? groupProgress.current : 0;

  const cover = items[0]?.coverImage;
  const title = group.seriesGroupTitle || items[0]?.title || "Seri";

  const allSeasons = items.every((it) => it.seriesRelationType === "season");
  const partsLabel = allSeasons ? "sezon" : "parça";
  const firstType = items[0]?.type;
  const sameType = firstType && items.every((it) => it.type === firstType);

  // Devam edilen parça (varsa)
  const ongoing = getOngoingItem(items);
  const ongoingLabel = ongoing ? describeOngoingLabel(ongoing) : null;
  const ongoingProgressLabel = ongoing ? getProgressLabel(ongoing.type) : "";

  // Grup seviyesinde "Sezon/Parça Ekle" — temsilci olarak ilk item kullanılır
  // (TVmaze season grupları için hepsi aynı showId'yi paylaşır).
  const representative = items[0];
  const groupRelated = representative && resolveRelatedAction
    ? resolveRelatedAction(representative)
    : undefined;
  const canAddAtGroupLevel =
    !!groupRelated?.canAdd && !!onAddRelatedParts && !!representative;

  // Obi: grup kartı düz yüzeydir; dünya rengi kapağın altındaki kuşakta.
  const groupTheme = representative ? withMediaClassification(representative).theme : null;
  const obiClass =
    groupTheme === "east" ? "obi-east" : groupTheme === "screen" ? "obi-screen" : groupTheme === "library" ? "obi-arch" : "obi-other";
  const secondaryButton =
    "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--app-border-strong)] px-3 text-[14px] font-medium text-[var(--app-text-secondary)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]";

  return (
    <div
      className={`expandable-title-card ${obiClass} relative overflow-hidden rounded-md border bg-[var(--app-card-bg)] transition-colors ${
        open ? "border-[var(--app-border-strong)]" : "border-[var(--app-border)] hover:border-[var(--app-border-strong)]"
      } ${open ? "md:col-span-2 2xl:col-span-3" : ""}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="grid w-full cursor-pointer grid-cols-[auto_1fr] gap-4 p-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--app-focus)] sm:grid-cols-[auto_1fr_auto] sm:p-4"
        aria-expanded={open}
      >
        <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded bg-[var(--app-surface-3)]">
          {cover ? (
            <Image src={cover} alt="" fill unoptimized sizes="96px" className="object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center">
              <Layers className="h-6 w-6 text-[var(--app-text-muted)]" />
            </div>
          )}
          <span className="obi-band absolute inset-x-0 bottom-0 px-2 py-1.5 text-[12px] font-semibold leading-none">
            Seri · {total}
          </span>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <h3 className="expandable-card-title min-h-[2.5rem] text-[18px] font-semibold leading-tight tracking-[-0.01em] text-[var(--app-text-primary)]">
            {title}
          </h3>
          <p className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-[var(--app-text-muted)]">
            <span><span className="font-semibold tabular-nums text-[var(--app-text-secondary)]">{total}</span> {partsLabel}</span>
            <span aria-hidden="true">·</span>
            <span><span className="font-semibold tabular-nums text-[var(--app-success)]">{completed}</span> tamamlandı</span>
            {unitTotal > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{unitCurrent}/{unitTotal}</span>
              </>
            )}
          </p>
          {sameType && <MediaClassificationBadges item={group.items[0]} compact />}
          {ongoingLabel && completed < total && (
            <p className="text-[13px] text-[var(--app-text-muted)]">
              Devam: <span className="font-medium text-[var(--app-text-primary)]">{ongoingLabel}</span>
              {ongoing && ongoing.totalProgress > 0 && (
                <span className="ml-1 tabular-nums">
                  ({ongoing.currentProgress}/{ongoing.totalProgress} {ongoingProgressLabel})
                </span>
              )}
            </p>
          )}
        </div>

        <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:min-w-[120px] sm:flex-col sm:items-end">
          <div className="w-full flex-1 sm:flex-none">
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <span className="text-[13px] text-[var(--app-text-muted)]">İlerleme</span>
              <span className="text-[15px] font-semibold tabular-nums text-[var(--app-text-primary)]">%{percent}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-sm bg-[var(--app-surface-3)]">
              <div className="obi-band h-full transition-[width] duration-500 ease-out" style={{ width: `${percent}%` }} />
            </div>
          </div>
          <span className="text-[var(--app-text-muted)]">
            {open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </span>
        </div>
      </button>

      {(canAddAtGroupLevel || (onOpenGroupEdit && representative)) && (
        <div className="-mt-1 flex flex-wrap items-center gap-2 px-3 pb-3 sm:px-4">
          {canAddAtGroupLevel && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (representative && onAddRelatedParts) {
                  onAddRelatedParts(representative);
                }
              }}
              className={secondaryButton}
            >
              <Plus className="h-4 w-4" />
              {groupRelated?.label ?? "Sezon Ekle"}
            </button>
          )}
          {onOpenGroupEdit && representative && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenGroupEdit(representative);
              }}
              title="Grup başlığını düzenle"
              className={secondaryButton}
            >
              <Pencil className="h-3.5 w-3.5" />
              Grubu Düzenle
            </button>
          )}
        </div>
      )}

      {open && (
        <div className="border-t border-[var(--app-border)] bg-[var(--app-surface-1)] p-3 sm:p-4">
          <div className="obi-grid">
            {items.map((child) => {
              const related = resolveRelatedAction?.(child);
              return (
                <MediaCard
                  key={child.id}
                  item={child}
                  onIncrement={onIncrement}
                  onComplete={onComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleFavorite={onToggleFavorite}
                  onOpenDetail={onOpenDetail}
                  onAddRelatedParts={onAddRelatedParts}
                  relatedPartsLabel={related?.label}
                  canAddRelatedParts={related?.canAdd ?? false}
                  onOpenGroupEdit={onOpenGroupEdit}
                  onUpdateRating={onUpdateRating}
                />
              );
            })}
            {canAddAtGroupLevel && (
              <button
                type="button"
                onClick={() => {
                  if (representative && onAddRelatedParts) {
                    onAddRelatedParts(representative);
                  }
                }}
                className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-[var(--app-border-strong)] text-[14px] font-medium text-[var(--app-text-secondary)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
              >
                <Plus className="h-5 w-5" />
                <span>{groupRelated?.label ?? "Sezon / Parça Ekle"}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

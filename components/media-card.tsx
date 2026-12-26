// ============================================
// Medya Kartı — Obi
// ============================================
// Kapak sahnede, durum kuşakta. Kapağın alt kısmını eserin dünya renginde
// (Doğu vermilyon, Kadraj kobalt, Arşiv okra) düz bir kuşak sarar; durum ve
// ilerleme sayısı orada okunur. Kart dar bir kapsayıcıda poster, geniş bir
// kapsayıcıda (liste görünümü) yatay düzene geçer (container query).
//
// Davranış önceki sürümle aynı: +1 / Tamamla, düzenle, sil, grup düzenle,
// detay, hızlı puanlama popover'ı ve favori kurdelesi. Bilinmeyen toplam
// (totalProgress = 0) "??" ve ölçersiz kuşakla gösterilir.

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Plus,
  Check,
  Pencil,
  Trash2,
  Heart,
  Star,
  StickyNote,
  Layers,
} from "lucide-react";
import { MediaItem, withMediaClassification } from "@/lib/types";
import {
  getProgressLabel,
  getProgressPercent,
  getStatusLabel,
  getIncrementLabel,
  isMovieLike,
} from "@/lib/progress";
import { resolveMediaBadgeLabels } from "@/components/theme-accent";
import { MediaCardShell } from "@/components/media-card-shell";

interface MediaCardProps {
  item: MediaItem;
  onIncrement: (id: string) => void;
  onComplete: (id: string) => void;
  onEdit: (item: MediaItem) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (item: MediaItem) => void;
  onAddRelatedParts?: (item: MediaItem) => void;
  relatedPartsLabel?: string;
  canAddRelatedParts?: boolean;
  onOpenGroupEdit?: (item: MediaItem) => void;
  // R18.3: Hızlı puanlama. Sağlanmazsa puan rozeti yine görünür ama tıklanmaz.
  onUpdateRating?: (id: string, rating: number | null) => void;
}

function obiClassFor(item: MediaItem): string {
  const theme = withMediaClassification(item).theme;
  if (theme === "east") return "obi-east";
  if (theme === "screen") return "obi-screen";
  if (theme === "library") return "obi-arch";
  return "obi-other";
}

const iconAction =
  "grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-md text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

export default function MediaCard({
  item,
  onIncrement,
  onComplete,
  onEdit,
  onDelete,
  onToggleFavorite,
  onOpenDetail,
  onAddRelatedParts,
  relatedPartsLabel = "Parça Ekle",
  canAddRelatedParts = false,
  onOpenGroupEdit,
  onUpdateRating,
}: MediaCardProps) {
  const [ratingOpen, setRatingOpen] = useState(false);
  const ratingWrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ratingOpen) return;
    const onPointer = (e: MouseEvent) => {
      if (ratingWrapRef.current && !ratingWrapRef.current.contains(e.target as Node)) {
        setRatingOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRatingOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [ratingOpen]);

  const canRate = !!onUpdateRating;
  const hasKnownTotal = item.totalProgress > 0;
  const percent = hasKnownTotal ? getProgressPercent(item.currentProgress, item.totalProgress) : 0;
  const progressLabel = getProgressLabel(item.type);
  // Bilinmeyen toplam hiçbir zaman "bitti" sayılmaz; kullanıcı serbestçe artırır.
  const isFinished = hasKnownTotal && item.currentProgress >= item.totalProgress;
  const isCompleted = item.status === "completed";
  const isMovie = isMovieLike(item);
  const incrementLabel = getIncrementLabel(item.type);
  const hasSeasonInfo = item.numberOfSeasons || item.numberOfEpisodes || item.seasonNumber;
  const isBook = item.type === "book";
  const hasAuthors = item.authors && item.authors.length > 0;
  const isFavorite = item.favorite || false;
  const hasRating = item.userRating != null;
  const hasTags = item.tags && item.tags.length > 0;
  const hasNotes = item.personalNotes && item.personalNotes.trim().length > 0;
  const badge = resolveMediaBadgeLabels(item);
  const metaLine = [badge.main, badge.subType].filter(Boolean).join(" · ");
  const incrementDisabled = isCompleted || isFinished;

  return (
    <MediaCardShell className={`media-card obi-card obi-card-container expandable-title-card ${obiClassFor(item)}`}>
      <div className="obi-card-layout">
        {/* === Kapak + kuşak === */}
        <div className="obi-card-cover relative">
          <button
            type="button"
            onClick={() => onOpenDetail(item)}
            aria-label={`${item.title} detaylarını aç`}
            className="relative block aspect-[2/3] w-full cursor-pointer overflow-hidden bg-[var(--app-surface-3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--app-focus)]"
          >
            <Image src={item.coverImage} alt="" fill unoptimized sizes="200px" className="obi-cover-img object-cover" />
          </button>

          {/* Kuşak: dünya rengi, durum ve ilerleme. */}
          <div className="obi-cover-band obi-band pointer-events-none absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-2">
            <p className="text-[12px] font-semibold leading-none text-white/90">{getStatusLabel(item.status)}</p>
            {isMovie ? (
              <p className="obi-display mt-1.5 text-[22px] text-white">
                {isCompleted ? "İzlendi" : item.status === "planning" ? "İzlenecek" : "Film"}
                {item.releaseYear ? <span className="ml-1.5 text-[15px] text-white/75 tabular-nums">{item.releaseYear}</span> : null}
              </p>
            ) : (
              <p className="obi-display mt-1.5 text-[24px] tabular-nums text-white">
                {item.currentProgress}
                <span className="text-[16px] text-white/75"> / {hasKnownTotal ? item.totalProgress : "??"}</span>
                <span className="ml-1 text-[12px] font-semibold tracking-normal text-white/75">{progressLabel}</span>
              </p>
            )}
            {!isMovie && (
              <div className="obi-band-meter mt-2" aria-hidden="true">
                {hasKnownTotal && <i style={{ width: `${percent}%` }} />}
              </div>
            )}
          </div>

          {/* === Favori kurdelesi (kapağın sağ üstü) === */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            title={isFavorite ? "Favoriden Çıkar" : "Favoriye Ekle"}
            aria-label={isFavorite ? `${item.title} favorilerden çıkar` : `${item.title} favorilere ekle`}
            aria-pressed={isFavorite}
            className="absolute right-3 top-0 z-30 inline-flex h-11 w-9 cursor-pointer items-start justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]"
          >
            <span
              data-favorite-ribbon={isFavorite ? "active" : "inactive"}
              className={`inline-flex h-9 w-6 items-start justify-center transition-colors duration-200 ${
                isFavorite
                  ? "bg-rose-600 text-white"
                  : "bg-[color-mix(in_srgb,var(--app-surface-elevated)_88%,transparent)] text-[var(--app-text-secondary)] shadow-[inset_0_0_0_1px_var(--app-border-strong),0_2px_5px_rgba(0,0,0,0.18)] drop-shadow-[0_2px_2px_var(--app-shadow)] hover:text-rose-500"
              }`}
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 58%, 0 100%)" }}
              aria-hidden="true"
            >
              <Heart
                className={`mt-1.5 h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-200 ${
                  isFavorite ? "fill-current scale-110" : "scale-100"
                }`}
                strokeWidth={isFavorite ? 1.5 : 1.75}
              />
            </span>
          </button>

          {/* === Puan rozeti (kapağın sol üstü) === */}
          {(hasRating || canRate) && (
            <div ref={ratingWrapRef} className="absolute left-2 top-2 z-20">
              {canRate ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRatingOpen((v) => !v);
                  }}
                  aria-haspopup="menu"
                  aria-expanded={ratingOpen}
                  aria-label={hasRating ? "Puanı değiştir" : "Puan ver"}
                  title={hasRating ? "Puanı değiştir" : "Puan ver"}
                  className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-md bg-[#111114]/85 text-[13px] font-semibold tabular-nums text-white transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    hasRating
                      ? "px-2"
                      : "w-7 justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
                  }`}
                >
                  <Star className={`h-3.5 w-3.5 ${hasRating ? "fill-amber-300 text-amber-300" : ""}`} />
                  {hasRating && <span className="leading-none">{item.userRating}</span>}
                </button>
              ) : (
                <span className="inline-flex h-7 items-center gap-1 rounded-md bg-[#111114]/85 px-2 text-[13px] font-semibold tabular-nums text-white">
                  <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                  <span className="leading-none">{item.userRating}</span>
                </span>
              )}

              {canRate && ratingOpen && (
                <div
                  role="menu"
                  aria-label="Hızlı puanlama"
                  className="absolute left-0 top-full z-30 mt-1.5 w-[11.5rem] rounded-md border border-[var(--app-border-strong)] bg-[var(--app-surface-elevated)] p-2 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55)]"
                >
                  <div className="grid grid-cols-5 gap-1">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
                      const isCurrent = item.userRating === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isCurrent}
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateRating?.(item.id, n);
                            setRatingOpen(false);
                          }}
                          className={`h-8 cursor-pointer rounded text-[13px] font-semibold tabular-nums transition-colors ${
                            isCurrent
                              ? "bg-[var(--app-text-primary)] text-[var(--app-bg)]"
                              : "text-[var(--app-text-secondary)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
                          }`}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                  {hasRating && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateRating?.(item.id, null);
                        setRatingOpen(false);
                      }}
                      className="mt-2 w-full cursor-pointer rounded border border-[var(--app-border)] px-2 py-1.5 text-[12px] font-medium text-[var(--app-text-muted)] transition-colors hover:text-[var(--app-danger)]"
                    >
                      Puanı Temizle
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* === Gövde === */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
          <div className="min-w-0 pr-7">
            <h3 className="expandable-card-title min-h-[2.25rem] min-w-0 break-words text-[15px] font-semibold leading-[1.125rem] tracking-[-0.01em] text-[var(--app-text-primary)]">
              {item.title}
            </h3>
          </div>

          <p className="flex min-w-0 items-center gap-1.5 text-[13px] text-[var(--app-text-muted)]">
            <span className="truncate">{metaLine}</span>
            {hasNotes && (
              <span title="Kişisel not var" className="shrink-0">
                <StickyNote className="h-3.5 w-3.5" aria-label="Kişisel not var" />
              </span>
            )}
          </p>

          {/* Geniş (liste) düzende ek bilgiler */}
          <div className="hidden min-w-0 flex-col gap-1.5 text-[13px] text-[var(--app-text-muted)] @[520px]:flex">
            {hasSeasonInfo && (
              <span>
                {item.seriesRelationType === "season" && item.seasonNumber && `Sezon ${item.seasonNumber}`}
                {item.seriesRelationType === "season" && item.seasonNumber && item.numberOfEpisodes && " · "}
                {item.seriesRelationType !== "season" && item.numberOfSeasons && `${item.numberOfSeasons} sezon`}
                {item.seriesRelationType !== "season" && item.numberOfSeasons && item.numberOfEpisodes && " · "}
                {item.numberOfEpisodes && `${item.numberOfEpisodes} bölüm`}
              </span>
            )}
            {isBook && hasAuthors && (
              <span className="truncate">
                {item.authors!.slice(0, 2).join(", ")}
                {item.authors!.length > 2 && ` +${item.authors!.length - 2}`}
              </span>
            )}
            {!isBook && item.genres && item.genres.length > 0 && (
              <span className="truncate">{item.genres.slice(0, 4).join(" · ")}</span>
            )}
            {hasTags && (
              <span className="truncate text-[var(--app-text-secondary)]">
                {item.tags!.slice(0, 4).map((tag) => `#${tag}`).join("  ")}
              </span>
            )}
          </div>

          {canAddRelatedParts && onAddRelatedParts && (
            <button
              type="button"
              onClick={() => onAddRelatedParts(item)}
              className="inline-flex w-fit cursor-pointer items-center gap-1 rounded-md border border-[var(--app-border-strong)] px-2.5 py-1 text-[13px] font-medium text-[var(--app-text-secondary)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
            >
              <Plus className="h-3.5 w-3.5" />
              {relatedPartsLabel}
            </button>
          )}

          {/* === Eylemler === */}
          <div className="mt-auto flex flex-col gap-1.5 pt-1 @[520px]:flex-row @[520px]:items-center">
            {isMovie ? (
              <button
                type="button"
                onClick={() => onComplete(item.id)}
                disabled={isCompleted}
                className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[var(--app-text-primary)] px-3 text-[14px] font-semibold text-[var(--app-bg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:bg-[var(--app-surface-3)] disabled:text-[var(--app-text-muted)] @[520px]:w-auto"
              >
                <Check className="h-4 w-4" />
                <span>{isCompleted ? "Tamamlandı" : "İzlendi"}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onIncrement(item.id)}
                disabled={incrementDisabled}
                className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[var(--app-text-primary)] px-3 text-[14px] font-semibold text-[var(--app-bg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:bg-[var(--app-surface-3)] disabled:text-[var(--app-text-muted)] @[520px]:w-auto"
              >
                <Plus className="h-4 w-4" />
                <span>{incrementLabel}</span>
              </button>
            )}
            <div className="flex items-center justify-between gap-0.5 @[520px]:ml-auto @[520px]:justify-end">
              {!isMovie && (
                <button
                  type="button"
                  onClick={() => onComplete(item.id)}
                  disabled={isCompleted}
                  title={isCompleted ? "Tamamlandı" : "Tamamla"}
                  aria-label={isCompleted ? "Tamamlandı" : "Tamamla"}
                  className={iconAction}
                >
                  <Check className="h-4 w-4" />
                </button>
              )}
              <button type="button" onClick={() => onEdit(item)} title="Düzenle" aria-label="Düzenle" className={iconAction}>
                <Pencil className="h-3.5 w-3.5" />
              </button>
              {onOpenGroupEdit && (
                <button type="button" onClick={() => onOpenGroupEdit(item)} title="Grup Düzenle" aria-label="Grup Düzenle" className={iconAction}>
                  <Layers className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                title="Sil"
                aria-label="Sil"
                className={`${iconAction} hover:text-[var(--app-danger)]`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MediaCardShell>
  );
}

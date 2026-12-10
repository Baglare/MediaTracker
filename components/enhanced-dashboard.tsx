"use client";

import {
  Activity,
  BookOpen,
  CheckCircle,
  Clock,
  Heart,
  LayoutGrid,
  PlayCircle,
  Star,
} from "lucide-react";
import MediaCard from "./media-card";
import { DashboardStats } from "@/lib/dashboard-stats";
import type {
  DashboardWidgetId,
  LayoutWidgetPreference,
} from "@/lib/personalization/layout-types";
import { resolveChartPaletteStatuses } from "@/lib/personalization/chart-palette-registry";
import type {
  ChartPaletteId,
  WorldThemeKey,
} from "@/lib/personalization/types";
import {
  formatProgressLogAction,
  formatProgressLogDateTime,
  formatProgressLogDetail,
  getDisplayProgressLogs,
} from "@/lib/activity-log";
import { MediaItem, ProgressLog, withMediaClassification } from "@/lib/types";

interface EnhancedDashboardProps {
  stats: DashboardStats;
  mediaList: MediaItem[];
  progressLogs: ProgressLog[];
  onSelectMedia: (item: MediaItem) => void;
  onIncrement: (id: string) => void;
  onComplete: (id: string) => void;
  onEdit: (item: MediaItem) => void;
  onToggleFavorite: (id: string) => void;
  onDeleteMedia: (id: string) => void;
  onUpdateRating?: (id: string, rating: number | null) => void;
  widgetPreferences: Array<LayoutWidgetPreference<DashboardWidgetId>>;
  chartPaletteId: ChartPaletteId;
  followWorldCompletedColor: boolean;
  chartWorld: WorldThemeKey;
}

type SegmentTone = "amber" | "emerald" | "violet" | "sky" | "rose" | "zinc";

function progressRatio(item: MediaItem): number {
  return item.totalProgress > 0 ? item.currentProgress / item.totalProgress : -1;
}

const TONE_FILL: Record<SegmentTone, string> = {
  amber: "bg-[var(--app-warning)]",
  emerald: "bg-[var(--app-success)]",
  violet: "bg-[var(--app-accent)]",
  sky: "bg-[var(--app-secondary-accent)]",
  rose: "bg-[var(--app-danger)]",
  zinc: "bg-[var(--app-text-muted)]",
};

function SectionTitle({
  icon: Icon,
  title,
  count,
  hint,
  compact = false,
}: {
  icon: typeof Activity;
  title: string;
  count?: number;
  hint?: string;
  compact?: boolean;
}) {
  return (
    <div className={`${compact ? "mb-3.5" : "mb-4"} flex flex-wrap items-center justify-between gap-x-3 gap-y-1`}>
      <div className="flex min-w-0 items-center gap-2.5">
        <Icon className="h-[18px] w-[18px] shrink-0 text-[var(--app-text-muted)]" aria-hidden="true" />
        {compact ? (
          <h3 className="truncate text-[16px] font-semibold text-[var(--app-text-primary)]">{title}</h3>
        ) : (
          <h2 className="truncate text-[20px] font-semibold tracking-[-0.01em] text-[var(--app-text-primary)]">{title}</h2>
        )}
        {typeof count === "number" && (
          <span className="shrink-0 text-[15px] tabular-nums text-[var(--app-text-muted)]">{count}</span>
        )}
      </div>
      {hint && <span className="text-[13px] text-[var(--app-text-muted)]">{hint}</span>}
    </div>
  );
}

function MiniBar({
  label,
  value,
  total,
  tone = "amber",
  color,
  valueUnit,
}: {
  label: string;
  value: number;
  total: number;
  tone?: SegmentTone;
  color?: string;
  valueUnit?: string;
}) {
  const width = total > 0 ? Math.max(value > 0 ? 3 : 0, Math.round((value / total) * 100)) : 0;
  return (
    <div className="min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="truncate text-[14px] text-[var(--app-text-secondary)]">{label}</span>
        <span className="shrink-0 text-[13px] tabular-nums text-[var(--app-text-muted)]">{value}{valueUnit ? ` ${valueUnit}` : ""}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-sm bg-[var(--app-surface-3)]">
        <div
          className={`h-full rounded-sm ${color ? "" : TONE_FILL[tone]}`}
          style={{ width: `${width}%`, ...(color ? { backgroundColor: color } : {}) }}
        />
      </div>
    </div>
  );
}

function EmptyDashboard() {
  return (
    <div className="rounded-md border border-dashed border-[var(--app-border-strong)] px-6 py-16 sm:px-10">
      <LayoutGrid className="h-7 w-7 text-[var(--app-text-muted)]" aria-hidden="true" />
      <h2 className="obi-display mt-4 text-[40px] text-[var(--app-text-primary)]">Kitaplığın henüz boş.</h2>
      <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[var(--app-text-muted)]">
        Kütüphanem sayfasındaki <strong className="font-semibold text-[var(--app-text-secondary)]">Medya ekle</strong> düğmesiyle ilk eserini ekle ya da Keşfet sayfasından ara. Devam ettiklerin, bitirmeye yakın olanlar ve dağılımlar burada görünür.
      </p>
    </div>
  );
}

export default function EnhancedDashboard({
  stats,
  mediaList,
  progressLogs,
  onSelectMedia,
  onIncrement,
  onComplete,
  onEdit,
  onToggleFavorite,
  onDeleteMedia,
  onUpdateRating,
  widgetPreferences,
  chartPaletteId,
  followWorldCompletedColor,
  chartWorld,
}: EnhancedDashboardProps) {
  if (mediaList.length === 0) return <EmptyDashboard />;

  const lastLogAt = new Map<string, number>();
  for (const log of progressLogs) {
    const t = new Date(log.createdAt).getTime();
    const prev = lastLogAt.get(log.mediaId) ?? 0;
    if (t > prev) lastLogAt.set(log.mediaId, t);
  }

  const startedOpenItems = mediaList
    .filter((item) => {
      if (item.status === "watching" || item.status === "reading") return true;
      return (
        item.currentProgress > 0 &&
        item.status !== "completed" &&
        item.status !== "dropped"
      );
    })
    .slice()
    .sort((a, b) => (lastLogAt.get(b.id) ?? 0) - (lastLogAt.get(a.id) ?? 0));

  const nearCompletion = mediaList
    .filter(
      (item) =>
        item.status !== "completed" &&
        item.status !== "dropped" &&
        item.totalProgress > 0 &&
        progressRatio(item) >= 0.75,
    )
    .slice()
    .sort((a, b) => progressRatio(b) - progressRatio(a));

  const ratedItems = mediaList.filter(
    (item) => typeof item.userRating === "number" && Number.isFinite(item.userRating),
  );
  const averageRating =
    ratedItems.length > 0
      ? (ratedItems.reduce((sum, item) => sum + (item.userRating ?? 0), 0) / ratedItems.length).toFixed(1)
      : "—";
  const highRated = ratedItems
    .slice()
    .sort((a, b) => (b.userRating ?? -1) - (a.userRating ?? -1))
    .slice(0, 6);
  const favoritePick = mediaList
    .filter((item) => item.favorite)
    .slice()
    .sort((a, b) => (lastLogAt.get(b.id) ?? 0) - (lastLogAt.get(a.id) ?? 0))
    .slice(0, 3);
  const recentLogs = getDisplayProgressLogs(progressLogs, 8);

  const chartStatuses = resolveChartPaletteStatuses(
    chartPaletteId,
    chartWorld,
    followWorldCompletedColor,
  );
  const statusRows = [
    { label: chartStatuses.inProgress.label, value: stats.inProgressItems, color: chartStatuses.inProgress.segmentColor },
    { label: chartStatuses.completed.label, value: stats.completedItems, color: chartStatuses.completed.segmentColor },
    { label: chartStatuses.planning.label, value: stats.planningItems, color: chartStatuses.planning.segmentColor },
    { label: chartStatuses.paused.label, value: stats.pausedItems, color: chartStatuses.paused.segmentColor },
    { label: chartStatuses.dropped.label, value: stats.droppedItems, color: chartStatuses.dropped.segmentColor },
  ];

  const worldCounts = mediaList.reduce(
    (acc, item) => {
      const cls = withMediaClassification(item);
      if (cls.theme === "east") acc.east += 1;
      else if (cls.theme === "screen") acc.screen += 1;
      else if (cls.theme === "library") acc.library += 1;
      else acc.other += 1;
      return acc;
    },
    { east: 0, screen: 0, library: 0, other: 0 },
  );

  const completionPct =
    stats.totalItems > 0 ? Math.round((stats.completedItems / stats.totalItems) * 100) : 0;

  const renderCard = (item: MediaItem, key?: string) => (
    <MediaCard
      key={key ?? item.id}
      item={item}
      onIncrement={onIncrement}
      onComplete={onComplete}
      onEdit={onEdit}
      onDelete={onDeleteMedia}
      onToggleFavorite={onToggleFavorite}
      onOpenDetail={onSelectMedia}
      onUpdateRating={onUpdateRating}
    />
  );
  const widgetPreference = new Map(
    widgetPreferences.map((preference) => [preference.id, preference]),
  );
  const isWidgetVisible = (id: DashboardWidgetId) =>
    widgetPreference.get(id)?.visible ?? false;
  const widgetOrder = (id: DashboardWidgetId) => ({
    order: widgetPreference.get(id)?.order ?? Number.MAX_SAFE_INTEGER,
  });

  const worldTotal = worldCounts.east + worldCounts.screen + worldCounts.library + worldCounts.other;
  const worldSegments = [
    { key: "east", label: "Doğu", value: worldCounts.east, color: "var(--obi-east)" },
    { key: "screen", label: "Kadraj", value: worldCounts.screen, color: "var(--obi-screen)" },
    { key: "arch", label: "Arşiv", value: worldCounts.library, color: "var(--obi-arch)" },
    { key: "other", label: "Diğer", value: worldCounts.other, color: "var(--obi-other)" },
  ].filter((segment) => segment.value > 0);

  const detailWidgets = (["recent-activity", "world-distribution", "status-distribution"] as const).filter(isWidgetVisible);
  const detailOrder = detailWidgets.length > 0
    ? Math.max(...detailWidgets.map((id) => widgetOrder(id).order))
    : Number.MAX_SAFE_INTEGER;

  const panelClass = "density-card rounded-md border border-[var(--app-border)] bg-[var(--app-card-bg)]";

  return (
    <div className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-9 xl:grid-flow-row-dense xl:grid-cols-3">
      {isWidgetVisible("summary") && (
      <section
        className={`${panelClass} xl:col-span-3`}
        style={widgetOrder("summary")}
        data-dashboard-widget="summary"
        aria-label="Kitaplık özeti"
      >
        <p className="text-[22px] font-semibold leading-snug tracking-[-0.01em] text-[var(--app-text-primary)] sm:text-[24px]">
          {stats.totalItems} eser · {stats.completedItems} tamamlandı · {startedOpenItems.length} devam ediyor · {stats.planningItems} planlandı
        </p>
        <p className="mt-1.5 text-[14px] text-[var(--app-text-muted)]">
          Tamamlanan oranı %{completionPct}{ratedItems.length > 0 ? ` · ortalama puan ${averageRating}` : ""} · {nearCompletion.length} eser bitmeye yakın · son 7 günde {stats.logsThisWeek} ilerleme kaydı
        </p>
        {worldTotal > 0 && (
          <div className="mt-5">
            <div className="obi-split" role="img" aria-label={worldSegments.map((segment) => `${segment.label} ${segment.value}`).join(", ")}>
              {worldSegments.map((segment) => (
                <span key={segment.key} style={{ flexGrow: segment.value, background: segment.color }} />
              ))}
            </div>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[var(--app-text-secondary)] font-bold">
              {worldSegments.map((segment) => (
                <li key={segment.key} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px]" style={{ background: segment.color }} />
                  {segment.label}
                  <span className="tabular-nums text-[var(--app-text-muted)]">{segment.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      )}

      {isWidgetVisible("continue") && startedOpenItems.length > 0 && (
        <section
          className="min-w-0 xl:col-span-3"
          style={widgetOrder("continue")}
          data-dashboard-widget="continue"
        >
          <SectionTitle icon={PlayCircle} title="Devam ediyor" count={startedOpenItems.length} hint="Son ilerlemene göre" />
          <div className="obi-shelf">
            {startedOpenItems.slice(0, 12).map((item) => renderCard(item, `continue-${item.id}`))}
          </div>
        </section>
      )}

      {isWidgetVisible("near-completion") && nearCompletion.length > 0 && (
        <section
          className="min-w-0 xl:col-span-3"
          style={widgetOrder("near-completion")}
          data-dashboard-widget="near-completion"
        >
          <SectionTitle icon={CheckCircle} title="Bitirmeye yakın" count={nearCompletion.length} hint="%75 ve üzeri" />
          <div className="obi-shelf">
            {nearCompletion.slice(0, 12).map((item) => renderCard(item, `near-${item.id}`))}
          </div>
        </section>
      )}

      {isWidgetVisible("high-rated") && highRated.length > 0 && (
        <section
          className="min-w-0 xl:col-span-3"
          style={widgetOrder("high-rated")}
          data-dashboard-widget="high-rated"
        >
          <SectionTitle icon={Star} title="Puanı yüksekler" count={highRated.length} hint="En yüksek puanların" />
          <div className="obi-shelf">
            {highRated.map((item) => renderCard(item, `rated-${item.id}`))}
          </div>
        </section>
      )}

      {isWidgetVisible("favorite-showcase") && favoritePick.length > 0 && (
        <section
          className="min-w-0 xl:col-span-3"
          style={widgetOrder("favorite-showcase")}
          data-dashboard-widget="favorite-showcase"
        >
          <SectionTitle icon={Heart} title="Favorilerden seçki" count={favoritePick.length} />
          <div className="obi-shelf">
            {favoritePick.map((item) => renderCard(item, `favorite-${item.id}`))}
          </div>
        </section>
      )}

      {detailWidgets.length > 0 && (
        // Obi: üç ayrı panel kutusu yerine tek, sakin bir "Ayrıntılar" bölümü.
        // Her sütun kendi widget kimliğini, görünürlüğünü ve sırasını korur;
        // sütunlar yalnız kılçizgiyle ayrılır.
        <section
          className="min-w-0 border-t border-[var(--app-border)] pt-7 xl:col-span-3"
          style={{ order: detailOrder }}
          aria-label="Ayrıntılar"
        >
          <h2 className="mb-5 text-[20px] font-semibold tracking-[-0.01em] text-[var(--app-text-primary)]">Ayrıntılar</h2>
          <div className="grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-10 xl:grid-cols-3 xl:gap-x-0 xl:divide-x xl:divide-[var(--app-border)]">
            {isWidgetVisible("recent-activity") && (
            <div
              className="min-w-0 xl:px-8 xl:first:pl-0 xl:last:pr-0"
              style={widgetOrder("recent-activity")}
              data-dashboard-widget="recent-activity"
            >
              <SectionTitle icon={Activity} title="Son aktiviteler" count={recentLogs.length} compact />
              {recentLogs.length === 0 ? (
                <p className="text-[14px] leading-relaxed text-[var(--app-text-muted)]">Henüz aktivite kaydı yok. Bir karttaki +1 düğmesine basınca burada görünür.</p>
              ) : (
                <ol className="divide-y divide-[var(--app-border)]">
                  {recentLogs.map((log) => (
                    <li key={log.id} className="flex min-w-0 items-start justify-between gap-3 py-2.5 first:pt-0">
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-medium text-[var(--app-text-primary)]">{log.mediaTitle}</p>
                        <p className="mt-0.5 truncate text-[13px] text-[var(--app-text-muted)]">
                          <span className="text-[var(--app-text-secondary)]">{formatProgressLogAction(log)}</span>
                          {" · "}
                          {formatProgressLogDetail(log)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[12px] tabular-nums text-[var(--app-text-muted)]">
                        {formatProgressLogDateTime(log.createdAt)}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            )}

            {isWidgetVisible("world-distribution") && (
            <div
              className="min-w-0 xl:px-8 xl:first:pl-0 xl:last:pr-0"
              style={widgetOrder("world-distribution")}
              data-dashboard-widget="world-distribution"
            >
              <SectionTitle icon={BookOpen} title="Kütüphane dünya dağılımı" count={stats.totalItems} hint="Medya adedi" compact />
              <div className="space-y-3.5">
                <MiniBar label="Doğu · anime, manga, novel" value={worldCounts.east} total={stats.totalItems} color="var(--obi-east)" valueUnit="medya" />
                <MiniBar label="Kadraj · film, dizi" value={worldCounts.screen} total={stats.totalItems} color="var(--obi-screen)" valueUnit="medya" />
                <MiniBar label="Arşiv · kitap" value={worldCounts.library} total={stats.totalItems} color="var(--obi-arch)" valueUnit="medya" />
                {worldCounts.other > 0 && (
                  <MiniBar label="Diğer" value={worldCounts.other} total={stats.totalItems} tone="zinc" valueUnit="medya" />
                )}
              </div>
            </div>
            )}

            {isWidgetVisible("status-distribution") && (
            <div
              className="min-w-0 xl:px-8 xl:first:pl-0 xl:last:pr-0"
              style={widgetOrder("status-distribution")}
              data-dashboard-widget="status-distribution"
            >
              <SectionTitle icon={Clock} title="Durum dağılımı" count={stats.totalItems} compact />
              <div className="space-y-3.5">
                {statusRows.map((row) => (
                  <MiniBar key={row.label} label={row.label} value={row.value} total={stats.totalItems} color={row.color} />
                ))}
              </div>
            </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

"use client";

// ============================================
// Library Control Bar (R5 + R5.1)
// ============================================
// Üst global control panel: arama, "Medya Ekle" + altta mevcut MediaFilters.
//
// R5.1 değişikliği: sort dropdown ve grid/list toggle bu üst bar'dan
// taşındı. Çünkü sort/view yalnızca "Kütüphanem" (singleton) bölümünü
// etkiliyor; kontrolün etkilediği bölüme yakın olması daha sezgisel.
// Bu kontrolleri `LibrarySectionControls` adlı küçük bir export olarak
// dışarı veriyoruz; app/page.tsx onu Kütüphanem SectionHead'inin sağına
// yerleştiriyor.

import { Search, Plus, ArrowUpDown, LayoutGrid, List } from "lucide-react";
import { WorldSwitcher, type ThemeFilter } from "@/components/media-filters";

export type LibrarySort = "recent" | "lastActivity" | "title" | "progress" | "rating";
export type LibraryView = "grid" | "list";

export const SORT_OPTIONS: { value: LibrarySort; label: string }[] = [
  { value: "recent", label: "Son Eklenen" },
  { value: "lastActivity", label: "Son Aktivite" },
  { value: "title", label: "Başlık A–Z" },
  { value: "progress", label: "İlerleme" },
  { value: "rating", label: "Puan" },
];

interface LibraryControlBarProps {
  // Arama
  searchQuery: string;
  onSearchChange: (q: string) => void;

  // R18.1: Bar artık sadece Dünya filtresini barındırıyor; Tür bloğu silindi,
  // Durum bloğu WorldHero altına `StatusFilterRow` olarak ayrıldı.
  themeFilter: ThemeFilter;
  onThemeChange: (theme: ThemeFilter) => void;

  // Üst aksiyon
  onAddMedia: () => void;

  // Sayım göstergesi (opsiyonel)
  resultCount?: number;
}

export default function LibraryControlBar({
  searchQuery,
  onSearchChange,
  themeFilter,
  onThemeChange,
  onAddMedia,
  resultCount,
}: LibraryControlBarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="obi-display text-[44px] text-[var(--app-text-primary)] sm:text-[56px]">Kütüphanem</h1>
        <div className="flex flex-col gap-2.5 sm:w-[min(560px,60%)] sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--app-text-muted)]" />
            <input
              type="text"
              placeholder="Kütüphanende ara: başlık, tür, etiket"
              aria-label="Kütüphanende ara"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`h-10 w-full rounded-md border border-[var(--app-border-strong)] bg-[var(--app-input-bg)] pl-9 text-[15px] text-[var(--app-text-primary)] placeholder:text-[var(--app-text-muted)] transition-colors focus:border-[var(--app-focus)] focus:outline-none ${
                typeof resultCount === "number" ? "pr-12" : "pr-3"
              }`}
            />
            {typeof resultCount === "number" && (
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[13px] tabular-nums text-[var(--app-text-muted)]">
                {resultCount}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onAddMedia}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--app-text-primary)] px-4 text-[15px] font-semibold text-[var(--app-bg)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--app-bg)]"
          >
            <Plus className="h-4 w-4" />
            <span>Medya ekle</span>
          </button>
        </div>
      </div>
      <div className="scrollbar-hide -mx-1 overflow-x-auto overflow-y-hidden px-1">
        <WorldSwitcher activeTheme={themeFilter} onThemeChange={onThemeChange} />
      </div>
    </div>
  );
}

// ============================================
// LibrarySectionControls (R5.1)
// ============================================
// Sort dropdown + grid/list toggle. Yalnızca "Kütüphanem" singleton
// bölümünü etkilediği için section header'ın yanına yerleştiriliyor.

interface LibrarySectionControlsProps {
  sortBy: LibrarySort;
  onSortChange: (s: LibrarySort) => void;
  viewMode: LibraryView;
  onViewChange: (v: LibraryView) => void;
}

export function LibrarySectionControls({
  sortBy,
  onSortChange,
  viewMode,
  onViewChange,
}: LibrarySectionControlsProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Sort */}
      <label className="relative inline-flex items-center" title="Sıralama">
        <ArrowUpDown className="absolute left-2.5 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as LibrarySort)}
          className="h-8 appearance-none rounded-md border border-[var(--app-border)] bg-[var(--app-input-bg)] pl-7 pr-7 text-[13px] font-medium text-[var(--app-text-primary)] cursor-pointer transition-colors hover:bg-[var(--app-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]"
          aria-label="Sıralama"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          className="absolute right-2 w-3 h-3 text-zinc-500 pointer-events-none"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>

      {/* View toggle */}
      <div
        className="inline-flex rounded-md border border-[var(--app-border)] p-0.5"
        role="group"
        aria-label="Görünüm"
      >
        <button
          type="button"
          onClick={() => onViewChange("grid")}
          className={`px-2 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
            viewMode === "grid"
              ? "bg-zinc-800 text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
          title="Grid görünüm"
          aria-pressed={viewMode === "grid"}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onViewChange("list")}
          className={`px-2 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
            viewMode === "list"
              ? "bg-zinc-800 text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
          title="Liste görünüm"
          aria-pressed={viewMode === "list"}
        >
          <List className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

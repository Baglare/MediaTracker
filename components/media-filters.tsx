// ============================================
// Medya Filtreleme Bileşenleri (R18.1)
// ============================================
// R18.1: Eski tek "MediaFilters" paneli üç bloktan (Dünya / Tür / Durum)
// ibaretti; "Tür" bloğu Doğu/Kadraj/Arşiv arasında simetrisiz ve WorldHero
// alt pill'leri ile fonksiyon olarak çakışıyordu. Bu turda:
//   - Tür bloğu **kaldırıldı**. Tür seçimi artık tamamen WorldHero alt
//     pill'leri üzerinden yapılır (Doğu→eastSubFilter, Kadraj/Arşiv→typeFilter).
//   - Dünya filtresi daha belirgin bir **segmented control**'e (`WorldSwitcher`)
//     dönüştürüldü; LibraryControlBar'da öne çıkar.
//   - Durum filtresi `StatusFilterRow` adıyla bağımsız, sakin bir alt-satır
//     olarak ayrıldı; sayfa hiyerarşisinde WorldHero'nun **altına** yerleşir.
//
// Tip ve değer setleri korunur (R18 normalize'ı, world-hero ve page.tsx
// hâlâ bu tipleri tüketir). State semantikleri aynı; sadece kompozisyon değişti.

"use client";

import { MediaStatus } from "@/lib/types";

// V5A.1 / R9: Üst seviye "Dünya" filtresi.
// "all"     — Tümü
// "east"    — Doğu (anime + manga + novel; light/web/visual novel dahil)
// "screen"  — Kadraj (tv + movie + miniseries/documentary benzeri ekran medyaları)
// "library" — Arşiv (book — klasik kitap/okuma)
export type ThemeFilter = "all" | "east" | "screen" | "library";

// V5A.1: Doğu seçiliyken aktifleşen ikinci seviye alt filtre.
export type EastSubFilter = "all" | "anime" | "manga" | "novel";

// ----- Dünya switcher (R18.1) -----

interface WorldSwitcherProps {
  activeTheme: ThemeFilter;
  onThemeChange: (theme: ThemeFilter) => void;
}

const WORLD_OPTIONS: { label: string; value: ThemeFilter; kinds: string; band: string }[] = [
  { label: "Tümü", value: "all", kinds: "her şey", band: "var(--app-text-primary)" },
  { label: "Doğu", value: "east", kinds: "anime · manga · novel", band: "var(--obi-east)" },
  { label: "Kadraj", value: "screen", kinds: "film · dizi", band: "var(--obi-screen)" },
  { label: "Arşiv", value: "library", kinds: "kitap", band: "var(--obi-arch)" },
];

/**
 * Obi: Dünya seçimi standart bir sekme şerididir. Her sekme dünyanın adını
 * ve içerdiği türleri birlikte yazar ("Doğu · anime, manga, novel"); aktif
 * sekmenin altında o dünyanın kuşak renginde kalın bir çizgi durur.
 */
export function WorldSwitcher({ activeTheme, onThemeChange }: WorldSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Dünya"
      className="flex w-max min-w-full flex-nowrap items-stretch gap-1 border-b border-[var(--app-border)]"
    >
      {WORLD_OPTIONS.map((opt) => {
        const isActive = activeTheme === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onThemeChange(opt.value)}
            className={`group relative -mb-px flex shrink-0 cursor-pointer flex-col items-start px-4 pb-2.5 pt-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] ${
              isActive ? "text-[var(--app-text-primary)]" : "text-[var(--app-text-muted)] hover:text-[var(--app-text-primary)]"
            }`}
          >
            <span className="flex items-center gap-2 text-[16px] font-semibold">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px]" style={{ background: opt.band }} />
              {opt.label}
            </span>
            <span className="mt-0.5 pl-[18px] text-[12px] font-medium text-[var(--app-text-muted)]">{opt.kinds}</span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-2 bottom-0 h-[3px] rounded-t transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
              style={{ background: opt.band }}
            />
          </button>
        );
      })}
    </div>
  );
}

// ----- Durum filtresi (R18.1) -----

interface StatusFilterRowProps {
  activeStatus: MediaStatus | "active" | "all";
  onStatusChange: (status: MediaStatus | "active" | "all") => void;
}

const STATUS_OPTIONS: { label: string; value: MediaStatus | "active" | "all" }[] = [
  { label: "Tümü", value: "all" },
  { label: "Devam Ediyor", value: "active" },
  { label: "Planlandı", value: "planning" },
  { label: "Tamamlandı", value: "completed" },
  { label: "Duraklatıldı", value: "paused" },
  { label: "Bırakıldı", value: "dropped" },
];

/**
 * R18.1: Eski "Durum" pill grubu WorldHero'nun altına bağımsız bir satır
 * olarak taşındı. "Daha sakin, modern, kompakt" tasarım hedefi:
 *   - Eyebrow label ("Durum") küçük + uppercase tracking
 *   - Pill'ler hafif, ring-only; aktif state ince fuchsia accent
 *   - flex-wrap ile dar ekranda alt satıra düşer
 */
export function StatusFilterRow({ activeStatus, onStatusChange }: StatusFilterRowProps) {
  return (
    // R20: Mobilde "Durum" label'ı üstte, chip'ler altta yatay scroll'a
    // (flex-nowrap + overflow-x-auto) düşer. sm+'da eski tek-satır flex-wrap
    // davranışı korunur. Chip yüksekliği h-8 → daha rahat dokunma.
    <div className="flex flex-col sm:flex-row sm:items-center sm:flex-wrap gap-y-1.5 sm:gap-x-3 sm:gap-y-2">
      <span className="text-[13px] font-semibold text-[var(--app-text-secondary)] shrink-0">
        Durum
      </span>
      <div className="-mx-1 flex sm:flex-wrap items-center gap-1.5 overflow-x-auto sm:overflow-visible scrollbar-hide px-1 touch-pan-x">
        {STATUS_OPTIONS.map((opt) => {
          const isActive = activeStatus === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onStatusChange(opt.value)}
              className={`inline-flex h-8 shrink-0 items-center px-3 text-[13px] font-medium whitespace-nowrap rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] ${
                isActive
                  ? "bg-[var(--app-text-primary)] text-[var(--app-bg)] font-semibold"
                  : "border border-[var(--app-border)] text-[var(--app-text-secondary)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
              }`}
              aria-pressed={isActive}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

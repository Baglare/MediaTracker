// ============================================
// R11 — World Hero (Doğu / Kadraj / Arşiv)
// ============================================
// V5A.2'deki EastThemeHeader'ın genelleştirilmiş hâli. Kütüphanem
// üstünde, themeFilter ∈ {east, screen, library} iken render edilir.
// "all" / settings için hiç render edilmez (parent kontrol eder).
//
// Bu tur **yalnızca statik görsel kimlik** kuruyor:
//   - Doğu: Anime / Manga / Novel pill'leri INTERAKTİF (mevcut
//     eastSubFilter davranışı birebir korunur — V5A.2 ile aynı).
//   - Kadraj: Film / Dizi / Belgesel pill'leri SADECE GÖRSEL.
//     Yeni filtre state'i eklenmiyor (Film/Dizi ayrımı zaten typeFilter
//     üzerinden yapılabiliyor; Belgesel data modelinde yok).
//   - Arşiv: Kitap / Roman / Klasikler pill'leri SADECE GÖRSEL.
//     Aynı sebeple yeni state yok.
// Kasıtlı yapılmayanlar (R11 brief): macro animasyon (katana / aperture /
// wax seal), useWorld context, no-flash boot script, MediaCard redesign.
//
// Renkler tamamen --w-* tokenlarından (data-world scope, R10) gelir;
// hardcoded amber/blue/parchment yok. Bu sayede ileride Kadraj/Arşiv
// için gerçek alt filtreler eklenince hero görsel olarak hazır.

"use client";

import type { MediaType } from "@/lib/types";
import { WORLD_THEME_REGISTRY } from "@/lib/personalization/world-theme-registry";
import type { EastSubFilter, ThemeFilter } from "./media-filters";

// ----- Glyph + Sub-pill ikonları -----
// Doğu için V5A'daki üç ikonu (slash / yin-yang / scroll-brush) korudum;
// bunlar mevcut sub-pill animasyon class'larıyla (v5a-*-anim) eşleşmek
// zorunda. Yeni ikonlar eklerken globals.css'teki keyframe adlarıyla
// uyumu bozma.

function KatanaIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21L19 5" />
      <path d="M19 5l2 2-2 2" />
      <path d="M5 19l-1 1" strokeWidth="2.6" />
      <path d="M9 15l1.5 1.5" opacity="0.5" />
    </svg>
  );
}

function YinYangIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path
        d="M12 3a4.5 4.5 0 010 9 4.5 4.5 0 000 9"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="12" cy="7.5" r="1" fill="#1a120c" stroke="none" />
      <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ScrollBrushIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 19c2-3 6-4 9-2 2 1 3 0 5-3" />
      <path d="M14 5l4 4-2 2-4-4z" />
      <path d="M12 7l-7 7v3h3l7-7" />
    </svg>
  );
}

// Kadraj — lens / klaket / belgesel
function LensIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v4.5M21 12h-4.5M12 21v-4.5M3 12h4.5" strokeLinecap="round" />
    </svg>
  );
}

function ClapperIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="9" width="18" height="11" rx="1.5" />
      <path d="M3 9l3-4 4 1-3 3zM10 9l3-4 4 1-3 3zM17 9l3-4" />
    </svg>
  );
}

// R13.2: FilmStripIcon (Belgesel) kaldırıldı — `documentary` data modelde
// ayrı bir tür değil, sahte filtre yaratmamak için pill da gösterilmiyor.

// Arşiv — kitap
function BookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 4h9a3 3 0 013 3v13H8a3 3 0 01-3-3V4z" />
      <path d="M5 17a3 3 0 013-3h9" />
    </svg>
  );
}

// R13.2: FeatherIcon (Roman) ve SealIcon (Klasikler) kaldırıldı — Arşiv
// içinde data modelde karşılığı olmayan alt türleri (sahte buton ya da
// disabled etiket olarak) göstermiyoruz.

// ----- World config -----
// R13.2: Tüm dünyalar artık interaktif. Davranış kaynağı dünyaya göre değişir:
//   - east   → eastSubFilter state'i (mevcut V5A davranışı, korundu)
//   - screen → typeFilter state'i (Tümü / Film / Dizi)
//   - arch   → typeFilter state'i (Tümü / Kitap)
// Brief gereği Belgesel / Roman / Klasikler hiç gösterilmiyor; data modelde
// karşılıkları olmadığı için sahte buton yaratmıyoruz.
type WorldKey = "east" | "screen" | "arch";

// Pill aksiyon paradigmaları (her pill kendi kind'ını taşır):
//   "east-sub" → eastSubFilter setter'ını çağırır.
//   "type"     → typeFilter setter'ını çağırır.

interface EastSubPill {
  kind: "east-sub";
  id: EastSubFilter;             // "all" | "anime" | "manga" | "novel"
  label: string;
  Icon?: (props: { className?: string }) => React.ReactElement;
  activeAnimClass?: string;       // V5A.4 mikro animasyon class'ı
}

interface TypePill {
  kind: "type";
  id: MediaType | "all";
  label: string;
  Icon?: (props: { className?: string }) => React.ReactElement;
}

type Pill = EastSubPill | TypePill;

interface WorldConfig {
  key: WorldKey;
  title: string;
  subtitle: string;
  pills: Pill[];                  // İlk pill genellikle "Tümü".
}

const WORLDS: Record<WorldKey, WorldConfig> = {
  east: {
    key: "east",
    title: WORLD_THEME_REGISTRY.east.label,
    subtitle: WORLD_THEME_REGISTRY.east.shortDescription,
    pills: [
      { kind: "east-sub", id: "all", label: "Tümü" },
      { kind: "east-sub", id: "anime", label: "Anime", Icon: KatanaIcon, activeAnimClass: "v5a-slash-anim" },
      { kind: "east-sub", id: "manga", label: "Manga", Icon: YinYangIcon, activeAnimClass: "v5a-yin-anim" },
      { kind: "east-sub", id: "novel", label: "Novel", Icon: ScrollBrushIcon, activeAnimClass: "v5a-ink-anim" },
    ],
  },
  screen: {
    key: "screen",
    title: WORLD_THEME_REGISTRY.screen.label,
    subtitle: WORLD_THEME_REGISTRY.screen.shortDescription,
    pills: [
      { kind: "type", id: "all", label: "Tümü" },
      { kind: "type", id: "movie", label: "Film", Icon: LensIcon },
      { kind: "type", id: "tv", label: "Dizi", Icon: ClapperIcon },
    ],
  },
  arch: {
    key: "arch",
    title: WORLD_THEME_REGISTRY.arch.label,
    subtitle: WORLD_THEME_REGISTRY.arch.shortDescription,
    pills: [
      { kind: "type", id: "all", label: "Tümü" },
      { kind: "type", id: "book", label: "Kitap", Icon: BookIcon },
    ],
  },
};

// ----- Mapping: ThemeFilter ("library") → WorldKey ("arch") -----
function themeToWorld(theme: ThemeFilter): WorldKey | null {
  if (theme === "east") return "east";
  if (theme === "screen") return "screen";
  if (theme === "library") return "arch";
  return null;
}

// ----- Component -----
interface WorldHeroProps {
  themeFilter: ThemeFilter;
  // Doğu için tüketilir; diğer dünyalarda görmezden gelinir.
  eastSub: EastSubFilter;
  onEastSubChange: (next: EastSubFilter) => void;
  // R13.2: Kadraj/Arşiv pill'leri mevcut typeFilter üzerinden çalışır.
  // Doğu pill'lerinde tüketilmez.
  typeFilter: MediaType | "all";
  onTypeChange: (next: MediaType | "all") => void;
}

export default function WorldHero({
  themeFilter,
  eastSub,
  onEastSubChange,
  typeFilter,
  onTypeChange,
}: WorldHeroProps) {
  const worldKey = themeToWorld(themeFilter);
  // "Tümü" seçiliyken hero hiç çıkmasın — control bar sade kalsın.
  if (!worldKey) return null;
  const w = WORLDS[worldKey];

  return (
    // Obi: dünya başlığı düz baskı renginde bir kuşaktır. Dünyanın adı
    // dar kesim büyük harfle, içerdiği türler hemen yanında yazar; alt
    // filtreler kuşağın üzerinde kâğıt rengi düğmelerdir.
    <section
      key={worldKey}
      aria-label={`${w.title} dünyası`}
      className="obi-band flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-md px-4 py-4 sm:px-6"
      style={{ background: "var(--w-band)" }}
    >
      <div className="min-w-0">
        <h2 className="obi-display text-[34px] leading-none text-white sm:text-[40px]">{w.title}</h2>
        <p className="mt-1.5 text-[14px] text-white/85">{w.subtitle}</p>
      </div>
      <div className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 scrollbar-hide touch-pan-x sm:flex-wrap sm:overflow-visible" role="group" aria-label="Tür">
        {w.pills.map((pill) => {
          if (pill.kind === "east-sub") {
            const isActive = eastSub === pill.id;
            return (
              <SubButton
                key={`east-${pill.id}`}
                label={pill.label}
                active={isActive}
                onClick={() => onEastSubChange(pill.id)}
                Icon={pill.Icon}
                iconKey={isActive ? "active" : "idle"}
                iconAnimClass={isActive ? pill.activeAnimClass : undefined}
              />
            );
          }
          const isActive = typeFilter === pill.id;
          return (
            <SubButton
              key={`type-${pill.id}`}
              label={pill.label}
              active={isActive}
              onClick={() => onTypeChange(pill.id)}
              Icon={pill.Icon}
            />
          );
        })}
      </div>
    </section>
  );
}

// ----- Pill primitives -----
function SubButton({
  label,
  active,
  onClick,
  Icon,
  iconKey,
  iconAnimClass,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  Icon?: (props: { className?: string }) => React.ReactElement;
  iconKey?: string;
  iconAnimClass?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-3.5 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        active
          ? "bg-white text-[#141416]"
          : "border border-white/45 text-white hover:bg-white/15"
      }`}
    >
      {Icon && <Icon key={iconKey} className={`h-4 w-4 ${iconAnimClass ?? ""}`} />}
      <span>{label}</span>
    </button>
  );
}

// R13.2: SubBadge kaldırıldı. Önceki versiyonda Kadraj/Arşiv için salt-görsel
// "soon" pill'leri vardı; artık tüm pill'ler interaktif (typeFilter veya
// eastSubFilter üzerinden), desteklenmeyen alt türler hiç gösterilmiyor.

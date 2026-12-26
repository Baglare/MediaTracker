import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import type { WorldThemeKey } from "@/lib/personalization/types";

export type PageHeroTone =
  | "neutral"
  | "east"
  | "screen"
  | "arch"
  | "social"
  | "progression";

const WORLD_BY_TONE: Readonly<Record<PageHeroTone, WorldThemeKey>> = {
  neutral: "neutral",
  east: "east",
  screen: "screen",
  arch: "arch",
  social: "neutral",
  progression: "neutral",
};

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  icon?: ReactNode;
  actions?: ReactNode;
  summary?: ReactNode;
  tone?: PageHeroTone;
  breadcrumbLabel?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  icon,
  actions,
  summary,
  tone = "neutral",
  breadcrumbLabel = title,
}: PageHeroProps) {
  return (
    <header
      data-page-hero-tone={tone}
      data-world={WORLD_BY_TONE[tone]}
      className="page-hero relative overflow-hidden rounded-md border border-[var(--app-border)]"
    >
      <span className="page-hero-motif pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10">
        <nav aria-label="İçerik yolu" className="mb-4 flex items-center gap-1.5 text-xs text-[var(--app-text-muted)]">
          <Link href="/" className="inline-flex items-center gap-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            MediaTracker
          </Link>
          <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
          <span aria-current="page">{breadcrumbLabel}</span>
        </nav>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {/* Obi: üst etiket (eyebrow) çizilmez; başlık kendi ağırlığını taşır.
                Prop geriye uyum için kabul edilir ve erişilebilir adın parçası olur. */}
            <div className="flex items-center gap-3" aria-description={eyebrow}>
              {icon && (
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[var(--w-border)] bg-[var(--w-soft)] text-[var(--w-primary-strong)]">
                  {icon}
                </span>
              )}
              <h1 className="obi-display text-[36px] text-[var(--app-text-primary)] sm:text-[48px]">{title}</h1>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--app-text-secondary)]">{description}</p>
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
        {summary && <div className="mt-5 border-t border-[var(--app-section-divider)] pt-4">{summary}</div>}
      </div>
    </header>
  );
}

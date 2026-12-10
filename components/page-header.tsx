"use client";

// ============================================
// Page Header — Obi
// ============================================
// Sekme sayfalarının başlığı: dar kesim büyük başlık, altında tek satır
// açıklama. İkon kutusu, üst etiket ve gradyan yok; sayfanın kimliğini
// başlığın kendisi taşır. Sağ tarafta isteğe bağlı eylemler.

import type { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="obi-display text-[44px] text-[var(--app-text-primary)] sm:text-[56px]">{title}</h1>
        {subtitle && (
          <p className="mt-2 max-w-[60ch] text-[15px] text-[var(--app-text-muted)]">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}

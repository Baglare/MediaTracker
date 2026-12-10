import type { ReactNode } from "react";

// Obi: kart düz baskı yüzeyidir. Gradyan, kalkma (lift) ve parlama yok;
// hover yalnız kenarı belirginleştirir. Dünya rengi kartın içindeki kuşakta
// yaşar, kabukta değil.
export function MediaCardShell({ children, className = "" }: {
  children: ReactNode;
  className?: string;
  /** @deprecated Obi kabuğu üst vurgu şeridi çizmez; geriye uyum için kabul edilir. */
  accentClassName?: string;
}) {
  return (
    <div className={`group relative flex flex-col overflow-hidden rounded-md border border-[var(--app-border)] bg-[var(--app-card-bg)] transition-colors duration-150 hover:border-[var(--app-border-strong)] ${className}`}>
      {children}
    </div>
  );
}

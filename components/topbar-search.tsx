"use client";

// ============================================
// Üst bar araması — Obi
// ============================================
// Her sayfadan kütüphanede arama. Gönderim Kütüphanem'i `?q=` ile açar;
// arama durumunun sahibi app/page.tsx'tir (bkz. urlSearchKey). "/" tuşu,
// bir metin alanında yazılmıyorken kutuya odaklar.

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export default function TopbarSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      // Açık bir dialog (modal) varken arka plandaki kutuya odaklanma.
      if (document.querySelector("dialog[open], [role='dialog']")) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();
    const params = new URLSearchParams({ tab: "library" });
    if (query) {
      params.set("q", query);
      params.set("s", Date.now().toString(36));
    }
    router.push(`/?${params.toString()}`);
    setValue("");
    inputRef.current?.blur();
  };

  return (
    <form role="search" onSubmit={submit} className="relative w-full max-w-[420px]">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--app-text-muted)]" aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setValue("");
            event.currentTarget.blur();
          }
        }}
        placeholder="Kütüphanende ara"
        aria-label="Kütüphanende ara"
        aria-keyshortcuts="/"
        className="h-9 w-full rounded-md border border-[var(--app-border)] bg-[var(--app-input-bg)] pl-9 pr-9 text-[15px] text-[var(--app-text-primary)] placeholder:text-[var(--app-text-muted)] transition-colors focus:border-[var(--app-focus)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-[var(--app-border)] px-1.5 text-[12px] leading-5 text-[var(--app-text-muted)]">/</kbd>
    </form>
  );
}

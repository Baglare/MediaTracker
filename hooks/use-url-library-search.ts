"use client";

import { useState } from "react";
import type { ReadonlyURLSearchParams } from "next/navigation";

/**
 * Kütüphane arama durumu + üst bar araması köprüsü.
 *
 * Üst bar (`components/topbar-search.tsx`) `/?tab=library&q=…&s=…` ile gelir.
 * `s` her gönderimde değişir; aynı terim yeniden arandığında da kutuya tekrar
 * yazılır. Render-phase prev-value guard (projenin modal reset kalıbı):
 * effect içinde setState yok.
 */
export function useUrlLibrarySearch(searchParams: ReadonlyURLSearchParams) {
  const [searchQuery, setSearchQuery] = useState("");
  const urlQuery = searchParams.get("q");
  const urlSearchKey = urlQuery === null ? null : `${urlQuery}|${searchParams.get("s") ?? ""}`;
  const [appliedUrlSearchKey, setAppliedUrlSearchKey] = useState<string | null>(null);
  if (urlSearchKey !== null && urlSearchKey !== appliedUrlSearchKey) {
    setAppliedUrlSearchKey(urlSearchKey);
    setSearchQuery(urlQuery ?? "");
  }
  return [searchQuery, setSearchQuery] as const;
}

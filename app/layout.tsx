import type { Metadata } from "next";
import { Geist_Mono, Onest } from "next/font/google";
import { cookies } from "next/headers";

import { AppearanceRuntime } from "@/components/personalization/appearance-runtime";
import { CustomThemesRuntime } from "@/components/personalization/custom-themes-runtime";
import { StartupRuntime } from "@/components/personalization/startup-runtime";
import { RouteAppShell } from "@/components/app-shell/route-app-shell";
import {
  APPEARANCE_COOKIE_NAME,
  parseAppearanceCookie,
} from "@/lib/personalization/appearance-cookie";
import {
  resolveRootAppearanceAttributes,
  themeTokensToCssVariables,
} from "@/lib/personalization/appearance-runtime";
import { DEFAULT_APP_APPEARANCE_PREFERENCES } from "@/lib/personalization/defaults";
import type { CSSProperties } from "react";
import "./globals.css";
import "./obi.css";

// Obi dünyası: tek grotesk. Onest; yumuşak, çok okunaklı ve Türkçe
// karakterleri özenli (kullanıcı karşılaştırmadan seçti, 2026-11-21).
const onest = Onest({
  subsets: ["latin", "latin-ext"],
  variable: "--font-onest",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MediaTracker - Medya Takip Uygulaması",
  description:
    "Film, dizi, anime, manga, manhwa ve kitaplarını tek yerden takip et.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialIdentity = parseAppearanceCookie(
    cookieStore.get(APPEARANCE_COOKIE_NAME)?.value,
  );
  const safeInitialTheme = initialIdentity.theme.kind === "preset"
    ? initialIdentity.theme
    : { kind: "preset" as const, id: "obsidian" as const };
  const initialAttributes = resolveRootAppearanceAttributes({
    ...DEFAULT_APP_APPEARANCE_PREFERENCES,
    theme: safeInitialTheme,
    accentMode: initialIdentity.accentMode,
  }, "neutral", initialIdentity.resolvedTheme !== "porcelain");
  const rootStyle = {
    colorScheme: initialAttributes.colorScheme,
    ...themeTokensToCssVariables(initialAttributes.inlineTokens),
  } as CSSProperties;

  return (
    <html
      lang="tr"
      className={`h-full antialiased ${onest.variable} ${geistMono.variable}`}
      data-theme={initialAttributes.theme}
      data-theme-source={initialAttributes.themeSource}
      data-theme-selection={initialAttributes.themeSelection.kind === "preset"
        ? initialAttributes.themeSelection.id
        : "custom"}
      data-base-theme={initialAttributes.themeSelection.kind === "preset"
        ? initialAttributes.themeSelection.id
        : "custom"}
      data-custom-theme-id={initialAttributes.customThemeId}
      data-accent-mode={initialAttributes.accentMode}
      data-resolved-accent={initialAttributes.resolvedAccent}
      data-effects={initialAttributes.effects}
      data-density={initialAttributes.density}
      style={rootStyle}
    >
      <body className="min-h-full flex flex-col font-sans">
        <CustomThemesRuntime>
          <AppearanceRuntime initialIdentity={initialIdentity}>
            <StartupRuntime>
              <RouteAppShell>{children}</RouteAppShell>
            </StartupRuntime>
          </AppearanceRuntime>
        </CustomThemesRuntime>
      </body>
    </html>
  );
}

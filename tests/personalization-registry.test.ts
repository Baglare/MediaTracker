import { describe, expect, it } from "vitest";

import {
  CHART_PALETTE_REGISTRY,
  STANDARD_CHART_STATUS_PRESENTATION,
  resolveChartStatusPresentation,
} from "@/lib/personalization/chart-palette-registry";
import type { ChartStatusKey, WorldThemeKey } from "@/lib/personalization/types";
import { WORLD_THEME_REGISTRY } from "@/lib/personalization/world-theme-registry";

const WORLD_KEYS: WorldThemeKey[] = ["neutral", "east", "screen", "arch"];
const STATUS_KEYS: ChartStatusKey[] = ["completed", "inProgress", "planning", "paused", "dropped"];

describe("world theme registry", () => {
  it("contains Neutral, Doğu, Kadraj and Arşiv with domain-compatible keys", () => {
    expect(Object.keys(WORLD_THEME_REGISTRY)).toEqual(WORLD_KEYS);
    expect(WORLD_THEME_REGISTRY.east.label).toBe("Doğu");
    expect(WORLD_THEME_REGISTRY.screen.label).toBe("Kadraj");
    expect(WORLD_THEME_REGISTRY.arch.label).toBe("Arşiv");
  });

  it.each(WORLD_KEYS)("defines complete semantic colors for %s", (key) => {
    expect(WORLD_THEME_REGISTRY[key]).toMatchObject({
      key,
      primary: expect.any(String),
      primaryStrong: expect.any(String),
      secondary: expect.any(String),
      border: expect.any(String),
      glow: expect.any(String),
      chartPrimary: expect.any(String),
      iconKey: expect.any(String),
      heroMotifKey: expect.any(String),
    });
  });

  it("preserves the established world color identities", () => {
    expect(WORLD_THEME_REGISTRY.east).toMatchObject({ primary: "#e2553a", secondary: "#9e2b1c" });
    expect(WORLD_THEME_REGISTRY.screen).toMatchObject({ primary: "#3d7fd1", secondary: "#f2c14e" });
    expect(WORLD_THEME_REGISTRY.arch).toMatchObject({ primary: "#b08a3e", secondary: "#7a2e24" });
  });
});

describe("chart palette registry", () => {
  it("registers every selectable P5B palette", () => {
    expect(Object.keys(CHART_PALETTE_REGISTRY)).toEqual([
      "standard",
      "vivid",
      "ocean",
      "pastel",
      "high_contrast",
      "monochrome",
      "world_aware",
    ]);
  });

  it("uses the Obi ink ramp as standard and keeps the previous colors as vivid", () => {
    expect(CHART_PALETTE_REGISTRY.standard.followWorldCompletedColor).toBe(true);
    expect(STANDARD_CHART_STATUS_PRESENTATION.completed.segmentColor).toBe("#3f9a6b");
    expect(STANDARD_CHART_STATUS_PRESENTATION.inProgress.segmentColor).toContain("var(--app-text-primary)");
    expect(CHART_PALETTE_REGISTRY.vivid.statuses).toMatchObject({
      completed: { segmentColor: "#34d399", dotTone: "#34d399" },
      inProgress: { segmentColor: "#a78bfa" },
      planning: { segmentColor: "#7dd3fc" },
      paused: { segmentColor: "#fb923c" },
      dropped: { segmentColor: "#f87171" },
    });
  });

  it("defines every status for every palette", () => {
    for (const palette of Object.values(CHART_PALETTE_REGISTRY)) {
      expect(Object.keys(palette.statuses)).toEqual(STATUS_KEYS);
      for (const key of STATUS_KEYS) {
        expect(palette.statuses[key].segmentColor).toBeTruthy();
        expect(palette.statuses[key].rowActiveSurface).toBeTruthy();
        expect(palette.statuses[key].textTone).toBeTruthy();
        expect(palette.statuses[key].dotTone).toBeTruthy();
      }
    }
  });

  it("uses a safe neutral completed color when world-aware input is absent", () => {
    expect(resolveChartStatusPresentation("world_aware", "completed").segmentColor).toBe(WORLD_THEME_REGISTRY.neutral.chartPrimary);
  });

  it("uses the selected world completed color when requested", () => {
    expect(resolveChartStatusPresentation("world_aware", "completed", "screen").segmentColor).toBe(WORLD_THEME_REGISTRY.screen.chartPrimary);
  });

  it("can keep completed inside the selected palette when world following is disabled", () => {
    expect(resolveChartStatusPresentation("world_aware", "completed", "screen", false).segmentColor)
      .toBe(CHART_PALETTE_REGISTRY.world_aware.statuses.completed.segmentColor);
  });
});

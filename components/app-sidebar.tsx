"use client";

import Link from "next/link";
import { ChevronDown, Settings } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

import {
  APP_NAVIGATION_ITEMS,
  APP_NAVIGATION_SECTION_LABELS,
  getAppNavigationItem,
  isPrimaryNavigationItem,
  type AppNavigationId,
  type AppNavigationItem,
  type AppNavigationSection,
  type DashboardTabId,
} from "@/components/app-shell/app-navigation";
import { NotificationBadge } from "@/components/social/notification-badge";
import type { ProfilePreferences } from "@/lib/profile-preferences";
import type { ImageTransform } from "@/lib/personalization/image-transform";
import type { UserProgression } from "@/lib/user-progression";
import { ProfileAvatar } from "./sidebar-profile-card";

interface AppSidebarProps {
  activeNavigationId: AppNavigationId | DashboardTabId;
  onChange: (tab: DashboardTabId) => void;
  profileName: string;
  profileTagline: string;
  profilePreferences: ProfilePreferences;
  socialAvatarUrl?: string;
  avatarTransform?: ImageTransform;
  progression: UserProgression;
  journeyTitle: string;
}

// "Daha fazla" altında katlanan bölümler; Ayarlar en altta ayrı durur.
const MORE_SECTIONS: readonly AppNavigationSection[] = ["personal", "social", "assistants"];

export function NavigationRow({
  item,
  active,
  onNavigateTab,
  compact = false,
}: {
  item: AppNavigationItem;
  active: boolean;
  onNavigateTab: (tab: DashboardTabId) => void;
  compact?: boolean;
}) {
  const Icon = item.icon;
  const classes = `group flex w-full items-center gap-3 rounded-md text-left font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] ${
    compact ? "h-9 px-3 text-[14px]" : "h-10 px-3 text-[15px]"
  } ${
    active
      ? "bg-[var(--app-text-primary)] text-[var(--app-bg)] font-semibold"
      : "text-[var(--app-text-secondary)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
  }`;
  const content = (
    <>
      <Icon className={`${compact ? "h-4 w-4" : "h-[18px] w-[18px]"} shrink-0`} strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
      <span className="truncate">{item.label}</span>
      {item.badge && (
        <span className={`ml-auto rounded px-1.5 py-0.5 text-[11px] font-semibold ${active ? "bg-[var(--app-bg)] text-[var(--app-text-primary)]" : "bg-[var(--app-surface-3)] text-[var(--app-text-secondary)]"}`}>
          {item.badge}
        </span>
      )}
      {item.unread && <span className="ml-auto"><NotificationBadge /></span>}
    </>
  );

  if (item.destination.kind === "route") {
    return <Link href={item.destination.href} className={classes} aria-current={active ? "page" : undefined}>{content}</Link>;
  }
  const tab = item.destination.tab;
  return <button type="button" className={`${classes} cursor-pointer`} onClick={() => onNavigateTab(tab)} aria-current={active ? "page" : undefined}>{content}</button>;
}

export function MoreNavigation({
  activeNavigationId,
  onNavigateTab,
  defaultOpen = false,
}: {
  activeNavigationId: AppNavigationId | DashboardTabId;
  onNavigateTab: (tab: DashboardTabId) => void;
  defaultOpen?: boolean;
}) {
  const activeItem = getAppNavigationItem(activeNavigationId);
  const activeIsSecondary = Boolean(activeItem && !isPrimaryNavigationItem(activeItem) && activeItem.id !== "settings");
  return (
    <details className="group/more" open={defaultOpen || activeIsSecondary || undefined}>
      <summary className="flex h-10 cursor-pointer list-none items-center gap-3 rounded-md px-3 text-[15px] font-medium text-[var(--app-text-secondary)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] [&::-webkit-details-marker]:hidden">
        <ChevronDown className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-open/more:rotate-180" aria-hidden="true" />
        Daha fazla
      </summary>
      <div className="mt-1 flex flex-col gap-4 pb-2 pl-2">
        {MORE_SECTIONS.map((section) => {
          const items = APP_NAVIGATION_ITEMS.filter(
            (item) => item.section === section && !isPrimaryNavigationItem(item) && item.id !== "settings",
          );
          if (items.length === 0) return null;
          return (
            <div key={section} className="flex flex-col gap-0.5">
              <p className="px-3 pb-1 text-[12px] font-semibold text-[var(--app-text-muted)]">{APP_NAVIGATION_SECTION_LABELS[section]}</p>
              {items.map((item) => (
                <NavigationRow key={item.id} item={item} active={activeNavigationId === item.id} onNavigateTab={onNavigateTab} compact />
              ))}
            </div>
          );
        })}
      </div>
    </details>
  );
}

function JourneyRow({
  profileName,
  profilePreferences,
  socialAvatarUrl,
  avatarTransform,
  progression,
  journeyTitle,
  active,
  onOpenStats,
}: {
  profileName: string;
  profilePreferences: ProfilePreferences;
  socialAvatarUrl?: string;
  avatarTransform?: ImageTransform;
  progression: UserProgression;
  journeyTitle: string;
  active: boolean;
  onOpenStats: () => void;
}) {
  const percent = Math.round(progression.progressPercent * 100);
  return (
    <div className="rounded-md border border-[var(--app-border)] bg-[var(--app-card-bg)] p-3">
      <div className="flex items-center gap-3">
        <Link href="/profile" className="shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]" aria-label="Profili aç">
          <ProfileAvatar profileName={profileName} preferences={profilePreferences} socialAvatarUrl={socialAvatarUrl} imageTransform={avatarTransform} size="sm" />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold text-[var(--app-text-primary)]">{profileName}</p>
          <p className="truncate text-[12px] font-medium text-[var(--app-warning)]">{journeyTitle}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onOpenStats}
        aria-current={active ? "page" : undefined}
        title="İstatistiklere git"
        className="mt-3 block w-full cursor-pointer rounded text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]"
      >
        <span className="flex items-baseline justify-between text-[12px] text-[var(--app-text-muted)]">
          <span className="font-semibold text-[var(--app-text-secondary)]">Seviye {progression.level}</span>
          <span className="tabular-nums">{progression.currentLevelXp} / {progression.nextLevelXp} XP</span>
        </span>
        <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-[var(--app-surface-3)]">
          <span className="block h-full rounded-full bg-[var(--app-text-primary)]" style={{ width: `${percent}%` }} />
        </span>
      </button>
    </div>
  );
}

export default function AppSidebar({ activeNavigationId, onChange, profileName, profilePreferences, socialAvatarUrl, avatarTransform, progression, journeyTitle }: AppSidebarProps) {
  const primaryItems = APP_NAVIGATION_ITEMS.filter(isPrimaryNavigationItem);
  const settingsItem = getAppNavigationItem("settings");
  return (
    <aside className="hidden h-screen w-60 shrink-0 flex-col border-r border-[var(--app-border)] bg-[var(--app-surface-1)] px-3 py-5 lg:sticky lg:top-0 lg:flex" aria-label="Birincil navigasyon">
      <Link href="/" className="mb-7 flex h-9 min-w-0 items-center gap-2.5 rounded-md px-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]">
        <BrandMark className="h-7 w-7" />
        <span className="obi-display truncate text-[22px] text-[var(--app-text-primary)]">MediaTracker</span>
      </Link>

      <nav className="-mx-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-1" aria-label="Ana menü">
        {primaryItems.map((item) => (
          <NavigationRow key={item.id} item={item} active={activeNavigationId === item.id} onNavigateTab={onChange} />
        ))}
        <div className="my-3 h-px bg-[var(--app-border)]" />
        <MoreNavigation activeNavigationId={activeNavigationId} onNavigateTab={onChange} />
      </nav>

      <div className="mt-3 flex flex-col gap-2 border-t border-[var(--app-border)] pt-3">
        {settingsItem ? (
          <NavigationRow item={settingsItem} active={activeNavigationId === "settings"} onNavigateTab={onChange} compact />
        ) : (
          <button type="button" onClick={() => onChange("settings")} className="flex h-9 items-center gap-3 px-3 text-[14px]"><Settings className="h-4 w-4" />Ayarlar</button>
        )}
        <JourneyRow
          profileName={profileName}
          profilePreferences={profilePreferences}
          socialAvatarUrl={socialAvatarUrl}
          avatarTransform={avatarTransform}
          progression={progression}
          journeyTitle={journeyTitle}
          active={activeNavigationId === "stats"}
          onOpenStats={() => onChange("stats")}
        />
      </div>
    </aside>
  );
}

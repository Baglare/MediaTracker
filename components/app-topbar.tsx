"use client";

import { useRef } from "react";
import { Bell, Menu, Search, Settings, X } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

import {
  getAppNavigationItem,
  type AppNavigationId,
  type DashboardTabId,
} from "@/components/app-shell/app-navigation";
import { NotificationBadge } from "@/components/social/notification-badge";
import type { ProfilePreferences } from "@/lib/profile-preferences";
import type { ImageTransform } from "@/lib/personalization/image-transform";
import AppTabs from "./app-tabs";
import { MoreNavigation } from "./app-sidebar";
import CloudModeBadge from "./cloud-mode-badge";
import { ProfileAvatar } from "./sidebar-profile-card";
import TopbarSearch from "./topbar-search";

interface AppTopbarProps {
  activeNavigationId: AppNavigationId | DashboardTabId;
  onChangeTab: (tab: DashboardTabId) => void;
  profileName: string;
  profilePreferences: ProfilePreferences;
  socialAvatarUrl?: string;
  avatarTransform?: ImageTransform;
}

const iconButton =
  "relative grid h-9 w-9 place-items-center rounded-md border border-[var(--app-border)] text-[var(--app-text-secondary)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]";

export default function AppTopbar({ activeNavigationId, onChangeTab, profileName, profilePreferences, socialAvatarUrl, avatarTransform }: AppTopbarProps) {
  const activeLabel = getAppNavigationItem(activeNavigationId)?.label ?? "MediaTracker";
  const onLibrary = activeNavigationId === "library";
  const drawerRef = useRef<HTMLDialogElement>(null);
  const navigateFromDrawer = (tab: DashboardTabId) => {
    drawerRef.current?.close();
    onChangeTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--app-border)] bg-[var(--app-bg)]" role="banner">
      <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button type="button" className={`${iconButton} cursor-pointer lg:hidden`} aria-label="Menüyü aç" onClick={() => drawerRef.current?.showModal()}>
          <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
        <Link href="/" className="flex min-w-0 items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] lg:hidden" aria-label="Ana sayfa">
          <BrandMark className="h-6 w-6" />
          <span className="obi-display truncate text-[20px] text-[var(--app-text-primary)]">MediaTracker</span>
        </Link>

        <p className="hidden min-w-[7rem] shrink-0 truncate text-[13px] font-semibold text-[var(--app-text-secondary)] lg:block">{activeLabel}</p>

        {/* Kütüphanem kendi büyük arama kutusunu taşır; aynı sayfada iki arama olmasın. */}
        {!onLibrary && (
          <div className="hidden min-w-0 flex-1 md:flex md:justify-center">
            <TopbarSearch />
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          {!onLibrary && (
            <Link href="/?tab=library" className={`${iconButton} md:hidden`} aria-label="Kütüphanede ara">
              <Search className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <div className="hidden sm:block"><CloudModeBadge /></div>
          <Link href="/notifications" className={`${iconButton} lg:hidden`} aria-label="Bildirimler"><Bell className="h-4 w-4" aria-hidden="true" /><span className="absolute -right-2 -top-2"><NotificationBadge /></span></Link>
          <Link href="/profile" className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)] lg:hidden" aria-label="Profili aç">
            <ProfileAvatar profileName={profileName} preferences={profilePreferences} socialAvatarUrl={socialAvatarUrl} imageTransform={avatarTransform} size="sm" />
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--app-border)] px-3 py-1.5 sm:px-6 lg:hidden">
        <AppTabs activeNavigationId={activeNavigationId} onChange={onChangeTab} />
      </div>

      <dialog
        ref={drawerRef}
        aria-label="Tüm menü"
        className="m-0 h-full max-h-none w-[min(320px,86vw)] max-w-none border-r border-[var(--app-border)] bg-[var(--app-surface-1)] p-0 text-[var(--app-text-primary)] backdrop:bg-black/60 lg:hidden"
        onClick={(event) => { if (event.target === drawerRef.current) drawerRef.current?.close(); }}
      >
        <div className="flex h-full flex-col gap-4 overflow-y-auto px-3 py-4">
          <div className="flex items-center justify-between px-3">
            <span className="obi-display text-[20px]">MediaTracker</span>
            <button type="button" className={`${iconButton} cursor-pointer`} aria-label="Menüyü kapat" onClick={() => drawerRef.current?.close()}>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <MoreNavigation activeNavigationId={activeNavigationId} onNavigateTab={navigateFromDrawer} defaultOpen />
          <button
            type="button"
            onClick={() => navigateFromDrawer("settings")}
            className="flex h-10 cursor-pointer items-center gap-3 rounded-md px-3 text-[15px] font-medium text-[var(--app-text-secondary)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
          >
            <Settings className="h-[18px] w-[18px]" aria-hidden="true" />
            Ayarlar
          </button>
        </div>
      </dialog>
    </header>
  );
}

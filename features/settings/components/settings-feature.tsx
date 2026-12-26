"use client";

import type { ApplicationUser } from "@/lib/auth/identity";
import Link from "next/link";
import { CloudCog, Home, PanelsTopLeft, Settings as SettingsIcon } from "lucide-react";
import AuthPanel from "@/components/auth-panel";
import { BrandMark } from "@/components/brand-mark";
import CloudDataStatusCard from "@/components/cloud-data-status-card";
import CloudSyncStatusCard from "@/components/cloud-sync-status-card";
import DataManagementPanel from "@/components/data-management-panel";
import DuplicateReviewPanel from "@/components/duplicate-review-panel";
import LocalDataIntegrityPanel from "@/components/local-data-integrity-panel";
import PageHeader from "@/components/page-header";
import AppearanceSettingsCard from "@/components/personalization/appearance-settings-card";
import LayoutSettingsCard from "@/components/personalization/layout-settings-card";
import StartupSettingsCard from "@/components/personalization/startup-settings-card";
import { PersonalDataOwnershipPanel } from "@/components/personal-data-ownership-panel";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import type { useLayoutPreferences } from "@/hooks/use-layout-preferences";
import type { MediaItem, ProgressLog } from "@/lib/types";
import type { LocalOwnerScope } from "@/lib/local-owner-scope";
import { useProviderCapabilities } from "@/hooks/use-provider-capabilities";
import { TmdbAttribution } from "@/components/tmdb-attribution";

type LayoutController = ReturnType<typeof useLayoutPreferences>;

interface SettingsFeatureProps {
  user: ApplicationUser | null;
  configured: boolean;
  ownerScope: LocalOwnerScope | null;
  mediaList: MediaItem[];
  progressLogs: ProgressLog[];
  layout: LayoutController;
  onReplaceData: (items: MediaItem[], logs: ProgressLog[]) => boolean;
  onApplyCloudConflictResolution: (
    items: MediaItem[],
    logs: ProgressLog[],
  ) => boolean;
  onReset: () => void;
  onConfirm: (title: string, message: string, onOk: () => void) => void;
}

const SETTINGS_GROUPS = [
  { id: "gorunum", label: "Görünüm" },
  { id: "hesap", label: "Hesap ve eşitleme" },
  { id: "verilerim", label: "Verilerim" },
  { id: "hakkinda", label: "Hakkında" },
] as const;

// Obi: Ayarlar dört bölümdür. Her bölüm büyük bir başlık ve tek satır
// açıklamayla açılır; içindeki paneller tek sütunda alt alta durur.
function SettingsGroup({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <h2 id={`${id}-title`} className="obi-display text-[32px] text-[var(--app-text-primary)]">{title}</h2>
      <p className="mt-1.5 max-w-[60ch] text-[15px] text-[var(--app-text-muted)]">{description}</p>
      <div className="mt-6 flex flex-col gap-4">{children}</div>
    </section>
  );
}

function SettingsNav({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label="Ayar bölümleri"
      className={mobile
        ? "scrollbar-hide -mx-1 mb-8 flex gap-1.5 overflow-x-auto px-1 lg:hidden"
        : "sticky top-24 hidden self-start lg:flex lg:flex-col lg:gap-1"}
    >
      {SETTINGS_GROUPS.map((group) => (
        <a
          key={group.id}
          href={`#${group.id}`}
          className={mobile
            ? "inline-flex h-9 shrink-0 items-center rounded-md border border-[var(--app-border)] px-3 text-[14px] font-medium text-[var(--app-text-secondary)] hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)]"
            : "rounded-md px-3 py-2 text-[15px] font-medium text-[var(--app-text-secondary)] transition-colors hover:bg-[var(--app-hover)] hover:text-[var(--app-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--app-focus)]"}
        >
          {group.label}
        </a>
      ))}
    </nav>
  );
}

export default function SettingsFeature({
  user,
  configured,
  ownerScope,
  mediaList,
  progressLogs,
  layout,
  onReplaceData,
  onApplyCloudConflictResolution,
  onReset,
  onConfirm,
}: SettingsFeatureProps) {
  const { capabilities, loading: providerCapabilitiesLoading } = useProviderCapabilities();
  return (
    <div>
      <PageHeader
        icon={SettingsIcon}
        title="Ayarlar"
        subtitle="Görünüm, hesap ve verilerin. Hesap açmadan da her şey çalışır."
      />
      <SettingsNav mobile />
      <div className="lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12">
        <SettingsNav />
        <div className="flex max-w-3xl flex-col gap-16">
          <SettingsGroup id="gorunum" title="Görünüm" description="Tema, dünya vurgusu, grafik renkleri, yoğunluk ve açılış sayfası.">
            <AppearanceSettingsCard onConfirm={onConfirm} />
            <CollapsibleSection
              storageKey="startup-preferences"
              title="Başlangıç görünümü"
              description="Uygulama açıldığında gösterilecek ilk bölümü değiştir."
              icon={<Home className="h-4 w-4 text-[var(--app-text-muted)]" />}
            >
              <StartupSettingsCard />
            </CollapsibleSection>
            <CollapsibleSection
              storageKey="layout-presets"
              anchorId="layout"
              title="Ana sayfa düzeni"
              description="Ana sayfadaki bölümlerin görünürlüğünü ve sırasını değiştir."
              icon={<PanelsTopLeft className="h-4 w-4 text-[var(--app-text-muted)]" />}
            >
              <LayoutSettingsCard
                preferences={layout.preferences}
                isHydrated={layout.isHydrated}
                statusMessage={layout.statusMessage}
                onVisibilityChange={layout.updateVisibility}
                onMove={layout.moveWidget}
                onResetDashboard={layout.resetDashboard}
                onResetRightRail={layout.resetRightRail}
                onResetAll={() => onConfirm(
                  "Tüm düzeni sıfırla",
                  "Dashboard ve sağ panel görünürlüğü ile sırası varsayılana dönecek.",
                  layout.resetAll,
                )}
              />
            </CollapsibleSection>
          </SettingsGroup>

          <SettingsGroup id="hesap" title="Hesap ve eşitleme" description="İsteğe bağlı hesap ve Cloud eşitleme. Verilerin önce bu cihazda tutulur.">
            <AuthPanel />
            <CloudSyncStatusCard
              ownerScope={ownerScope}
              mediaItems={mediaList}
              progressLogs={progressLogs}
              onApplyResolution={onApplyCloudConflictResolution}
              onConfirm={onConfirm}
            />
            <CollapsibleSection
              storageKey="advanced-cloud-data"
              title="Gelişmiş Cloud veri işlemleri"
              description="Cloud ve yerel kayıt sayılarını karşılaştır; elle aktarım seçeneklerini gerektiğinde aç."
              icon={<CloudCog className="h-4 w-4 text-[var(--app-text-muted)]" />}
            >
              <CloudDataStatusCard
                user={user}
                configured={configured}
                ownerScope={ownerScope}
                mediaItems={mediaList}
                progressLogs={progressLogs}
                onReplaceData={onReplaceData}
                onConfirm={onConfirm}
              />
            </CollapsibleSection>
          </SettingsGroup>

          <SettingsGroup id="verilerim" title="Verilerim" description="Yedekle, içe aktar, kontrol et ve kopya kayıtları birleştir.">
            <PersonalDataOwnershipPanel />
            <DataManagementPanel
              ownerScope={ownerScope}
              mediaList={mediaList}
              progressLogs={progressLogs}
              onImport={onReplaceData}
              onReset={onReset}
              onConfirm={onConfirm}
            />
            <LocalDataIntegrityPanel
              ownerScope={ownerScope}
              mediaList={mediaList}
              progressLogs={progressLogs}
            />
            <DuplicateReviewPanel
              ownerScope={ownerScope}
              mediaList={mediaList}
              progressLogs={progressLogs}
            />
          </SettingsGroup>

          <SettingsGroup id="hakkinda" title="Hakkında" description="MediaTracker, gizlilik ve veri kaynakları.">
            <div className="space-y-4 text-[15px] leading-relaxed text-[var(--app-text-secondary)]">
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-7 w-7" />
                <span className="text-[16px] font-semibold text-[var(--app-text-primary)]">MediaTracker</span>
              </div>
              <p className="max-w-[65ch]">
                Verilerini tarayıcının yerel depolama alanında tutar. Cloud eşitleme yalnız sen
                etkinleştirdiğinde mevcut hesap üzerinden yürütülür.
              </p>
              <p>
                <Link href="/privacy" className="font-medium text-[var(--app-text-primary)] underline underline-offset-4">
                  Gizlilik, veri kullanımı, dışa aktarma ve silme bilgileri
                </Link>
              </p>
              <h3 className="pt-2 text-[16px] font-semibold text-[var(--app-text-primary)]">Veri kaynakları</h3>
              <ul className="list-disc space-y-2 pl-5">
                {providerCapabilitiesLoading && <li>Aktif veri kaynakları doğrulanıyor…</li>}
                {capabilities.providers.tvmaze.enabled && <li>
                  Dizi verileri{" "}
                  <a href="https://www.tvmaze.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--app-text-primary)]">
                    TVMaze
                  </a> kaynağından CC BY-SA koşulları altında sağlanır.
                </li>}
                {capabilities.providers.anilist.enabled && <li>
                  Anime ve manga verileri{" "}
                  <a href="https://anilist.co/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--app-text-primary)]">
                    AniList
                  </a>.
                </li>}
                {capabilities.providers.openlibrary.enabled && <li>
                  Kitap verileri{" "}
                  <a href="https://openlibrary.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--app-text-primary)]">
                    Open Library
                  </a> üzerinden düşük hacimli kullanıcı aramalarında sağlanır.
                </li>}
                <li><TmdbAttribution /></li>
                {!providerCapabilitiesLoading && !Object.values(capabilities.providers).some((provider) => provider.enabled) && <li>Aktif public veri kaynağı bulunmuyor.</li>}
              </ul>
            </div>
          </SettingsGroup>
        </div>
      </div>
    </div>
  );
}

---
name: MediaTracker
description: Film, dizi, Doğu yayınları ve kitapları tek kütüphanede toplayan, kapakları sahneye ve durumu dünya renginde bir kuşağa koyan Türkçe medya takipçisi.
colors:
  obsidian-ground: "#09090b"
  surface-raised: "#18181b"
  card-face: "#27272a"
  graphite-edge: "#3f3f46"
  paper-ink: "#fafafa"
  ash-text: "#d4d4d8"
  muted-text: "#8f8f98"
  east-vermilion: "#e2553a"
  east-band: "#c8402a"
  screen-cobalt: "#3d7fd1"
  screen-band: "#2d6bbf"
  arch-ochre: "#b08a3e"
  arch-band: "#8a6a2f"
  arch-seal-ink: "#d1ae63"
  neutral-band: "#2e2e35"
  other-band: "#4a4a52"
  band-paper: "#f2f0ea"
  band-white: "#ffffff"
  projector-paper: "#f6efe0"
  film-black: "#050608"
  obsidian-accent: "#8b5cf6"
  danger: "#fb7185"
  success: "#34d399"
  warning: "#fbbf24"
typography:
  display:
    fontFamily: "Onest, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "56px"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  band-numeral:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
    fontFeature: "'tnum'"
  title:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  card-title:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "18px"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
  data:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: "'tnum'"
rounded:
  hairline: "2px"
  sm: "4px"
  md: "6px"
spacing:
  page-gap: "2rem"
  section-gap: "1.5rem"
  panel-padding: "1.5rem"
  card-padding: "1rem"
  control-gap: "0.75rem"
  list-row-padding: "0.75rem"
  page-gap-compact: "1.25rem"
  section-gap-compact: "1rem"
  panel-padding-compact: "1rem"
  card-padding-compact: "0.75rem"
  control-gap-compact: "0.5rem"
  list-row-padding-compact: "0.625rem"
  shelf-gap: "16px"
  grid-row-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.paper-ink}"
    textColor: "{colors.obsidian-ground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-primary-card:
    backgroundColor: "{colors.paper-ink}"
    textColor: "{colors.obsidian-ground}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  button-primary-disabled:
    backgroundColor: "{colors.graphite-edge}"
    textColor: "{colors.muted-text}"
  button-icon:
    textColor: "{colors.muted-text}"
    rounded: "{rounded.md}"
    size: "28px"
  chip-status:
    textColor: "{colors.ash-text}"
    typography: "{typography.meta}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "32px"
  chip-status-active:
    backgroundColor: "{colors.paper-ink}"
    textColor: "{colors.obsidian-ground}"
  input-search:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 12px 0 36px"
    height: "40px"
  nav-item:
    textColor: "{colors.ash-text}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.paper-ink}"
    textColor: "{colors.obsidian-ground}"
  world-tab:
    textColor: "{colors.muted-text}"
    padding: "8px 16px 10px"
  world-tab-active:
    textColor: "{colors.paper-ink}"
  media-card:
    backgroundColor: "{colors.card-face}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.md}"
  obi-band-east:
    backgroundColor: "{colors.east-band}"
    textColor: "{colors.band-white}"
    padding: "8px 12px 10px"
  obi-band-screen:
    backgroundColor: "{colors.screen-band}"
    textColor: "{colors.band-white}"
    padding: "8px 12px 10px"
  obi-band-arch:
    backgroundColor: "{colors.arch-band}"
    textColor: "{colors.band-white}"
    padding: "8px 12px 10px"
  world-hero:
    textColor: "{colors.band-white}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
  subfilter-active:
    backgroundColor: "{colors.band-white}"
    textColor: "{colors.obsidian-ground}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
---

# Design System: MediaTracker

## Overview

**Creative North Star: "Obi Kuşağı"**

Kapaklar sahnede, durum kuşakta. Japon kitap ve plak kapaklarını saran obi şeridi gibi, her eserin kapağının alt kısmını o eserin dünyasının baskı renginde düz bir kuşak sarar; durum, ilerleme sayısı ve ince ölçer o kuşakta okunur. Arayüzün geri kalanı bu kuşaklara sahne verecek kadar sessizdir: obsidyen zemin, kâğıt beyazı metin, kılçizgi kenarlar, 6 px köşeler. İstatistik kartı ızgarası ve üç sütunlu kalabalık panel düzeni bilinçli olarak reddedilir; açılışta kullanıcının kendi rafı ("Devam ediyor") ve tek satırlık bir özet görünür.

Üç dünya (Doğu, Kadraj, Arşiv) süs değil kimliktir ve her biri yalnız kendi baskı rengini ve kendi materyalinden gelen tek bir hareketi taşır: Doğu'da kuşağı ikiye ayıran kılıç kesiği, Kadraj'da yarıktan açılan projektör kapısı, Arşiv'de basılıp kalkan okra mühür. Hareket tek seferliktir, döngü yoktur; `data-effects="off"` ve `prefers-reduced-motion` her zaman kazanır. Tipografi tek bir groteskten (Onest) gelir: yumuşak, çok okunaklı, Türkçe karakterleri özenli. Kullanıcı 2026-11-21'de gerçek arayüz parçalarıyla yapılan karşılaştırmada seçti; önceki dar ve 800 ağırlıklı Archivo başlıkları yorucu bulundu.

Yoğunluk "operate" düzeyindedir: Türkçe, genel kitle, açıklama okumadan anlaşılır. Dünya adları her yerde içerdikleri türlerle birlikte yazılır ("Doğu · anime, manga, novel"). Dokuz hazır tema (koyu ve açık) aynı yapıyı `--app-*` tokenlarıyla yeniden renklendirir; dünya kuşak renkleri temadan bağımsızdır.

**Key Characteristics:**
- Düz baskı rengi kuşaklar; parlama, cam, yumuşak gradyan dolgu yok.
- Tek grotesk (Onest); başlıklar 700 ağırlık ve -0.03em aralıkla sakin, gövde 400–500.
- Birincil eylem dünya renginde değil, ters çevrilmiş kâğıt-mürekkep (açık zemin, koyu metin).
- Dünya rengi içerikte (kuşak, sekme alt çizgisi, kare işaret) yaşar; kabukta yaşamaz.
- Tek seferlik imza geçişleri, 900–1000 ms, `cubic-bezier(0.16, 1, 0.3, 1)`.

## Colors

Nötr, neredeyse renksiz bir obsidyen sahne ve üstünde üç doygun, mat baskı rengi: vermilyon, kobalt, okra.

### Primary
- **Doğu Vermilyonu** (#e2553a): Doğu dünyasının vurgu rengi; metin, odak halkası ve `data-resolved-accent="east"` modunda uygulama vurgusu. Kuşak dolgusu olarak kullanılmaz.
- **Doğu Kuşağı** (#c8402a): Doğu eserlerinin kapak kuşağı, Doğu dünya başlığı ve kılıç kesiği geçişindeki ayrılan bant. Beyaz metinle 4.5:1 üzeri kontrast verecek kadar koyudur.

### Secondary
- **Kadraj Kobaltı** (#3d7fd1): Kadraj vurgusu (metin, odak, accent modu).
- **Kadraj Kuşağı** (#2d6bbf): Film ve dizi kuşağı, Kadraj dünya başlığı.

### Tertiary
- **Arşiv Okrası** (#b08a3e): Arşiv vurgusu.
- **Arşiv Kuşağı** (#8a6a2f): Kitap kuşağı, Arşiv dünya başlığı.
- **Mühür Mürekkebi** (#d1ae63): Yalnız Arşiv damga geçişinin çift çizgili çerçevesi ve yazısı; ayrıca Arşiv accent modunun güçlü tonu.

### Neutral
- **Obsidyen Zemin** (#09090b): Sayfa zemini ve arama girdisi zemini (obsidian teması, varsayılan).
- **Yükseltilmiş Yüzey** (#18181b): Kenar çubuğu, mobil çekmece, açılır içerik zemini.
- **Kart Yüzü** (#27272a): Medya kartı ve panel zemini; obsidian temasında kılçizgi kenar rengi de budur.
- **Grafit Kenar** (#3f3f46): Güçlü kenar, hover kenarı, kapak yer tutucu zemini, pasif düğme zemini.
- **Kâğıt Mürekkep** (#fafafa): Birincil metin ve ters çevrilmiş birincil eylemin zemini.
- **Kül Metin** (#d4d4d8): İkincil metin, pasif menü öğesi.
- **Sessiz Metin** (#8f8f98): Meta satırları, sayaçlar, ipuçları.
- **Nötr Kuşak** (#2e2e35) ve **Kuşak Kâğıdı** (#f2f0ea): "Tümü" bağlamında `--w-band` ve onun metni.
- **Diğer Kuşak** (#4a4a52): Üç dünyaya girmeyen eserlerin kuşağı.
- **Projektör Kâğıdı** (#f6efe0) ve **Film Siyahı** (#050608): Yalnız Kadraj geçişinde ışık penceresi ve film şeridi.
- **Obsidian Vurgusu** (#8b5cf6): Obsidian temasının kendi `--app-accent` değeri; dünya-accent modu kapalıyken ikincil eylem renklerinde görünür. Obi yüzeyleri bunu kuşak veya birincil eylem için kullanmaz.
- **Durum renkleri**: danger (#fb7185), success (#34d399), warning (#fbbf24); yalnız anlam taşıyan küçük öğelerde (tamamlandı sayısı, silme hover'ı, yolculuk unvanı).

### Named Rules
**The Print Colour Rule.** Kuşak düz bir baskı rengidir: `background` tek bir renk, beyaz metin. Kuşağa gradyan, parlama, saydamlık veya bulanıklık eklenmez.

**The Band vs Accent Rule.** Her dünyanın iki tonu vardır: koyu `--w-band` dolgu içindir, açık `--w-primary` metin ve odak içindir. Açık tonu dolgu yapmak beyaz metnin kontrastını bozar.

**The Content Carries the World Rule.** Bir kartın kuşak rengi kartın kendi türünden gelir (`.obi-east` / `.obi-screen` / `.obi-arch` / `.obi-other`), sayfanın seçili dünyasından değil. "Tümü" görünümünde bir rafta üç renk yan yana durabilir.

## Typography

**Display Font:** Onest (system-ui, -apple-system, Segoe UI yedekleri)
**Body Font:** Onest
**Label/Mono Font:** Geist Mono, yalnız veri için (yıl, puan ızgarası, kimlik)

**Character:** Tek grotesk, yumuşak ve okunaklı: başlıklar 700 ağırlık, hafif sıkı aralık ve dengeli satır kırılımıyla sakin ama net; gövde rahat ve okunur. Mono yalnız tabular veri içindir, süs değildir.

### Hierarchy
- **Display** (700, 56px masaüstü / 44px mobil, 1.02, -0.03em, `text-wrap: balance`): Sayfa başlıkları ("Ana sayfa", "Kütüphanem", diğer sekmeler) ve boş durum başlığı (40px).
- **Headline** (700, 40px / 34px mobil, 1.02, -0.03em): Dünya başlığı kuşağındaki dünya adı.
- **Band Numeral** (700, 24px, -0.03em, tabular): Kapak kuşağındaki ilerleme sayısı; toplam 16px, birim 12px semibold normal izlemeyle. Filmde "İzlendi/Film" 22px.
- **Title** (600, 20px, -0.01em): Ana sayfa bölüm başlıkları ("Devam ediyor", "Bitirmeye yakın"); özet satırı 22–24px aynı ağırlıkta.
- **Card Title** (600, 15px, 18px satır, -0.01em, iki satıra kırpılır, hover'da açılır): Kart başlığı.
- **Body** (400, 15px, 1.6, en çok 56–60ch): Açıklamalar, alt başlıklar.
- **Meta** (500, 13px): Tür · alt tür satırı, durum çipleri, sayaçlar.
- **Label** (600, 12px, büyük harf yok): Kuşaktaki durum etiketi, "Daha fazla" bölüm adları, sekme altındaki tür listesi.
- **Data** (Geist Mono 500, 11–13px, tabular): Yıl, puan ızgarası, kaynak kimliği.

### Named Rules
**The One Grotesk Rule.** Bütün metin Onest'tir; hiyerarşi ölçek ve ağırlıkla kurulur, dar kesim veya ikinci bir display ailesi eklenmez.

**The Sentence Case Rule.** Etiketler ve başlıklar cümle düzeninde yazılır ("Medya ekle", "Devam ediyor"). Büyük harf + geniş izleme yalnız Arşiv damgasının kendi içindedir.

## Layout

Kabuk üç parçadır: lg (1024px) ve üstünde 240px genişliğinde yapışkan kenar çubuğu; 56px yüksekliğinde yapışkan üst bar (zemin rengiyle aynı, alt kılçizgi); ana alan. Sağ panel varsayılan kapalıdır. lg altında kenar çubuğu yerine üst barın altında yatay kaydırmalı beş ana hedef satırı ve bir `<dialog>` çekmece gelir.

Navigasyon beş ana hedefle sınırlıdır: Ana sayfa, Kütüphanem, Keşfet, Takvim, Profil. Geri kalanı "Daha fazla" altında Koleksiyon / Topluluk / Araçlar bölümleriyle katlanır; Ayarlar ve yolculuk (seviye/XP) satırı en altta ayrı durur. Arama ve "Medya ekle" üst barda değil, Kütüphanem başlığının sağındadır.

İçerik dizileri üç kalıptan birini kullanır:
- **Raf** (`obi-shelf`): yatay kaydırmalı kapak dizisi, sütun 168px (xl'de 184px), 16px aralık, `scroll-snap-type: x proximity`. Ana sayfa bölümleri ve Kütüphanem'in "Devam ediyor" satırı.
- **Izgara** (`obi-grid`): `repeat(auto-fill, minmax(156px, 1fr))`, xl'de 176px; satır aralığı 24px, sütun 16px.
- **Liste** (`obi-list`): tek sütun, 12px aralık; kart konteyner sorgusuyla yatay düzene geçer.

Ana sayfa `xl` üzerinde üç sütunlu bir ızgaradır ama raflar ve özet tam genişlik kaplar; yalnız üç küçük panel (son aktiviteler, dünya dağılımı, durum dağılımı) yan yana durur. Bölümler arası dikey aralık 36px'tir.

Yoğunluk tokenları `--app-page-gap`, `--app-section-gap`, `--app-panel-padding`, `--app-card-padding`, `--app-control-gap`, `--app-list-row-padding` üzerinden çalışır; `data-density="compact"` hepsini küçültür (frontmatter `*-compact` değerleri). Kesim noktaları: sm 640px, md 768px, lg 1024px, xl 1280px; kart için konteyner eşiği 520px.

## Elevation & Depth

Sistem düzdür. Derinlik gölgeyle değil ton katmanlarıyla kurulur: zemin (#09090b) < yükseltilmiş yüzey (#18181b) < kart yüzü (#27272a) < grafit kenar (#3f3f46). Kartlar dinlenme hâlinde gölgesizdir; hover yalnız kenarı belirginleştirir, kart kalkmaz. Tek gerçek yükselme geçici katmanlardadır: puan açılır menüsü ve modal'lar. Kapaktaki kuşak, hover/odakta 4px yukarı kayarak (`translateY(-4px)`) tek fiziksel ipucu verir.

### Shadow Vocabulary
- **Popover** (`box-shadow: 0 12px 28px -8px rgba(0,0,0,0.55)`): Kart içi hızlı puanlama menüsü.
- **Projector frame** (`box-shadow: inset 0 0 0 10px #050608`): Yalnız Kadraj geçişindeki ışık penceresinin film kenarı; bir çerçeve çizgisidir, yükselti değil.

### Named Rules
**The Flat Stage Rule.** Kartlar ve kuşaklar gölge taşımaz. Hover kenar rengini (`--app-border` → `--app-border-strong`) ve kapak parlaklığını (`brightness(1.07)`) değiştirir, kartı kaldırmaz.

## Shapes

Köşe dili sıkı ve basılı bir nesneyi andırır: varsayılan 6px (`rounded.md`) kartlar, düğmeler, girdiler, çipler, dünya başlığı ve menü öğeleri içindir. 4px (`rounded.sm`) dizi kapağı küçük resimleri ve puan ızgarası hücreleri; 2px (`rounded.hairline`) dünya renk kareleri ve dünya dağılım şeridi içindir. Hap (tam yuvarlak) yalnız kenar çubuğundaki ince XP ölçerinde görünür.

Kuşak dikdörtgendir ve kapağın alt kenarına yapışır; kenar çizgisi yoktur. Kapak oranı 2:3'tür. Favori kurdelesi kartın sağ üstünde `clip-path` ile kesilmiş bir bayraktır (`polygon(0 0, 100% 0, 100% 100%, 50% 58%, 0 100%)`). Ayırıcılar 1px kılçizgidir; dünya sekmesinin aktif işareti 3px kalınlığında, üst köşeleri yuvarlanmış bir alt çizgidir. Kapak yer tutucuları (`/placeholders/{type}.svg`) koyu zemin (#17171b) üzerinde dünyanın kuşak renginde tek bir geometrik şekil ve ince bir yatay çizgidir.

## Components

### Buttons
Kendinden emin ve sessiz; renk dünyaya, ters kontrast eyleme aittir.
- **Shape:** Hafif kavisli köşe (6px).
- **Primary:** Kâğıt-mürekkep tersine çevrilmiş düğme: açık zemin (#fafafa), koyu metin (#09090b), 15px semibold, 40px yükseklik, 16px yatay boşluk ("Medya ekle"). Kart içinde 36px yükseklik, 14px metin, artı ikonu ("+1 bölüm", "İzlendi").
- **Hover / Focus:** Hover'da `opacity: 0.9`; odakta 2px `--app-focus` halkası, zemin rengiyle 2px ofset.
- **Disabled:** Grafit zemin (#3f3f46), sessiz metin, `cursor: not-allowed`.
- **Icon:** 28px kare, 6px köşe, sessiz metin; hover'da `--app-hover` zemini ve birincil metin. Silme hover'da danger rengine döner.
- **Secondary (kenarlı):** Şeffaf zemin, `--app-border-strong` kenar, ikincil metin ("Parça ekle", "Sezon ekle").

### Chips
- **Style:** Durum filtresi çipleri: 32px yükseklik, 12px boşluk, 13px metin, 1px `--app-border` kenar, ikincil metin. Satırın başında cümle düzeninde "Durum" etiketi durur.
- **State:** Aktif çip birincil düğme gibi tersine döner (kâğıt zemin, koyu metin, semibold). Mobilde yatay kaydırılır.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** Kart yüzü (`--app-card-bg`), kapak bölgesi grafit (#3f3f46) yer tutucu.
- **Shadow Strategy:** Yok (Flat Stage Rule).
- **Border:** 1px `--app-border`, hover'da `--app-border-strong` (150ms).
- **Internal Padding:** Gövde 12px; paneller `--app-card-padding`.

### Inputs / Fields
- **Style:** Arama girdisi: 40px, 6px köşe, `--app-input-bg` zemin (obsidian'da zeminle aynı), 1px `--app-border-strong` kenar, solda 16px büyüteç, sağda isteğe bağlı tabular sonuç sayısı. Placeholder "Kütüphanende ara: başlık, tür, etiket".
- **Focus:** Kenar `--app-focus` rengine döner; parlama yok.
- **Select:** 32px, 6px köşe, `--app-border` kenar, solda sıralama ikonu, sağda çizilmiş ok.

### Navigation
- **Kenar çubuğu:** 240px, `--app-surface-1` zemin, sağ kılçizgi. Üstte marka işareti + 22px 700 "MediaTracker". Öğeler 40px yükseklik, 15px, 18px ikon. Aktif öğe birincil düğme gibi tersine döner (kâğıt zemin, koyu metin, ikon çizgisi 2.2). "Daha fazla" bir `<details>` katlamasıdır; aktif ikincil hedefte kendiliğinden açık kalır.
- **Üst bar:** 56px, zemin rengi, alt kılçizgi; lg üstünde etkin sayfanın adı ve bulut durum rozeti.
- **Mobil:** Üst barın altında beş ana hedef (36px, aynı ters aktif durum); menü düğmesi `<dialog>` çekmecesini açar (en çok 320px / 86vw).

### Medya Kartı (Signature Component)
Kapak üstte (2:3), gövde altta. Kapağın alt kenarını eserin dünya renginde kuşak sarar: 12px label durum ("İzleniyor"), 24px 700 ilerleme sayısı (bilinmeyen toplam "??"), 3px yüksekliğinde beyaz ölçer (zemini %30 beyaz; bilinmeyen toplamda ölçer boş kalır). Sol üstte puan rozeti (28px, koyu yarı opak zemin, yıldız); puansızken masaüstünde yalnız hover'da görünür. Tıklanınca 5×2 puan ızgarası açılır. Sağ üstte favori kurdelesi. Gövdede başlık, tür satırı, not ikonu ve eylem satırı (birincil +1 / İzlendi, ardından ikon eylemleri: tamamla, düzenle, grup düzenle, sil). Kart kapsayıcısı 520px'i aşınca (liste görünümü) yatay düzene geçer: kapak 148px sabit, gövde sağda; sezon, yazar, tür ve etiket satırları yalnız bu düzende görünür.

### Kuşak (Obi Band)
`.obi-band` düz `var(--obi, var(--w-band))` zemin ve beyaz metindir. Kartlarda, dizi grubu kartının küçük resminde ve dizi grubu ilerleme çubuğunda aynı yapı kullanılır. Ölçer genişliği 420ms `cubic-bezier(0.16, 1, 0.3, 1)` ile değişir.

### Dünya Sekmeleri (World Switcher)
Kütüphanem başlığının altında, alt kılçizgili bir sekme şeridi. Her sekme iki satırdır: 10px'lik dünya renk karesi + 16px semibold ad ("Doğu"), altında 12px tür listesi ("anime · manga · novel"). Aktif sekmenin altında dünyanın kuşak renginde 3px çizgi belirir; pasif sekme sessiz metindir.

### Dünya Başlığı (World Hero)
Bir dünya seçildiğinde sekmelerin altında 6px köşeli, `--w-band` renginde düz bir kuşak: solda 40px 700 dünya adı ve 14px açıklama, sağda alt filtre düğmeleri (36px, beyaz yarı opak kenar; aktif olan beyaz zemin, koyu metin). Doğu'da Anime / Manga / Novel, Kadraj'da Film / Dizi, Arşiv'de Kitap; her biri çizgisel SVG ikonla.

### Dünya Dağılım Şeridi
Ana sayfa özetinde tek bir 10px yüksekliğinde şerit, 2px aralıklarla dünya renklerine bölünür (`flex-grow` = eser sayısı); altında renk kareli kalın etiketler. Dağılım panelinde aynı renklerle 8px yüksekliğinde yatay çubuklar.

### Dünya Geçişi (imza hareketi)
Yalnız kullanıcı dünyayı değiştirdiğinde, ekranın tamamını kaplayan, tıklamayı engellemeyen (`pointer-events: none`, z 45) tek seferlik bir katman oynar; "Tümü"ye dönüşte oynamaz.
- **Doğu — kılıç kesiği (900ms):** Vermilyon kuşak (18vh) -8° eğimle belirir; 2px beyaz bıçak çizgisi -11° açıyla soldan sağa çekilir; kuşak çapraz kesimden ikiye ayrılıp zıt yönlere (±7vw, ±10vh) savrularak söner.
- **Kadraj — projektör kapısı (1000ms):** 1.85:1 oranlı projektör kâğıdı penceresi ince yatay bir yarıktan (`clip-path: inset(50% 0 50% 0)`) tam kareye açılır, bir kez titrer ve söner; `full` düzeyinde iki yanda dişli film şeritleri 26px kayar.
- **Arşiv — damga (1000ms):** -6° eğik, çift çizgili (6px `double`) okra çerçeveli "ARŞİV / KİTAPLIK DAMGASI" mührü 1.45 ölçekten 0.97'ye basılır, yerine oturur, mürekkep bir süre kalır ve kalkar.
- **Efekt düzeyleri:** `subtle` yalnız ana hareketi, `full` ek olarak karartma perdesini ve yardımcı katmanları oynatır; `off` ve `prefers-reduced-motion: reduce` hiçbirini oynatmaz.

## Do's and Don'ts

### Do:
- **Do** kuşakları düz baskı rengiyle doldur: Doğu #c8402a, Kadraj #2d6bbf, Arşiv #8a6a2f, diğer #4a4a52; metin her zaman beyaz.
- **Do** kartın kuşak rengini kartın kendi türünden al (`.obi-east` / `.obi-screen` / `.obi-arch` / `.obi-other`), seçili sayfa dünyasından değil.
- **Do** dünya adlarını her görünür yerde içerdiği türlerle birlikte yaz ("Kadraj · film, dizi").
- **Do** başlıkları ve kuşak sayılarını Onest 700, -0.03em aralık ve `line-height: 1.02` ile kur; dar kesim (`font-stretch`) ve 800 ağırlık kullanma.
- **Do** birincil eylemi tersine çevrilmiş kâğıt-mürekkep düğmesiyle göster (`--app-text-primary` zemin, `--app-bg` metin).
- **Do** renkleri `--app-*` ve `--w-*` tokenlarından çek ki dokuz tema ve `data-density="compact"` çalışmaya devam etsin.
- **Do** hareketlerde `cubic-bezier(0.16, 1, 0.3, 1)` kullan, yalnız `transform`, `opacity`, `clip-path` ve renk animasyonla; her hareket tek seferlik olsun ve `data-effects="off"` ile `prefers-reduced-motion` altında kapansın.
- **Do** yeni kapak dizilerini raf (168/184px), ızgara (156/176px) veya liste kalıplarından biriyle kur.

### Don't:
- **Don't** gradyan metin, cam/bulanık arka plan (`backdrop-filter`) ya da parlama gölgesi kullanma.
- **Don't** kuşağa yumuşak gradyan, saydamlık veya ışıltı ekleme; kuşak bir baskı rengidir.
- **Don't** başlıkların üstüne küçük büyük harfli üst etiket (eyebrow/kicker) koyma; sayfanın kimliğini başlığın kendisi taşır.
- **Don't** emoji veya yazı karakteri ikonları kullanma; ikonlar çizgisel SVG'dir (lucide ya da elle çizilmiş dünya ikonları).
- **Don't** döngüsel animasyon ekleme veya dünya geçişini dünya değişimi dışında (sekme geçişi, hidrasyon, medya ekleme) tetikleme.
- **Don't** açık dünya vurgusunu (#e2553a, #3d7fd1, #b08a3e) beyaz metinli dolgu olarak kullanma; dolgu için kuşak tonları vardır.
- **Don't** kartlara gölge, kalkma (`translateY`) veya dünya renginde kabuk kenarı verme; dünya rengi kuşakta yaşar.
- **Don't** istatistik kartı ızgarası ya da ikon kutulu sayfa başlığı ile ana sayfayı kalabalıklaştırma.

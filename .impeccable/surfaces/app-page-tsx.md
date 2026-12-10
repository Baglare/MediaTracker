---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/app-shell/app-shell.tsx","components/media-card.tsx"]
---

# Surface brief: MediaTracker ana uygulama (Ana sayfa / Kütüphanem kabuğu)

Scope: authenticated app shell (sidebar, topbar), Ana sayfa (Dashboard), Kütüphanem, medya kartı, seri kartı, dünya geçişleri. Mode: Operate.
Audience: genel kitle, Türkçe; ilk kez gelen biri açıklamasız anlamalı. Job: kütüphaneye bakmak, kaldığı yerleri görmek, hızla ilerleme işlemek.
Constraints: veri/sync/hosting mantığı değişmez; döngüsel animasyon yok; reduced-motion ve data-effects öncelikli; 9 tema çalışmaya devam eder; widget varsayılan sırası ve tema preset değerleri mevcut testlerle sabit.

## Direction contract

THESIS: Kapaklar sahnede, durum kuşakta. Her eserin kapağının alt kısmını dünya renginde düz bir obi kuşağı sarar; durum ve ilerleme o kuşakta okunur. Reddettiği düzen: büyük sayı + istatistik kartı ızgarası ve kalabalık çok sütunlu paneller.

OWN-WORLD: Mürekkep siyahı zemin (obsidian preset #09090B; preset değerleri testle sabit), kâğıt beyazı metin, tek grotesk (Archivo, wdth 75–100; dar kesim başlık ve kuşak rakamları). Dünya kuşak renkleri: Doğu vermilyon #C8402A, Kadraj kobalt #2D6BBF, Arşiv okra #8A6A2F (metin/odak vurgusu #E2553A / #3D7FD1 / #B08A3E). Kuşak düz baskı rengi; parlama, cam, gradyan metin, üst etiket, emoji ikon yok. Kılçizgi ayırıcılar, 6 px köşe.

STORY: Ziyaretçi Ana sayfada tek satırlık kitaplık özetini ve hemen altında "Devam ediyor" kapak rafını görür, kuşaktaki +1 ile ilerleme işler, kapağa basarak detaya gider. Kütüphanem'de dünya sekmeleriyle (türleri yazılı) süzer, arar, ekler.

FIRST VIEWPORT: Solda 5 öğeli menü (Ana sayfa, Kütüphanem, Keşfet, Takvim, Profil); altında katlanır "Daha fazla" (Koleksiyon, Topluluk, Araçlar); en altta Ayarlar ve seviye satırı. Ana sayfa: dar kesim büyük başlık, tek cümlelik özet + üç renkli dünya kuşağı, ardından "Devam ediyor" obi rafı. Kütüphanem: büyük başlık yanında arama ve "Medya ekle", altında dünya sekmeleri (Doğu · anime, manga, novel / Kadraj · film, dizi / Arşiv · kitap), dünya seçiliyse düz renk dünya kuşağı, ardından raf ve ızgara. Sağ panel yalnız 2xl ekranlarda.

FORM: Obi Kuşağı; kendi sıralı listemin 1. adayı (IMPECCABLE'S PICK, kullanıcı seçti). seed:99f3735cd07af8d0

SIGNATURE: Dünya değişiminde tek seferlik hareket: Doğu'da beyaz kılıç kesiği vermilyon kuşağı ikiye ayırır; Kadraj'da projektör kapısı ince yarıktan açılır, kenarlarda film şeridi kayar; Arşiv'de okra çift çizgili mühür basılıp kalkar. 900–1000 ms, ease-out-expo, reduced-motion ve efekt kapalıyken çizilmez.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Genel kitle: film, dizi, anime, manga/manhwa/manhua, novel ve kitap takip eden Türkçe konuşan kullanıcılar. Uygulamaya ilk kez gelen biri, açıklama okumadan ne yapacağını anlayabilmeli. Hesap zorunlu değildir; misafir/yerel kullanım birinci sınıftır, hesap ve sosyal özellikler isteğe bağlıdır.

## Product Purpose

Farklı medya türlerini tek kütüphanede toplamak, ilerlemeyi (bölüm/cilt/sayfa) hızla işlemek, puan/favori/not tutmak ve sıradakini bulmak. En sık yapılan iş kütüphaneye bakmaktır: koleksiyonu gezmek, filtrelemek, neyin nerede kaldığını görmek. Başarı: kullanıcı açtığı anda kendi koleksiyonunu ve kaldığı yerleri görür, bir iki dokunuşla ilerleme işler.

## Positioning

Tek bir türe (yalnız anime ya da yalnız film) odaklanan takipçilerin aksine film, dizi, Doğu yayınları ve kitapları aynı kütüphanede, tür ailesine göre üç "dünya" altında toplar: Doğu (anime/manga/novel), Kadraj (film/dizi), Arşiv (kitap). Local-first çalışır: hesap açmadan tam kullanılır, veri önce kullanıcının tarayıcısındadır.

## Operating Context

- Sekmeli ana uygulama (`/` altında Dashboard, Kütüphanem, Keşfet, Takvim, AI Danışman, Aktivite, Ayarlar) ve ayrı sayfalar (profil, akış, öneriler, bildirimler, kişiler, ilerleme, hedefler, gizlilik).
- Dış kaynaklar: TVmaze, Open Library aktif; AniList ve TMDB canlı erişimi v1'de kapalı, OMDb yalnız eski kayıt uyumu.
- Kişiselleştirme: 9 hazır tema (koyu ve açık), custom tema, accent modu, efekt yoğunluğu (off/subtle/full), yoğunluk (compact), Dashboard widget düzeni.
- Production: mediatracker.baglare.com.tr (TürkHosting Plesk/Passenger). Bu tasarım çalışması hosting/deploy davranışını değiştirmez.

## Capabilities and Constraints

- İlerleme: +1, tamamla, manuel düzenleme; bilinmeyen toplam (`totalProgress = 0`) "bilinmiyor" demektir.
- Durumlar: izleniyor/okunuyor, tamamlandı, planlandı, duraklatıldı, bırakıldı. Puan 0–10, favori, etiket, kişisel not.
- Seri grupları (TVmaze sezonları, AniList ilişkileri, manuel gruplar), Release Calendar, hedefler, XP/seviye, sosyal profil ve takip, AI Danışman (deterministik, kütüphane tabanlı).
- Kullanıcı tercihleri, sync kuyruğu ve owner-scoped yerel veri sözleşmeleri korunmalıdır; görsel çalışma veri/sync mantığına dokunmaz.
- Hareket sözleşmesi: döngüsel animasyon yok, reduced-motion ve `data-effects` tercihi önceliklidir.
- Arayüz dili Türkçe.

## Brand Commitments

- Ad: MediaTracker; mevcut logo maskesi `/brand/media-tracker-mark.svg`.
- Üç dünya kimliği ürünün parçasıdır: Doğu, Kadraj, Arşiv. Kullanıcı her dünyanın kendine özgü, kaliteli efektlerle ayrışmasını istiyor (Doğu'da katana/mürekkep hissi; diğerlerinde kendi dünyalarına ait karşılıklar). Dünya adları ilk bakışta anlaşılmadığı için yanlarında içerdikleri türler görünür olmalı.

## Information Architecture Decisions

- 2026-11-21 (kullanıcı): "Ana sayfa" (özet + "Devam ediyor" rafı) ve "Kütüphanem" (tüm koleksiyon, arama, dünya ve durum filtreleri) ayrı sayfalar olarak kalır; birleştirilmez.

## Evidence on Hand

- Yerel demo/mock kütüphane (`lib/mock-media`), `/placeholders/{type}.svg` kapak yer tutucuları.
- Gerçek kullanıcı yorumu: arkadaş çevresinden "site karışık" geri bildirimi; kullanıcı bunu çok fazla menü, ekran kalabalığı, nereden başlanacağının belirsizliği ve dünya kavramının anlaşılmaması olarak tarif etti.
- Kullanıcı yorumu, müşteri sayısı, istatistik veya basın kanıtı yok; uydurulmamalı.

## Product Principles

1. Kütüphane merkezdir: açılışta kullanıcının kendi koleksiyonu ve kaldığı yerler görünür.
2. Aynı anda daha az şey: her ekranın tek bir birincil görevi vardır; ikincil bilgi istenince açılır.
3. Kendini açıklayan yapı: menü az ve tanıdık, dünyalar içerdikleri türlerle birlikte adlandırılır.
4. Hesapsız tam değer: misafir kullanıcı hiçbir ekranda eksik ya da kilitli hissetmez.
5. Dünyalar kimliktir, süs değil: her dünyanın efekti kendi materyalinden gelir ve kullanıcının hareket tercihine uyar.

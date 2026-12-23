# dicelings-pass

Dicelings'in oynanabilir derlemesi. Oyun yeni bir yöne geçti: **Zindan Efendisi**. Oyuncu zindanın efendisidir:
kapıya gelen kahraman partilerini tavernada (Tezgâh) okur, Öldür ya da Geçir der; Öldür'de parti odalara girer ve
efendi, kahramanların zarlarına kendi efendi zarlarıyla müdahale eder (İt, Ters Çevir…). Aynı sayıyı atan ırklar
Yankı ya da Kavga yapar. Bir koşu 5 kattır; Kemik, Zindanın Kalbi ağacına gider.

- **Zindan Efendisi (geliştirmede):** `zindan.html` lab listesini açar. Başlıcaları:
  - `zindan.html?lab=kosu`: oyunun kendisi. Başlık ekranıyla açılır (Devam et / Yeni koşu / Ayarlar: ses, dil, ipuçları, dersler); yeni koşu kısa girişle ve boş zindanla (kurulum) başlar, her ekranın ilk açılışında bir ipucu kartı çıkar. Sonra 5 katlık koşu (Tezgâh, odalarda savaş, ganimet, kat ödülü, Hazırlık, koşu sonu, Kalp). İlk koşunun ilk üç katı birer ders: kat 1 zarı bükmek (İt), kat 2 Kavga, kat 3 Tezgâh kararı; ilk koşudan sonra Ayarlar'da "Dersleri yeniden oyna". Savaşta ateş, zehir ya da elektrik yüzü gelen zar o elementle görünür (kor, zehir baloncuğu, yıldırım). Telefonda da oynanır (dik ve yatay); Tezgâh üç adımdır: Partiyi tanı, Bak, Karar ver. `&ders=1` dersli koşu açar, `&yeni=1` açılışı atlar (geliştirme).
  - `?lab=tezgah` (Göz ve değer biçme), `?lab=savas` (tek karşılaşma), `?lab=taverna`, `?lab=kalpagaci`,
    `?lab=zarSavas`, `?lab=denge`.
  - Dil: `&lang=tr` ya da `&lang=en` (varsayılan İngilizce).
- **Eski Dicelings:** kök `index.html`, oyuncunun kahraman takımını yönettiği önceki sürüm. 6 Aralık 2026'daki son hali
  `arsiv/2026-12-06/`. Eski sürümde yeni iş açılmıyor.
- **Karşılaştırma sayfaları:** `karsilastir/` (zar kutusu sürümleri).
- **Kaynak:** Gizli D-celings reposundaki `game/` projesinin derlemesi (`npm run build` → `dist/`). Buradaki dosyaları
  elle değiştirme; kaynakta değiştirip yeniden derle. Her yayında derleme dosyaları yenilenir; bu README, `arsiv/` ve
  `karsilastir/` kalır.
- Ses ve müzik (`ze-ses/`): kaynaktaki betikle üretildi, dışarıdan kayıt ya da örnek yok.
- Sprite'lar: MiniFolks (lisanslı). Yazı tipi: Jersey 10 (SIL OFL). Zindanın Kalbi görseli yapay zekâ üretimi
  (`ze-kalp/KAYNAK.md`).

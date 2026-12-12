# Zindan Efendisi uygulama simgesi

Kullanıcının seçimi (2026-12-12, "Seyrek olan olsun"): **T2C**, atılan göz zarı. Ortada büyük mor efendi zarı (önde tek
büyük göz, öbür noktalar göz), çevresinde dört koyu silüet zar, sönük göz pırıltılarıyla.

- **Üretici:** `tools/ui_art/simge_atis.py` (`takim()`); kodla çizildi, elle piksel düzeltmesi yok, yapay zekâ üretimi yok.
  Betik yeniden çalıştırılınca aynı dosyalar çıkar.
- **Büyükler** (`icon-64` asıl çizim; `128`, `192`, `256`, `512`, `1024` onun tam katı, piksel bozulmaz). `icon-180`
  (Apple ana ekranı) `192`'nin ortadan kırpılmışı (her kenardan 6 piksel zemin).
- **Küçükler** (`icon-16`, `24`, `32`, `48`): o boyda ayrıca çizilen yalnız ana zar, saydam zemin (silüetler küçük boyda
  karışıyor).
- **Masaüstü paketi:** `zindan-efendisi.ico` (16, 24, 32, 48, 256). macOS `.icns` ve paketin istediği öbür boylar
  `icon-1024.png`'den üretilir (Tauri: `tauri icon`).
- **Kullanan:** `game/zindan.html` (16, 32, Apple 180). Eski Dicelings (`index.html`) kendi simgesini `public/icon/`'da tutar.
- Lab: `gorsellab.html#simge` (Görsel lab, "Uygulama simgesi").

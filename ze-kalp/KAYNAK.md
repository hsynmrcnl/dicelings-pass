# Zindanın Kalbi: kalp görseli

`kalp.png`: Kalp'in dört büyüme aşaması (ağaç ekranının ortasındaki atan kalp; aşama 2–5, 1. aşama kodla çizilen
kıvılcımdır). 64×64 hücreli şerit, her kalp hücresinde alt orta hizalı.

- **Kaynak:** yapay zekâ üretimi. PixelLab (`api.pixellab.ai`, `v2/create-image-pixflux`), 2026-12-11, Görsel oturumu.
  Dört üretim (her aşama bir tane), tohum 7, zorunlu et paleti (12 renk), saydam zemin.
- **Üretim betiği ve istem metinleri:** `tools/kalp_art/pixellab_kalp.py`.
- **İşleme:** `tools/kalp_art/kalp_isle.py` (palete en yakın renge oturtma, saydamlık 0 / 255, 4. aşamanın mor tonları
  et tonlarına çekildi, kırpma ve şeride dizme). Elle düzeltme yok.
- **Not:** Steam içerik anketinde "önceden üretilmiş yapay zekâ içeriği" olarak bildirilir (harita ikonları ve süsleri
  gibi: `tools/map_art/`). Görsel yüklenemezse ekran kodla çizilen yedek kalbi gösterir (`view/kalp/ortak.ts` `kalpCiz`).

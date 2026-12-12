# Uygulama simgesi seçenekleri (lab)

`<a|b|c>-64.png` büyük simge (zeminli), `<a|b|c>-32.png` ve `-16.png` zeminsiz küçük simge. Görsel lab'ın
"Uygulama simgesi" sayfası (`gorsellab.html#simge`) bunları gerçek boylarında gösterir. Seçim yapılana dek oyunun simgesi
`public/icon/` (eski Dicelings zarı) olarak kalır.

- **Efendi zarı seçenekleri:** `a1`–`a4` (cilalı, beşli yüz, taçlı, mor alev), `tools/ui_art/simge_efendi.py`; lab'da
  `gorsellab.html#simge` (ilk üç seçenek `#simge-ilk`). Yapay zekâ üretimi yok.
- **Atılan göz zarı:** `t1`–`t3` (fırlatılan, avuç dolusu, takla izi), `tools/ui_art/simge_atis.py`: göz noktalı zarın
  daha piksel (64 piksel, gövdede dama yok, yan noktalar elle çizilmiş göz damgası), daha eğik, havada atılıyormuş gibi
  hali; arkada silüet zarlar ve hız çizgileri. 64 zeminli, 32 ve 16 zeminsiz (yalnız zar). Lab'da `#simge-atis`.
  Yapay zekâ üretimi yok.
- **T2 dağılımları:** `t2a`–`t2c` (yalnız 64; küçük simgeleri `t2`'ninki), aynı betik: kullanıcı T2'yi seçti; ana zar tam
  ortada ve 44 piksel, silüetler elle seçilmiş düzensiz yerlerde (`DAGILIM`). Telefonun yuvarlak köşesinde kesilen piksel
  betikte denetlenir (`kose_kesik`). Lab'da `gorsellab.html#simge` (varsayılan görünüm).
- **Göz noktalı zar:** `g1`–`g3` (dik açı, yuvarlanan, çok gözlü), `tools/ui_art/simge_gozlu.py`: boynuzsuz, açılı duran
  zar, bütün noktaları göz. Yuvarlak köşeli küp ışın izlemeyle her boyda ayrıca çizilir (128 ve 64 zeminli, 32 ve 16
  zeminsiz; başka boy gerekirse aynı betikten çıkar). Lab'da `gorsellab.html#simge-goz`. Yapay zekâ üretimi yok.
- **Kaynak:** kodla çizildi, `tools/ui_art/simge.py` (Görsel oturumu, 2026-12-12). Elle piksel düzeltmesi yok; betik
  yeniden çalıştırılınca aynı dosyalar çıkar.
- **B'nin kalbi:** oyunun kendi kalp görseli `public/ze-kalp/kalp.png` (64'te 3. aşama, 32'de 1. aşama). O görsel yapay
  zekâ üretimidir (PixelLab; ayrıntı `public/ze-kalp/KAYNAK.md`): B seçilirse simge de Steam içerik anketinde
  "önceden üretilmiş yapay zekâ içeriği" olarak bildirilir. A ve C'de yapay zekâ üretimi yok.
- **Renkler:** efendi zarı moru (zar oturumunun efendi renk ailesi), altın noktalar, et paleti
  (`tools/kalp_art/kalp_isle.py` ile aynı), kemik ve taş tonları betikte.

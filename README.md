# Bostan Rehberi (PWA)

Kent Bostanları — Güz ve Bahar–Yaz yetiştiricilik rehberi, tek uygulamada.

## Yapı
| Dosya | İşlev |
|---|---|
| `index.html` | Kabuk: üstte sezon anahtarı (Güz / Bahar–Yaz), kurulum ve güncelleme çubukları |
| `guz.html` | Güz rehberi (11 sekme) |
| `bahar.html` | Bahar–Yaz rehberi (11 sekme) |
| `manifest.json`, `sw.js` | Uygulama bilgisi, çevrimdışı çalışma |
| `img-*.jpg`, `*.png` | Fotoğraflar ve simgeler |

## Sezon seçimi
- İlk açılışta tarihe göre: Ocak–Temmuz Bahar–Yaz, Ağustos–Aralık Güz.
- Sonra kullanıcı üstteki anahtardan kendisi seçer; seçim hatırlanır.
- Seçim tarihe göre olması gereken sezondan farklıysa üstte uyarı bandı çıkar.
- Ay sınırı geçilince (Temmuz→Ağustos, Aralık→Ocak) sezon otomatik değişir ve bant bilgi verir.

## Yayın (GitHub Pages)
Tüm dosyalar aynı klasörde, alt klasör yok. Depoya yükle → Settings → Pages → main / (root).

## Güncelleme
`guz.html`, `bahar.html` veya `index.html` değişince `sw.js` içindeki `CACHE_VERSION` değerini bir artır.

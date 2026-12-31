# DESIGN.md

Panduan desain portofolio Muhammad Aidil. Nilai warna dan huruf ada di bagian atas `css/styles.css`.

## Gaya
Editorial modern: latar kertas hangat, tinta arang, satu aksen terakota, garis tipis sebagai pemisah.

## Warna (pakai variabel CSS)
| Variabel | Terang | Gelap | Kegunaan |
|---|---|---|---|
| `--bg-paper` | #F6F2EA | #151311 | Latar |
| `--bg-surface` | #FDFBF7 | #1F1C18 | Kartu dan dialog |
| `--bg-band` | #ECE6DA | #1B1815 | Bagian selang-seling |
| `--ink-primary` | #1A1714 | #F4EFE6 | Teks utama |
| `--ink-secondary` | #524A42 | #C4BBB0 | Teks pendukung |
| `--accent` | #A63419 | #EE7B5C | Aksi utama dan fokus |

## Huruf
Newsreader untuk judul, Plus Jakarta Sans untuk isi, IBM Plex Mono untuk label kecil.

## Galeri dan gerak
- Gambar aplikasi berbingkai ponsel, sudut 26px, bayangan lembut.
- Di HP digeser ke samping: gambar tengah membesar, yang di tepi miring dan memudar.
- Di layar lebar empat gambar sejajar.
- Hormati `prefers-reduced-motion`.

## Aturan
- Rancang untuk HP dulu, tanpa geser halaman ke samping di 320px.
- Fokus keyboard terlihat, setiap gambar punya `alt`, kontras mengikuti WCAG AA.
- Teks baru ditambahkan juga terjemahannya di `js/extra.js`.
- Sumber luar atau skrip di `<head>` yang berubah: perbarui Content Security Policy.

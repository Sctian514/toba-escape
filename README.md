# Toba Escape — Desain Frontend Website Wisata Danau Toba

**Toba Escape adalah proyek desain dan pengembangan frontend** untuk website panduan wisata Danau Toba. Pengunjung bisa mengenal destinasi, menjelajahi budaya dan kuliner Batak, serta mencoba merencanakan perjalanan dari pemilihan tempat hingga simulasi pemesanan.

![Tampilan beranda Toba Escape di desktop dengan foto Danau Toba, navigasi, dan formulir pencarian perjalanan](docs/beranda.webp)

## Apa yang bisa dicoba?

| Fitur | Interaksi pengunjung |
| --- | --- |
| Peta dan destinasi | Pilih salah satu dari delapan destinasi melalui pin atau daftar, buka detail tempat, lalu lihat aktivitas dan paket terkait. |
| Budaya dan kuliner | Baca cerita tentang rumah Bolon, tenun ulos, dan tarian Tor-tor. Pilih kartu makanan untuk mengenal hidangan seperti ikan arsik dan mie gomak. |
| Perencanaan perjalanan | Bandingkan itinerary dua, tiga, atau empat hari. Cari paket berdasarkan destinasi, saring berdasarkan durasi, dan urutkan penawaran berdasarkan harga. |
| Simulasi pemesanan | Pilih paket wisata atau penginapan, masukkan tanggal dan jumlah tamu, lalu lihat total harga. Untuk penginapan, ringkasan juga memperhitungkan kamar dan jumlah malam. |
| Galeri dan preferensi | Perbesar foto, jelajahi galeri dengan tombol panah, ganti bahasa Indonesia–Inggris, atau aktifkan mode gelap. |

## Fokus desain frontend

Antarmuka prototipe diwujudkan dengan **Next.js App Router, React, TypeScript, dan Tailwind CSS**. Pada desktop, pengunjung menjelajah lewat navigasi atas. Pada ponsel, navigasi bawah memberi akses langsung ke beranda, peta, paket, dan pemesanan. Halaman `/system` menampilkan palet warna, tipografi, serta contoh tombol, fokus keyboard, dan pesan validasi.

Data wisata dibundel bersama aplikasi. Pemesanan dan pendaftaran newsletter adalah **simulasi di browser**. Konfirmasi di layar menandai akhir demonstrasi; harga, rating, cuaca, dan testimoni menggunakan data contoh. Kredit foto dan tautan sumber tersedia melalui tombol **Kredit foto** di footer.

## Menjalankan aplikasi

Di folder proyek, jalankan perintah berikut dengan Node.js 20.9 atau yang lebih baru.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang dicetak Next.js. Untuk menjalankan versi produksi, gunakan `npm run build`, kemudian `npm start`.

## Konten dan tampilan

- `src/data/travel.ts` memuat destinasi, penawaran, harga contoh, aktivitas, galeri, dan itinerary.
- `src/app/globals.css` memuat tema Tailwind, font lokal, tata letak responsif, dan gaya komponen.
- `src/components/` memuat halaman dan interaksi, termasuk peta, pencarian, dialog, dan formulir pemesanan.
- Halaman seperti `/detail/samosir`, `/packages/inap`, dan `/booking/slow` bisa dibuka langsung. Tautan dari prototipe seperti `/#detail/samosir` juga didukung.

## Pengujian

```sh
npm run typecheck
npx playwright install chromium
npm run test:e2e
```

Playwright menjalankan aplikasi lalu menguji alur desktop dan ponsel. Untuk menguji server yang sudah aktif, isi variabel lingkungan `TOBA_TEST_URL` dengan alamat server. Pengujian juga dapat menggunakan Google Chrome yang terpasang melalui `PLAYWRIGHT_CHANNEL=chrome`.


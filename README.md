# Bomul PWA (v12)

Paket ini sama dengan versi link Claude per 21 Nov 2026, ditambah fitur khusus PWA:
mode offline (service worker), pemasangan di layar utama, kartu **Notifikasi HP**,
dan kartu **Cadangan data** (unduh dan pulihkan file JSON) di Pengaturan.

## Isi
- `index.html` aplikasi (satu berkas)
- `sw.js` service worker (cache offline)
- `manifest.webmanifest` dan folder `icons/` (ikon aplikasi: logo Bomul huruf B dengan panah emas)
- `.nojekyll` agar GitHub Pages menyajikan berkas apa adanya

## Pasang di GitHub Pages
1. Buat repository di GitHub (atau pakai yang sudah ada), lalu unggah **isi** folder ini
   (`index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll`, folder `icons`) ke bagian paling atas repository.
2. Buka Settings, Pages, lalu pilih Deploy from a branch, branch `main`, folder `/ (root)`. Simpan.
3. Tunggu 1 sampai 2 menit. Alamatnya `https://NAMAKAMU.github.io/NAMA-REPO/`.
4. Buka alamat itu **sekali saat online** supaya semua berkas tersimpan untuk mode offline.

## Mengganti PWA lama (jangan kehilangan data)
1. Di PWA lama, buka Pengaturan dan unduh cadangan data dulu.
2. Unggah berkas baru ke repository dan alamat yang **sama** (data tersimpan per alamat, jadi alamat baru berarti data kosong).
3. Buka aplikasi, tutup lalu buka lagi (atau muat ulang dua kali) sampai Pengaturan menampilkan "Versi PWA v12".
4. Kalau data tidak muncul, pakai Pengaturan, Cadangan data, Pulihkan dari file.

## Memasang di HP
- Android (Chrome): tombol Pasang aplikasi muncul di Pengaturan, atau menu browser, Instal aplikasi.
- iPhone/iPad (Safari): tombol Bagikan, lalu Tambah ke Layar Utama. Hanya Safari yang bisa memasang di iOS.

## Memperbarui di kemudian hari
Setiap mengganti `index.html`, ubah angka di `const V = "bomul-v12"` pada `sw.js` (misalnya `bomul-v13`), lalu unggah.
Pengguna akan mendapat versi baru setelah membuka aplikasi dan memuat ulang sekali atau dua kali.

## Ikon baru tidak langsung berubah di HP
- Android (Chrome): ikon diperbarui sendiri. Chrome mengecek saat aplikasi dibuka (paling sering sekali sehari), lalu memasang pembaruan setelah aplikasi ditutup, HP dicas, dan tersambung WiFi. Biasanya terlihat dalam satu sampai dua hari.
- iPhone: ikon tidak berubah sendiri karena tersimpan saat ditambahkan. Harus dihapus dari Layar Utama lalu ditambahkan lagi.
- **Sebelum menghapus ikon di HP mana pun, unduh dulu cadangan** (Pengaturan, Cadangan data, Unduh cadangan). Di iPhone, menghapus aplikasi dari Layar Utama bisa ikut menghapus data di dalamnya.

## Notifikasi HP (baru di v12)
Di Pengaturan, kartu **Notifikasi HP** mengatur tiga jenis pengingat yang dikirim sebagai notifikasi sistem:
- Hutang dan piutang jatuh tempo: satu ringkasan per hari mulai pukul 08.00, selama masih ada yang lewat jatuh tempo atau jatuh tempo dalam 7 hari. Berhenti sendiri saat semuanya lunas.
- Pengingat menabung per tujuan: sekali per minggu atau per bulan sesuai pengaturan tujuan (tanpa jam: mulai 08.00). Berhenti sendiri setelah kamu menabung.
- Peringatan budget: saat pemakaian mencapai 75% dan saat terlampaui, sekali per level per periode.
Tekan Izinkan notifikasi sekali saat diminta. Pengingat menabung global tetap diatur di kartu Pengingat menabung.

## Batasan yang perlu diketahui
- Notifikasi pengingat hanya muncul saat Bomul terbuka atau masih berjalan di latar belakang. Notifikasi saat aplikasi benar-benar tertutup butuh server push, dan itu tidak dipakai (tanpa backend online).
- Data tersimpan di perangkat. Tidak ada sinkron antar HP. Pindah HP atau bersihkan data browser: pakai Cadangan data.
- Font Plus Jakarta Sans diunduh dari Google Fonts saat pertama dibuka online. Tanpa itu, aplikasi memakai font bawaan dan tetap berfungsi.

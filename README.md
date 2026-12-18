# Noor Presence — Absensi Pengajian Pengurus

Frontend statis (HTML/CSS/JS) untuk GitHub Pages. Backend: Google Apps Script (REST API JSON) + Google Sheets.

```
index.html      ← halaman utama (HARUS di root repo)
css/style.css
js/config.js    ← isi GAS_URL di sini
js/app.js
```

Isi `js/config.js` dengan URL Web App Apps Script (`.../exec`) sebelum upload.
Panduan lengkap: lihat `PANDUAN-INSTALASI.md`.

## Pembaruan: ID Card, Pendamping, Hapus
- Judul kartu otomatis: ID CARD PENGURUS DAERAH / DESA / KELOMPOK (pilih "Tingkat pengurus" di form).
- Kode barcode baru berformat `KTP-` + inisial + angka (mis. `KTP-IH001`). Kartu lama tetap valid.
- Unduh JPG: tombol di pratinjau kartu, atau centang beberapa pengurus lalu "JPG Terpilih".
- Kartu Pendamping (PDP-001 dst): cetak/unduh dari tombol "Kartu Pendamping". Saat dipindai di sesi aktif, muncul isian Nama, Kelompok, Desa, Dapukan. Pendamping belum masuk Laporan.
- Hapus: ikon hapus per baris, atau "Hapus Terpilih". Yang punya riwayat kehadiran ditanya ulang sebelum dihapus beserta riwayatnya.
- Umur otomatis dari tanggal lahir (di kartu, tabel, dan form).
- Logo di sidebar mengikuti logo yang diunggah di Pengaturan → ID Card.
- Kartu Belakang: tombol "Cetak Belakang" / "Kartu Belakang" (cetak atau JPG).

## Pembaruan 10 — Data Pendamping bernama
- Pendamping didaftarkan lengkap (Nama, Dapukan, Jenis, Kelompok/Desa); kartu menampilkan nama & dapukan.
- Scan kartu pendamping: nama langsung muncul dan hadir tercatat otomatis.
- Absen manual hanya menampilkan pengurus yang belum absen.
- Total hadir = pengurus wajib + pendamping (persentase tetap khusus pengurus).
- Pembaruan 11: data pendamping ditambah Tempat/Tanggal lahir, Alamat, No. HP (tampil di kartu).
- Pembaruan 12: urutan form pendamping disusun ulang; No. HP disimpan tetapi tidak dicetak di kartu.
- Pembaruan 13: tombol Simpan selalu tampil di bawah form pendamping.
- Pembaruan 14: unggah foto pendamping (tampil di ID Card).
- Pembaruan 15: pengurus bisa punya beberapa dapukan; ID Card menampilkan dapukan bertingkat tertinggi (Daerah > Desa > Kelompok).
- Pembaruan 16: Data Pengurus menampilkan semua dapukan; filter & pencarian mencakup semua dapukan.

## Pembaruan 17 — Bisa dipasang di HP (PWA)
- Berkas baru: `manifest.webmanifest`, `sw.js`, folder `icons/`. Semua harus ikut di-push.
- Android (Chrome): menu ⋮ → Instal aplikasi. iPhone (Safari): Bagikan → Tambah ke Layar Utama.
- Menu "Pasang di HP" tersedia di sidebar. Aplikasi tetap terbuka saat sinyal buruk; data tetap lewat Apps Script.

## Pembaruan 18 — Lebih ringan & cepat
- Sinkron hemat: bila data tidak berubah, server hanya mengirim ±100 byte (bukan seluruh data).
- Aplikasi dibuka seketika dari cache HP; pembaruan diunduh diam-diam, muncul tombol "Muat ulang" bila ada versi baru.
- Font, ikon, dan pustaka diunduh sekali lalu disimpan di HP. Chart.js hanya dimuat di Dashboard/Laporan.
- Koneksi ke Google disiapkan lebih awal (preconnect); skrip tidak lagi menahan tampilan (defer).

## Pembaruan 19 — Ikon & latar halaman login
- Pengaturan → "Tampilan Halaman Login" (Master): ganti ikon dan gambar latar layar masuk.
- Tampil juga sebelum login (identitas publik, disimpan di HP agar langsung muncul).
- Pembaruan 20: popup hasil scan (foto, nama, dapukan) yang hilang otomatis.
- Pembaruan 20.1: tombol 'Perbarui aplikasi' di Pengaturan (membersihkan cache aplikasi & memuat versi terbaru).
- Pembaruan 21: absen manual — ketuk Hadir/Izin/Sakit/Alpa langsung menyimpan.

## Pembaruan 22 — Form jadwal & izin wajib alasan
- Form "Tambah Jadwal Pengajian": tanpa Kategori; Hari otomatis dari tanggal; Materi & Pemateri bisa lebih dari satu; Tempat Pengajian; kolom NB.
- Absen manual: status Izin wajib disertai alasan (dicek di aplikasi dan di server).
- Kolom baru di sheet Jadwal: Materi, Catatan, Hari (dibuat otomatis).

## Pembaruan 23 — Materi, pengajar & durasi per baris
Form jadwal: tiap baris berisi Materi, Pengajar, Durasi (menit); tombol "Tambah Materi"; total durasi dibandingkan waktu sesi (merah bila melebihi). Backend: kolom baru `Durasi` di sheet Jadwal.

## Pembaruan 24 — Suara & penanda terlambat
Saat scan/presensi pendamping dilakukan setelah jam mulai sesi (di hari yang sama), aplikasi mengucapkan "<Nama>, terlambat N menit" (suara bahasa Indonesia bawaan HP), dan menampilkan "Terlambat N menit" di popup serta panel hasil. Mengikuti tombol suara di halaman Scan.

## Pembaruan 25 — Terlambat tetap Hadir + catatan
Presensi setelah jam mulai tetap berstatus Hadir, dengan catatan "Terlambat N menit" di kolom Keterangan (pengurus, scan maupun manual Hadir) dan kolom baru `Telat` di sheet Pendamping. Muncul di daftar presensi sesi dan cetak absensi.

## Pembaruan 26 — Scan dengan kamera laptop
Kamera dibuka dengan cadangan bertahap (kamera belakang → kamera apa pun); jalur pustaka cadangan (Chrome desktop/Windows tanpa BarcodeDetector) memilih kamera berdasarkan daftar perangkat. Pesan galat kamera lebih jelas.

## Pembaruan 27 — Pemindai kamera laptop (ZXing)
Browser tanpa BarcodeDetector (Chrome Windows/Linux/Mac) kini memakai video yang sama seperti jalur HP, dengan pembaca barcode ZXing (dimuat malas dari CDN) menggantikan html5-qrcode.

## Pembaruan 28 — Semua hasil scan bersuara
Hadir tepat waktu / terlambat N menit / sudah di scan / kartu tidak dikenal (pengurus & pendamping) diucapkan. Memakai suara Indonesia bila ada; bila tidak, suara bawaan perangkat.

## Pembaruan 29 — ID Card lanskap
Pilihan Potret/Lanskap (86 × 54 mm) di pratinjau kartu & Pengaturan (disimpan per perangkat). Berlaku untuk pratinjau, cetak (9 kartu/lembar A4), unduh JPG, kartu pendamping, dan kartu belakang.

## Pembaruan 30 — Perbaikan hitung terlambat
Jam mulai/tanggal sesi dibaca lebih toleran (mis. "06:00:00" atau tanggal berjam), sehingga keterlambatan tetap terdeteksi.

## Pembaruan 31 — Terlambat dihitung dari jam saja + kartu lanskap rata tengah
Terlambat = jam sekarang − jam mulai sesi (tanggal sesi tidak dipakai). Kartu lanskap: logo + nama organisasi + jenis kartu, serta barcode + kodenya, diletakkan di tengah.

## Pembaruan 32 — Absensi dibuka 1 jam sebelum acara
Hadir (scan, pendamping, presensi manual Hadir) hanya diterima mulai 60 menit sebelum jam mulai sesi; sebelum itu muncul pesan "Absensi belum dibuka" + suara. Izin/Sakit/Alpa manual tetap bisa kapan saja. Dicek juga di server (Kode.gs, konstanta ABSEN_BUKA_MENIT).

## Pembaruan 33 — Logo LDII sebagai logo aplikasi
Ikon aplikasi (192/512/maskable/apple-touch), ikon tab, logo login, menu samping, dan logo bawaan kartu ID memakai logo LDII (icons/logo-256.png). Logo unggahan master di Pengaturan tetap diprioritaskan. Cache SW dinaikkan ke v4.

## Pembaruan 34 — Logo diganti ke versi bersih (tanpa latar)
Ikon & logo bawaan dibuat ulang dari LDII_logo-Photoroom.png.

## Pembaruan 35 — Pengelompokan pengurus (Grup)
- Grup tetap: 4S Daerah, Tim 7 Daerah, 4S Desa, 4S Kelompok (boleh lebih dari satu per pengurus).
- Halaman Pengurus: tab grup + jumlah, chip grup di tabel, kotak centang di form, filter Grup di Laporan, kolom Grup di Excel.
- Backend: kolom `Grup` di sheet Pengurus (dibuat otomatis) → Deploy versi baru.

## Pembaruan 36 — Grup untuk data pendamping
- Pendamping (kartu) bisa dikelompokkan ke grup yang sama, ada filter grup di daftar & chip grup.

## Pembaruan 37 — Tombol 'Pasang aplikasi di HP' di halaman login (tersembunyi bila sudah terpasang).

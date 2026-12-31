# Daily Ritual

![Status](https://img.shields.io/badge/status-dalam_perencanaan-2ea44f)
![Tahun](https://img.shields.io/badge/tahun-2027-2563eb)
![Framework](https://img.shields.io/badge/framework-Laravel_13-ff2d20)
![Database](https://img.shields.io/badge/database-MySQL-4479a1)
![AI](https://img.shields.io/badge/AI-Gemini_API-4285f4)
![Testing](https://img.shields.io/badge/testing-Pest-f6a723)

Rekap harian dan rencana pengembangan empat project web untuk tahun 2027.

Repository ini menjadi tempat mencatat progres secara rutin, menyimpan catatan rencana per kuartal, dan mengirim pengingat lewat GitHub Issues.

## Rencana project 2027

| Periode | Project | Tujuan |
| --- | --- | --- |
| Januari-Maret | Website HMPSSI | Pusat informasi dan aspirasi untuk mahasiswa Sistem Informasi |
| April-Juni | CaptionUMKM | Membuat caption produk UMKM dengan bantuan AI |
| Juli-September | BalasCepat | Membuat draf balasan pertanyaan pelanggan dengan bantuan AI |
| Oktober-Desember | LapakKu AI | Menggabungkan katalog, caption, dan balasan pelanggan |

Project berbasis web direncanakan menggunakan Laravel 13, Blade, Tailwind CSS, MySQL, Filament, dan Pest. Pengembangan dilakukan dengan VS Code, Git, GitHub, Composer, Node.js, dan Laragon pada Windows. Project yang menggunakan AI memakai Gemini API.

## Struktur repository

```text
daily-ritual/
├── .github/
│   └── workflows/
│       └── pengingat.yml
├── catatan/
│   ├── 1 - 3/
│   │   ├── day 1.md
│   │   └── wish or hope/
│   │       └── 2027-01-01.md
│   ├── 4 - 6/
│   │   ├── 1 april.md
│   │   └── wish or hope/
│   │       └── 2027-04-01.md
│   ├── 7 - 9/
│   │   ├── 1 juli.md
│   │   └── wish or hope/
│   │       └── 2027-07-01.md
│   └── 10 - 12/
│       ├── 1 oktober.md
│       └── wish or hope/
│           └── 2027-10-01.md
├── catat.sh
└── README.md
```

- Folder `1 - 3`, `4 - 6`, `7 - 9`, dan `10 - 12` berisi catatan rencana per kuartal.
- Folder `wish or hope` berisi dokumen awal atau harapan untuk project pada kuartal tersebut.
- `catat.sh` membuat catatan progres harian dan mengirimnya ke remote Git.

## Menggunakan pencatat harian

`catat.sh` membutuhkan Bash, Git, dan akses push ke repository GitHub.

Di Windows, jalankan melalui Git Bash:

```bash
chmod +x catat.sh
./catat.sh "Mempelajari struktur project dan menyiapkan rancangan database"
```

Skrip akan:

1. Membaca tanggal sistem dengan format `YYYY-MM-DD`.
2. Membuat file `catatan/YYYY-MM-DD.md` bila belum ada.
3. Menambahkan progress sebagai bullet dalam file tersebut.
4. Menjalankan `git add`, `git commit`, dan `git push`.

Format catatan harian:

```markdown
# 2027-01-01

- Menyelesaikan wireframe beranda
- Menyiapkan rancangan tabel database
```

Jika tidak ada argumen, skrip menampilkan cara pemakaian dan tidak membuat catatan.

## Pengingat harian

GitHub Actions pada `.github/workflows/pengingat.yml` dijadwalkan setiap hari pukul 20.00 WIB (`13:00 UTC`) untuk memeriksa apakah `catatan/YYYY-MM-DD.md` sudah ada.

Apabila catatan belum tersedia, workflow membuat GitHub Issue baru dengan judul:

```text
Belum ada catatan YYYY-MM-DD
```

Pengingat juga dapat dijalankan secara manual dari tab **Actions** melalui opsi **Run workflow**.

## Alur kerja

1. Jalankan `git pull` sebelum memulai.
2. Kerjakan progres sesuai project pada periode berjalan.
3. Catat hasilnya dengan `./catat.sh "deskripsi progres"`.
4. Perbarui checklist pada dokumen kuartalan atau gunakan catatan harian untuk progres detail.
5. Pastikan commit berhasil masuk ke remote repository.

## Catatan AI

Untuk project yang memakai Gemini API:

- Simpan API key di `.env`, jangan menulisnya langsung ke source code.
- Tambahkan `.env` ke `.gitignore`.
- Jangan mengirim data pribadi pelanggan ke API.
- Periksa limit free tier dan biaya pemakaian yang berlaku sebelum deploy.
- Gunakan parameter model dan konfigurasi layanan melalui variabel lingkungan.
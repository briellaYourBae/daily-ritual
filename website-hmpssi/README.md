# Website HMPSSI

Aplikasi pusat informasi dan aspirasi HMPSSI. Proyek ini menggunakan Laravel 13, Blade, Tailwind CSS, Filament, dan MySQL.

## Prasyarat

- PHP 8.3 atau lebih baru dengan ekstensi `zip` dan `pdo_mysql`
- Composer
- Node.js dan npm
- MySQL

## Setup lokal

1. Buat database MySQL bernama `db_hmpssi` (misalnya lewat phpMyAdmin).
2. Salin `.env.example` menjadi `.env`, lalu sesuaikan `DB_USERNAME` dan `DB_PASSWORD` jika konfigurasi MySQL lokal berbeda.
3. Dari folder proyek, jalankan:

   ```powershell
   composer install
   php artisan key:generate
   php artisan migrate
   npm install
   npm run build
   php artisan make:filament-user
   php artisan serve
   ```

Panel admin tersedia di `/admin`. Perintah `make:filament-user` membuat akun admin secara interaktif; jangan menyimpan kredensial admin di repository.

Jalankan tes dengan:

```powershell
php artisan test
```

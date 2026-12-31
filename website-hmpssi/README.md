# Website HMPSSI

Website HMPSSI menggunakan Vite, TypeScript, dan Tailwind CSS sebagai SPA. `index.html` menjadi satu-satunya dokumen HTML; halaman, fitur, dan stylesheet dipisahkan di dalam `src/`. Tailwind diaktifkan melalui plugin Vite dan warna tema tersedia sebagai utility class.

```text
src/
  main.ts       # Entry aplikasi dan routing hash
  components/  # Komponen layout bersama dan dialog
  features/    # Interaksi khusus tiap fitur/halaman
  pages/       # Renderer konten untuk setiap halaman
  styles/      # Stylesheet global dan per halaman
  types/       # Tipe data bersama
```

Website belum memakai backend atau database; konten saat ini berupa placeholder.

## Menjalankan lokal

Butuh Node.js 20.19+ atau 22.12+.

```powershell
npm install
npm run dev
```

Alamat lokal akan ditampilkan Vite di terminal. Pengecekan TypeScript dan build produksi:

```powershell
npm run typecheck
npm run build
```

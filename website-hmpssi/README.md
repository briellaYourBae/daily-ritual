# Website HMPSSI

Website HMPSSI menggunakan Vite, React, dan TypeScript sebagai SPA. `index.html` menjadi satu-satunya dokumen HTML; halaman, fitur, dan stylesheet dipisahkan di dalam `src/`.

```text
src/
  main.tsx      # Entry aplikasi React dan routing hash
  components/  # Komponen layout bersama dan dialog
  features/    # Interaksi khusus tiap fitur/halaman
  pages/       # Renderer konten untuk setiap halaman
  styles/      # Stylesheet global dan per halaman
```

Website belum memakai backend atau database; konten saat ini berupa placeholder.

## Website live

Lihat hasil website di [hmpssiuap.vercel.app](https://hmpssiuap.vercel.app/).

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

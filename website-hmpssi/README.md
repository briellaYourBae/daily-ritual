# Website HMPSSI

Website multipage HMPSSI menggunakan Vite dan TypeScript. HTML menjadi entry tiap halaman; logika TypeScript dan stylesheet dipisahkan di dalam `src/`.

```text
src/
  components/  # Komponen layout bersama dan dialog
  features/    # Interaksi khusus tiap fitur/halaman
  pages/       # Entry TypeScript untuk setiap halaman HTML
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

import '../styles/work-plan.css';

export function renderWorkPlan(): string {
    return `
        <main class="wrap">
            <h1 class="title">Rencana Kerja Tahunan</h1>
            <p class="muted">Saring program berdasarkan divisi dan status.</p>
            <div class="filter">
                <label>Divisi
                    <select id="fd"><option value="">Semua divisi</option><option>PSDM</option><option>Kominfo</option><option>Akademik</option><option>Humas</option></select>
                </label>
                <label>Status
                    <select id="fs"><option value="">Semua status</option><option>Belum Terlaksana</option><option>Sedang Berjalan</option><option>Selesai</option></select>
                </label>
            </div>
            <p id="kosong" hidden>Tidak ada program yang cocok. Ubah pilihan filter.</p>
            <div class="grid">
                <article class="card proker" data-divisi="PSDM" data-status="Belum Terlaksana"><span class="badge s0">Belum Terlaksana</span><h3>Latihan Kepemimpinan</h3><p>Divisi: PSDM<br>Tujuan: Membentuk kader<br>Waktu: Februari 2027<br>Target: 30 peserta</p></article>
                <article class="card proker" data-divisi="Kominfo" data-status="Sedang Berjalan"><span class="badge s1">Sedang Berjalan</span><h3>Kanal Media Himpunan</h3><p>Divisi: Kominfo<br>Tujuan: Menyebarkan informasi<br>Waktu: Sepanjang periode<br>Target: 4 konten per bulan</p></article>
                <article class="card proker" data-divisi="Akademik" data-status="Selesai"><span class="badge s2">Selesai</span><h3>Kelas Web Dasar</h3><p>Divisi: Akademik<br>Tujuan: Meningkatkan kemampuan teknis<br>Waktu: November 2026<br>Target: 40 peserta</p></article>
                <article class="card proker" data-divisi="Humas" data-status="Belum Terlaksana"><span class="badge s0">Belum Terlaksana</span><h3>Temu Alumni</h3><p>Divisi: Humas<br>Tujuan: Memperluas jejaring<br>Waktu: Maret 2027<br>Target: 50 hadirin</p></article>
            </div>
        </main>
    `;
}

import '../styles/achievements.css';

export function renderAchievements(): string {
    return `
        <main class="wrap">
            <h1 class="title">Capaian Hasil Kerja</h1>
            <p class="muted">Dokumentasi kegiatan yang sudah terlaksana.</p>
            <div class="grid">
                <article class="card"><div class="photo">Dokumentasi</div><h3>Kelas Web Dasar</h3><small>28 Nov 2026</small><p>40 peserta membuat halaman pertama.</p><button class="btn" data-modal>Lihat Detail Laporan</button><template><h2>Kelas Web Dasar</h2><p>28 Nov 2026</p><p>40 peserta membuat halaman pertama. Dua sesi terlaksana. Evaluasi: tambah waktu praktik.</p></template></article>
                <article class="card"><div class="photo">Dokumentasi</div><h3>Bakti Sosial</h3><small>18 Okt 2026</small><p>75 paket tersalurkan.</p><button class="btn" data-modal>Lihat Detail Laporan</button><template><h2>Bakti Sosial</h2><p>18 Okt 2026</p><p>75 paket tersalurkan. Melibatkan 25 panitia. Evaluasi: data penerima disiapkan lebih awal.</p></template></article>
                <article class="card"><div class="photo">Dokumentasi</div><h3>Pengenalan Himpunan</h3><small>5 Sep 2026</small><p>90 mahasiswa baru hadir.</p><button class="btn" data-modal>Lihat Detail Laporan</button><template><h2>Pengenalan Himpunan</h2><p>5 Sep 2026</p><p>90 mahasiswa baru hadir. Acara selesai tepat waktu. Evaluasi: perbanyak sesi tanya jawab.</p></template></article>
            </div>
        </main>
    `;
}

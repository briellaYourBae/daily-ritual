import '../styles/bulletin.css';

export function renderBulletin(): string {
    return `
        <main class="wrap">
            <h1 class="title">Buletin</h1>
            <p class="muted">Berita, artikel, dan pengumuman himpunan.</p>
            <div class="grid">
                <article class="card"><div class="photo"></div><p><span class="badge">Pengumuman</span> <span class="badge alt">PSDM</span></p><small>10 Des 2026 oleh Tim Redaksi</small><h3>Pendaftaran anggota baru dibuka</h3><p>Mahasiswa angkatan baru dapat mendaftar.</p><button class="btn" data-modal>Baca Selengkapnya</button><template><h2>Pendaftaran anggota baru dibuka</h2><p>Mahasiswa angkatan baru dapat mendaftar. Siapkan KTM dan formulir pendaftaran, lalu serahkan ke sekretariat.</p></template></article>
                <article class="card"><div class="photo"></div><p><span class="badge">Kegiatan</span> <span class="badge alt">Akademik</span></p><small>28 Nov 2026 oleh Tim Redaksi</small><h3>Kelas web dasar bersama 40 peserta</h3><p>Peserta belajar HTML dan CSS dari nol.</p><button class="btn" data-modal>Baca Selengkapnya</button><template><h2>Kelas web dasar bersama 40 peserta</h2><p>Peserta belajar HTML dan CSS dari nol. Kegiatan berlangsung dua hari dan ditutup dengan presentasi halaman buatan peserta.</p></template></article>
                <article class="card"><div class="photo"></div><p><span class="badge">Artikel</span> <span class="badge alt">Kominfo</span></p><small>15 Nov 2026 oleh Tim Redaksi</small><h3>Merawat portofolio sejak semester awal</h3><p>Mulailah dari proyek kecil yang selesai.</p><button class="btn" data-modal>Baca Selengkapnya</button><template><h2>Merawat portofolio sejak semester awal</h2><p>Mulailah dari proyek kecil yang selesai. Catat peran Anda, masalah yang dipecahkan, dan hasilnya pada setiap proyek.</p></template></article>
            </div>
        </main>
    `;
}

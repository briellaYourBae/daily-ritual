import '../styles/home.css';

export function renderHome(): string {
    return `
        <main class="wrap">
            <section class="hero">
                <div>
                    <span class="badge">Periode 2026/2027</span>
                    <h1>Tumbuh bersama,<br>berkarya lewat<br>sistem informasi.</h1>
                    <p>Rumah bagi mahasiswa Sistem Informasi untuk belajar, berorganisasi, dan memberi dampak.</p>
                    <a class="btn" href="#tentang">Kenali Organisasi</a>
                    <a class="btn ghost" href="#/work-plan">Lihat Program Kerja</a>
                </div>
                <aside class="card dash">
                    <h2>Dashboard Ringkas</h2>
                    <div class="nums"><div><b>48</b>Anggota</div><div><b>4</b>Divisi</div><div><b>4</b>Proker</div></div>
                    <p><span class="badge">Teknologi</span> <span class="badge alt">Kaderisasi</span> <span class="badge">Pengabdian</span></p>
                    <div class="photo">Foto bersama</div>
                </aside>
            </section>
            <p class="muted"><strong>Catatan:</strong> Konten dan angka di halaman ini masih contoh. Ganti dengan data resmi HMPSSI sebelum dipublikasikan.</p>
            <section id="tentang">
                <h2 class="title">Tentang Organisasi</h2>
                <h3>HMPS Sistem Informasi</h3>
                <p>Jl. Contoh Kampus No. 1, Kota Anda<br><em>Kolaboratif, adaptif, berdampak.</em></p>
                <div class="grid">
                    <div class="card"><h3>Visi</h3><p>Menjadi himpunan yang aktif, inklusif, dan unggul dalam teknologi informasi.</p></div>
                    <div class="card"><h3>Misi</h3><ul><li>Mengembangkan kompetensi anggota.</li><li>Memperkuat solidaritas.</li><li>Berkontribusi bagi masyarakat.</li></ul></div>
                </div>
            </section>
            <section>
                <h2 class="title">Ringkasan Informasi</h2>
                <div class="grid">
                    <div class="card stat"><b>4</b>Divisi</div>
                    <div class="card stat"><b>4</b>Program kerja</div>
                    <div class="card stat"><b>3</b>Kegiatan terlaksana</div>
                    <div class="card stat"><b>3</b>Buletin terbit</div>
                </div>
            </section>
            <section>
                <h2 class="title">Divisi Aktif</h2>
                <div class="grid">
                    <article class="card"><h3>PSDM</h3><p>Mengelola kaderisasi dan pengembangan anggota.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                    <article class="card"><h3>Kominfo</h3><p>Mengurus publikasi, media sosial, dan dokumentasi.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                    <article class="card"><h3>Akademik</h3><p>Menyelenggarakan kelas belajar dan pelatihan.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                    <article class="card"><h3>Humas</h3><p>Menjalin relasi dengan alumni, kampus, dan mitra.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                </div>
            </section>
            <section>
                <h2 class="title">Buletin Terbaru</h2>
                <div class="grid">
                    <article class="card"><div class="photo"></div><p><span class="badge">Pengumuman</span> <span class="badge alt">PSDM</span></p><small>10 Des 2026</small><h3>Pendaftaran anggota baru dibuka</h3><p>Mahasiswa angkatan baru dapat mendaftar.</p><a class="btn" href="#/bulletin">Baca Selengkapnya</a></article>
                    <article class="card"><div class="photo"></div><p><span class="badge">Kegiatan</span> <span class="badge alt">Akademik</span></p><small>28 Nov 2026</small><h3>Kelas web dasar bersama 40 peserta</h3><p>Peserta belajar HTML dan CSS dari nol.</p><a class="btn" href="#/bulletin">Baca Selengkapnya</a></article>
                    <article class="card"><div class="photo"></div><p><span class="badge">Artikel</span> <span class="badge alt">Kominfo</span></p><small>15 Nov 2026</small><h3>Merawat portofolio sejak semester awal</h3><p>Mulailah dari proyek kecil yang selesai.</p><a class="btn" href="#/bulletin">Baca Selengkapnya</a></article>
                </div>
            </section>
        </main>
    `;
}

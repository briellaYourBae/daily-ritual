<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Pusat informasi dan aspirasi Himpunan Mahasiswa Sistem Informasi.">
    <title>Beranda — HMPSSI</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <div class="site-shell" id="top">
        <header class="site-header">
            <a class="brand" href="#top" aria-label="HMPSSI, kembali ke beranda">
                <span class="brand-mark" aria-hidden="true">SI</span>
                <span class="brand-copy">
                    <strong>HMPSSI</strong>
                    <small>Himpunan Mahasiswa Sistem Informasi</small>
                </span>
            </a>

            <nav class="desktop-nav" aria-label="Navigasi utama">
                <a href="#top">Beranda</a>
                <a href="#tentang">Tentang</a>
                <a href="#struktur">Struktur</a>
                <a href="#program">Program kerja</a>
                <a href="#berita">Berita</a>
                <a class="nav-cta" href="#aspirasi">Aspirasi <span aria-hidden="true">→</span></a>
            </nav>

            <details class="mobile-nav">
                <summary aria-label="Buka navigasi">Menu <span class="menu-icon" aria-hidden="true"></span></summary>
                <nav aria-label="Navigasi mobile">
                    <a href="#top">Beranda</a>
                    <a href="#tentang">Tentang</a>
                    <a href="#struktur">Struktur</a>
                    <a href="#program">Program kerja</a>
                    <a href="#berita">Berita</a>
                    <a href="#aspirasi">Aspirasi</a>
                </nav>
            </details>
        </header>

        <main>
            <section class="hero section-wrap" aria-labelledby="hero-title">
                <div class="hero-copy">
                    <p class="eyebrow"><span class="eyebrow-dot"></span> HIMPUNAN MAHASISWA SISTEM INFORMASI</p>
                    <h1 id="hero-title">Ruang untuk<br><span>bertumbuh bersama.</span></h1>
                    <p class="hero-intro">
                        Pusat informasi HMPSSI dan ruang bagi mahasiswa Sistem Informasi untuk terhubung,
                        berkolaborasi, serta menyampaikan aspirasi.
                    </p>
                    <div class="hero-actions">
                        <a class="button button-primary" href="#tentang">Kenali HMPSSI <span aria-hidden="true">→</span></a>
                        <a class="button button-quiet" href="#aspirasi">Sampaikan aspirasi</a>
                    </div>
                    <div class="hero-note">
                        <span class="note-line" aria-hidden="true"></span>
                        <span>Informasi, kegiatan, dan suara mahasiswa dalam satu ruang.</span>
                    </div>
                </div>

                <div class="hero-art" aria-label="Ilustrasi abstrak kolaborasi dan pertumbuhan" role="img">
                    <div class="art-orbit orbit-one"></div>
                    <div class="art-orbit orbit-two"></div>
                    <div class="art-orbit orbit-three"></div>
                    <div class="art-core"><span>SI</span></div>
                    <div class="art-label label-info"><span class="label-icon">01</span> INFORMASI</div>
                    <div class="art-label label-connect"><span class="label-icon">02</span> KOLABORASI</div>
                    <div class="art-label label-voice"><span class="label-icon">03</span> ASPIRASI</div>
                    <span class="art-spark spark-one" aria-hidden="true">+</span>
                    <span class="art-spark spark-two" aria-hidden="true">+</span>
                </div>
                <a class="scroll-cue" href="#tentang"><span aria-hidden="true">↓</span> JELAJAHI</a>
            </section>

            <section class="intro-section section-wrap" id="tentang" aria-labelledby="about-title">
                <div class="section-heading">
                    <p class="eyebrow">01 / TENTANG HMPSSI</p>
                    <h2 id="about-title">Satu ruang bersama<br>mahasiswa Sistem Informasi.</h2>
                </div>
                <div class="intro-content">
                    <p class="intro-lead">
                        HMPSSI menjadi pusat informasi resmi dan tempat menyampaikan aspirasi mahasiswa.
                    </p>
                    <p class="body-copy">
                        Website ini merangkum profil organisasi, kepengurusan, program kerja, berita, dan kanal
                        aspirasi supaya informasi lebih mudah ditemukan dan ditindaklanjuti.
                    </p>
                    <a class="text-link" href="#struktur">Lihat kerangka organisasi <span aria-hidden="true">→</span></a>
                </div>
            </section>

            <section class="structure-section section-wrap" id="struktur" aria-labelledby="structure-title">
                <div class="section-heading section-heading-row">
                    <div>
                        <p class="eyebrow">02 / ORGANISASI</p>
                        <h2 id="structure-title">Struktur kepengurusan.</h2>
                    </div>
                    <p class="section-aside">Kenali pengurus dan bagian organisasi HMPSSI.</p>
                </div>
                <div class="empty-panel structure-panel">
                    <div class="empty-symbol" aria-hidden="true">
                        <span></span><span></span><span></span>
                    </div>
                    <div>
                        <p class="panel-kicker">DATA KEPENGURUSAN</p>
                        <h3>Struktur pengurus akan ditampilkan di sini.</h3>
                        <p>Data kepengurusan yang sudah ada akan dimasukkan setelah nama, jabatan, dan divisi dikonfirmasi.</p>
                    </div>
                    <span class="panel-index" aria-hidden="true">02</span>
                </div>
            </section>

            <section class="content-section section-wrap" id="program" aria-labelledby="program-title">
                <div class="section-heading section-heading-row">
                    <div>
                        <p class="eyebrow">03 / KEGIATAN</p>
                        <h2 id="program-title">Program kerja.</h2>
                    </div>
                    <p class="section-aside">Rencana dan kegiatan HMPSSI, tersusun dalam satu tempat.</p>
                </div>
                <div class="empty-grid">
                    <article class="content-placeholder">
                        <span class="placeholder-number">01</span>
                        <span class="placeholder-mark" aria-hidden="true">→</span>
                        <h3>Daftar program kerja</h3>
                        <p>Program, divisi, jadwal, dan status kegiatan akan muncul di sini.</p>
                    </article>
                    <article class="content-placeholder">
                        <span class="placeholder-number">02</span>
                        <span class="placeholder-mark" aria-hidden="true">→</span>
                        <h3>Berita dan kabar</h3>
                        <p>Informasi terbaru HMPSSI akan ditampilkan setelah konten tersedia.</p>
                    </article>
                    <article class="content-placeholder">
                        <span class="placeholder-number">03</span>
                        <span class="placeholder-mark" aria-hidden="true">→</span>
                        <h3>Galeri kegiatan</h3>
                        <p>Dokumentasi kegiatan akan dikelompokkan berdasarkan album.</p>
                    </article>
                </div>
            </section>

            <section class="news-section section-wrap" id="berita" aria-labelledby="news-title">
                <div class="news-heading">
                    <div>
                        <p class="eyebrow">04 / WARTA HMPSSI</p>
                        <h2 id="news-title">Berita terbaru.</h2>
                    </div>
                    <span class="coming-soon">KONTEN AKAN HADIR</span>
                </div>
                <div class="news-empty">
                    <span class="news-empty-icon" aria-hidden="true">+</span>
                    <p>Belum ada berita untuk ditampilkan.</p>
                    <span>Publikasi terbaru akan muncul di bagian ini.</span>
                </div>
            </section>

            <section class="aspiration-section section-wrap" id="aspirasi" aria-labelledby="aspiration-title">
                <div class="aspiration-card">
                    <div class="aspiration-decoration" aria-hidden="true">SUARA<br><span>MAHASISWA</span></div>
                    <div class="aspiration-copy">
                        <p class="eyebrow">05 / RUANG ASPIRASI</p>
                        <h2 id="aspiration-title">Ada yang ingin<br>kamu sampaikan?</h2>
                        <p>Kanal aspirasi HMPSSI sedang disiapkan. Nantinya, mahasiswa dapat menyampaikan masukan dengan pilihan anonim.</p>
                        <span class="button button-light button-disabled" aria-disabled="true">Form aspirasi segera hadir</span>
                    </div>
                    <span class="aspiration-star" aria-hidden="true">+</span>
                </div>
            </section>
        </main>

        <footer class="site-footer section-wrap" id="kontak">
            <a class="brand footer-brand" href="#top">
                <span class="brand-mark" aria-hidden="true">SI</span>
                <span class="brand-copy">
                    <strong>HMPSSI</strong>
                    <small>Himpunan Mahasiswa Sistem Informasi</small>
                </span>
            </a>
            <p>Pusat informasi dan aspirasi mahasiswa Sistem Informasi.</p>
            <a class="back-top" href="#top">Kembali ke atas <span aria-hidden="true">↑</span></a>
            <div class="footer-bottom">
                <span>© {{ date('Y') }} HMPSSI</span>
                <span>Ruang bersama untuk bertumbuh.</span>
            </div>
        </footer>
    </div>
</body>
</html>

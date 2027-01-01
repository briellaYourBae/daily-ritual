import { useEffect, useRef, useState } from 'react';
import '../styles/home.css';

const latestBulletins = [
    { category: 'Pengumuman', division: 'PSDM', date: '10 Des 2026', title: 'Pendaftaran anggota baru dibuka', summary: 'Mahasiswa angkatan baru dapat mendaftar.' },
    { category: 'Kegiatan', division: 'Akademik', date: '28 Nov 2026', title: 'Kelas web dasar bersama 40 peserta', summary: 'Peserta belajar HTML dan CSS dari nol.' },
    { category: 'Artikel', division: 'Kominfo', date: '15 Nov 2026', title: 'Merawat portofolio sejak semester awal', summary: 'Mulailah dari proyek kecil yang selesai.' },
    { category: 'Kegiatan', division: 'Humas', date: '8 Nov 2026', title: 'Diskusi santai bersama alumni', summary: 'Alumni berbagi pengalaman kuliah dan karier.' },
    { category: 'Pengumuman', division: 'Akademik', date: '2 Nov 2026', title: 'Jadwal kelas belajar bulan November', summary: 'Simak jadwal belajar dan topik minggu ini.' },
    { category: 'Artikel', division: 'PSDM', date: '25 Okt 2026', title: 'Tips mengatur waktu kuliah dan organisasi', summary: 'Bangun rutinitas yang seimbang dan realistis.' },
    { category: 'Kegiatan', division: 'Kominfo', date: '18 Okt 2026', title: 'Lokakarya desain konten digital', summary: 'Belajar dasar visual untuk publikasi digital.' },
    { category: 'Pengumuman', division: 'Humas', date: '12 Okt 2026', title: 'Kolaborasi kegiatan bersama komunitas kampus', summary: 'Himpunan membuka ruang kolaborasi antarkomunitas.' },
    { category: 'Kegiatan', division: 'PSDM', date: '5 Okt 2026', title: 'Malam keakraban anggota baru', summary: 'Berkenalan dan membangun kebersamaan antaranggota.' },
    { category: 'Artikel', division: 'Akademik', date: '28 Sep 2026', title: 'Mulai belajar pemrograman dari proyek kecil', summary: 'Pilih ide sederhana dan kembangkan secara bertahap.' },
];

function CountUp({ value }: { value: number }) {
    const [count, setCount] = useState(0);
    const numberRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const element = numberRef.current;
        if (!element) return;

        const startCounting = () => {
            const startedAt = performance.now();
            const duration = 1200;
            let frame = 0;

            const updateCount = (now: number) => {
                const progress = Math.min((now - startedAt) / duration, 1);
                setCount(Math.floor(value * progress));
                if (progress < 1) frame = requestAnimationFrame(updateCount);
            };

            frame = requestAnimationFrame(updateCount);
            return () => cancelAnimationFrame(frame);
        };

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setCount(value);
            return;
        }

        if (!('IntersectionObserver' in window)) {
            return startCounting();
        }

        let stopCounting: (() => void) | undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                stopCounting = startCounting();
                observer.disconnect();
            }
        }, { threshold: 0.25 });
        observer.observe(element);

        return () => {
            observer.disconnect();
            stopCounting?.();
        };
    }, [value]);

    return <span ref={numberRef} aria-label={String(value)}>{count}</span>;
}

export function HomePage() {
    const bulletinSectionRef = useRef<HTMLElement>(null);
    const bulletinPinRef = useRef<HTMLDivElement>(null);
    const bulletinTrackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = bulletinSectionRef.current;
        const pin = bulletinPinRef.current;
        const track = bulletinTrackRef.current;
        if (!section || !pin || !track) return;

        let travel = 0;
        let sectionTop = 0;
        let frame = 0;

        const updatePosition = () => {
            frame = 0;
            const progress = travel > 0
                ? Math.min(1, Math.max(0, (window.scrollY - sectionTop) / travel))
                : 0;
            track.style.transform = `translate3d(${-travel * progress}px, 0, 0)`;
        };

        const queuePositionUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updatePosition);
        };

        const measure = () => {
            travel = Math.max(0, track.scrollWidth - pin.clientWidth);
            section.style.height = `${pin.clientHeight + travel}px`;
            sectionTop = section.getBoundingClientRect().top + window.scrollY;
            updatePosition();
        };

        window.addEventListener('scroll', queuePositionUpdate, { passive: true });
        window.addEventListener('resize', measure);
        const resizeObserver = new ResizeObserver(measure);
        resizeObserver.observe(pin);
        resizeObserver.observe(track);
        measure();

        return () => {
            window.removeEventListener('scroll', queuePositionUpdate);
            window.removeEventListener('resize', measure);
            resizeObserver.disconnect();
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <main className="wrap">
            <aside className="development-notice" aria-label="Informasi pengembangan">
                <strong>Dalam proses pengembangan</strong>
                <span>Konten saat ini masih berupa data dummy dan dapat berubah.</span>
            </aside>
            <section className="hero">
                <div className="hero-copy">
                    <span className="hero-kicker"><span /> HMPS Sistem Informasi <span className="hero-period">Periode 2026/2027</span></span>
                    <h1>Tumbuh bersama,<br /><span>berkarya lewat</span><br />sistem informasi.</h1>
                    <p className="hero-description">Ruang bagi mahasiswa Sistem Informasi untuk belajar, berkolaborasi, dan memberi dampak nyata.</p>
                    <div className="hero-actions">
                        <a className="btn hero-primary" href="#tentang">Kenali Organisasi <span aria-hidden="true">→</span></a>
                        <a className="btn ghost" href="#/work-plan">Jelajahi Program</a>
                    </div>
                    <div className="hero-proof">
                        <span className="hero-proof-mark" aria-hidden="true">SI</span>
                        <span><strong>Belajar bersama.</strong><br />Berkarya untuk sekitar.</span>
                    </div>
                </div>
                <aside className="card dash">
                    <div className="dash-heading">
                        <div><span className="dash-overline">KOMUNITAS KITA</span><h2>Ruang untuk bertumbuh</h2></div>
                        <span className="dash-status"><i />Aktif</span>
                    </div>
                    <div className="hero-art" aria-hidden="true">
                        <span className="hero-orbit hero-orbit-one" />
                        <span className="hero-orbit hero-orbit-two" />
                        <span className="hero-spark hero-spark-one" />
                        <span className="hero-spark hero-spark-two" />
                        <span className="hero-monogram">SI</span>
                        <span className="hero-art-label hero-art-label-one">Belajar</span>
                        <span className="hero-art-label hero-art-label-two">Berkarya</span>
                    </div>
                    <div className="nums"><div><b><CountUp value={48} /></b>Anggota</div><div><b><CountUp value={4} /></b>Divisi</div><div><b><CountUp value={4} /></b>Proker</div></div>
                    <div className="dash-focus"><span>Fokus kami</span><span>Teknologi</span><span>Kaderisasi</span><span>Pengabdian</span></div>
                </aside>
            </section>
            <section id="tentang">
                <h2 className="title">Tentang Organisasi</h2>
                <h3>HMPS Sistem Informasi</h3>
                <p>Jl. Contoh Kampus No. 1, Kota Anda<br /><em>Kolaboratif, adaptif, berdampak.</em></p>
                <div className="grid">
                    <div className="card"><h3>Visi</h3><p>Menjadi himpunan yang aktif, inklusif, dan unggul dalam teknologi informasi.</p></div>
                    <div className="card"><h3>Misi</h3><ul><li>Mengembangkan kompetensi anggota.</li><li>Memperkuat solidaritas.</li><li>Berkontribusi bagi masyarakat.</li></ul></div>
                </div>
            </section>
            <section>
                <h2 className="title">Ringkasan Informasi</h2>
                <div className="grid">
                    <div className="card stat"><b><CountUp value={4} /></b>Divisi</div>
                    <div className="card stat"><b><CountUp value={4} /></b>Program kerja</div>
                    <div className="card stat"><b><CountUp value={3} /></b>Kegiatan terlaksana</div>
                    <div className="card stat"><b><CountUp value={3} /></b>Buletin terbit</div>
                </div>
            </section>
            <section>
                <h2 className="title">Divisi Aktif</h2>
                <div className="grid">
                    <article className="card"><h3>PSDM</h3><p>Mengelola kaderisasi dan pengembangan anggota.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                    <article className="card"><h3>Kominfo</h3><p>Mengurus publikasi, media sosial, dan dokumentasi.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                    <article className="card"><h3>Akademik</h3><p>Menyelenggarakan kelas belajar dan pelatihan.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                    <article className="card"><h3>Humas</h3><p>Menjalin relasi dengan alumni, kampus, dan mitra.</p><a href="#/organization-structure">Lihat pengurus</a> | <a href="#/work-plan">Lihat program</a></article>
                </div>
            </section>
            <section className="bulletin-section" ref={bulletinSectionRef} aria-labelledby="latest-bulletins-heading">
                <div className="bulletin-pin" ref={bulletinPinRef}>
                    <div className="bulletin-heading">
                        <h2 className="title" id="latest-bulletins-heading">Buletin Terbaru</h2>
                        <span className="bulletin-scroll-hint">Scroll halaman untuk melihat buletin lainnya</span>
                    </div>
                    <div id="latest-bulletins" ref={bulletinTrackRef} className="bulletin-track" aria-label="Buletin terbaru">
                        {latestBulletins.map((bulletin) => (
                            <article className="card bulletin-card" key={bulletin.title}>
                                <div className="photo" />
                                <p><span className="badge">{bulletin.category}</span> <span className="badge alt">{bulletin.division}</span></p>
                                <small>{bulletin.date}</small>
                                <h3>{bulletin.title}</h3>
                                <p>{bulletin.summary}</p>
                                <a className="btn" href="#/bulletin">Baca Selengkapnya</a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

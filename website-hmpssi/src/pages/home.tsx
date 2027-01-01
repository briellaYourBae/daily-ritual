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
    const bulletinCarouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const carousel = bulletinCarouselRef.current;
        if (!carousel) return;

        let startX = 0;
        let startY = 0;
        let lastX = 0;
        let gestureAxis: 'horizontal' | 'vertical' | null = null;

        const handleTouchStart = (event: TouchEvent) => {
            const touch = event.touches[0];
            startX = lastX = touch.clientX;
            startY = touch.clientY;
            gestureAxis = null;
        };

        const handleTouchMove = (event: TouchEvent) => {
            const touch = event.touches[0];
            if (!gestureAxis) {
                const deltaX = touch.clientX - startX;
                const deltaY = touch.clientY - startY;
                if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 8) return;
                gestureAxis = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical';
            }

            if (gestureAxis === 'horizontal') {
                carousel.scrollLeft -= touch.clientX - lastX;
                lastX = touch.clientX;
                event.preventDefault();
            }
        };

        const resetGesture = () => {
            gestureAxis = null;
        };

        carousel.addEventListener('touchstart', handleTouchStart, { passive: true });
        carousel.addEventListener('touchmove', handleTouchMove, { passive: false });
        carousel.addEventListener('touchend', resetGesture);
        carousel.addEventListener('touchcancel', resetGesture);

        return () => {
            carousel.removeEventListener('touchstart', handleTouchStart);
            carousel.removeEventListener('touchmove', handleTouchMove);
            carousel.removeEventListener('touchend', resetGesture);
            carousel.removeEventListener('touchcancel', resetGesture);
        };
    }, []);

    return (
        <main className="wrap">
            <section className="hero">
                <div>
                    <span className="badge">Periode 2026/2027</span>
                    <h1>Tumbuh bersama,<br />berkarya lewat<br />sistem informasi.</h1>
                    <p>Rumah bagi mahasiswa Sistem Informasi untuk belajar, berorganisasi, dan memberi dampak.</p>
                    <a className="btn" href="#tentang">Kenali Organisasi</a>
                    <a className="btn ghost" href="#/work-plan">Lihat Program Kerja</a>
                </div>
                <aside className="card dash">
                    <h2>Dashboard Ringkas</h2>
                    <div className="nums"><div><b><CountUp value={48} /></b>Anggota</div><div><b><CountUp value={4} /></b>Divisi</div><div><b><CountUp value={4} /></b>Proker</div></div>
                    <p><span className="badge">Teknologi</span> <span className="badge alt">Kaderisasi</span> <span className="badge">Pengabdian</span></p>
                    <div className="photo">Foto bersama</div>
                </aside>
            </section>
            <p className="muted"><strong>Catatan:</strong> Konten dan angka di halaman ini masih contoh. Ganti dengan data resmi HMPSSI sebelum dipublikasikan.</p>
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
            <section>
                <h2 className="title">Buletin Terbaru</h2>
                <div ref={bulletinCarouselRef} className="bulletin-carousel" aria-label="Buletin terbaru" tabIndex={0}>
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
            </section>
        </main>
    );
}

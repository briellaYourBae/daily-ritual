import { useEffect, useRef, useState } from 'react';
import '../styles/home.css';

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
                    <article className="card bulletin-card"><div className="photo" /><p><span className="badge">Pengumuman</span> <span className="badge alt">PSDM</span></p><small>10 Des 2026</small><h3>Pendaftaran anggota baru dibuka</h3><p>Mahasiswa angkatan baru dapat mendaftar.</p><a className="btn" href="#/bulletin">Baca Selengkapnya</a></article>
                    <article className="card bulletin-card"><div className="photo" /><p><span className="badge">Kegiatan</span> <span className="badge alt">Akademik</span></p><small>28 Nov 2026</small><h3>Kelas web dasar bersama 40 peserta</h3><p>Peserta belajar HTML dan CSS dari nol.</p><a className="btn" href="#/bulletin">Baca Selengkapnya</a></article>
                    <article className="card bulletin-card"><div className="photo" /><p><span className="badge">Artikel</span> <span className="badge alt">Kominfo</span></p><small>15 Nov 2026</small><h3>Merawat portofolio sejak semester awal</h3><p>Mulailah dari proyek kecil yang selesai.</p><a className="btn" href="#/bulletin">Baca Selengkapnya</a></article>
                </div>
            </section>
        </main>
    );
}

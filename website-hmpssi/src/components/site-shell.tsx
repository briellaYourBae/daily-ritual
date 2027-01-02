import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate } from 'motion/mini';

export type PageId =
    | 'home'
    | 'organization-structure'
    | 'work-plan'
    | 'achievements'
    | 'bulletin'
    | 'feedback';

interface SiteShellProps {
    currentPage: PageId | null;
    children: ReactNode;
}

const organization = {
    name: 'HMPS Sistem Informasi',
    address: 'Jl. Contoh Kampus No. 1, Kota Anda',
    email: 'hmps.si@contoh.ac.id',
    instagram: '@hmps_si',
    about: 'Himpunan mahasiswa sebagai wadah belajar, berkarya, dan mengabdi.',
};

const navigationItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Beranda' },
    { id: 'organization-structure', label: 'Struktur Organisasi' },
    { id: 'work-plan', label: 'Rencana Kerja Tahunan' },
    { id: 'achievements', label: 'Capaian Hasil Kerja' },
    { id: 'bulletin', label: 'Buletin' },
    { id: 'feedback', label: 'Masukan dan Saran' },
];

const mobileNavigationItems: { id: PageId; label: string; icon: string }[] = [
    { id: 'home', label: 'Beranda', icon: '⌂' },
    { id: 'organization-structure', label: 'Struktur', icon: '◫' },
    { id: 'work-plan', label: 'Rencana', icon: '▤' },
    { id: 'achievements', label: 'Capaian', icon: '◇' },
    { id: 'bulletin', label: 'Buletin', icon: '▣' },
    { id: 'feedback', label: 'Masukan', icon: '✉' },
];

export function SiteShell({ currentPage, children }: SiteShellProps) {
    const [isNavbarCollapsed, setIsNavbarCollapsed] = useState(false);
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const updateNavbar = () => {
            setIsNavbarCollapsed(window.innerWidth > 980 && window.scrollY > 80);
        };

        updateNavbar();
        window.addEventListener('scroll', updateNavbar, { passive: true });
        window.addEventListener('resize', updateNavbar);

        return () => {
            window.removeEventListener('scroll', updateNavbar);
            window.removeEventListener('resize', updateNavbar);
        };
    }, []);

    useEffect(() => {
        const page = pageRef.current;
        if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const animation = animate(page, { opacity: [0, 1] }, { duration: 0.22, ease: 'easeOut' });
        return () => animation.stop();
    }, [currentPage]);

    return (
        <>
            <header className={[
                currentPage === 'home' ? 'home-header' : '',
                isNavbarCollapsed ? 'navbar-collapsed' : '',
            ].filter(Boolean).join(' ') || undefined}>
                <a className="header-brand" href="#/home" aria-label="Kembali ke Beranda">
                    <span className="logo">SI</span>
                    <strong>{organization.name}</strong>
                </a>
                <nav className="desktop-nav" aria-label="Navigasi utama">
                    {navigationItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#/${item.id}`}
                            className={item.id === currentPage ? 'active' : undefined}
                            aria-current={item.id === currentPage ? 'page' : undefined}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            </header>
            <nav className={`mobile-tabbar${currentPage === 'home' ? ' home-mobile-tabbar' : ''}`} aria-label="Navigasi utama">
                {mobileNavigationItems.map((item) => (
                    <a
                        key={item.id}
                        href={`#/${item.id}`}
                        className={item.id === currentPage ? 'active' : undefined}
                        aria-current={item.id === currentPage ? 'page' : undefined}
                    >
                        <span className="tab-icon" aria-hidden="true">{item.icon}</span>
                        <span>{item.label}</span>
                    </a>
                ))}
            </nav>
            <div className="page-content" key={currentPage ?? 'not-found'} ref={pageRef}>{children}</div>
            <footer>
                <div className="grid">
                    <div>
                        <span className="logo">SI</span>
                        <h3>{organization.name}</h3>
                        <p>© {new Date().getFullYear()} {organization.name}</p>
                    </div>
                    <div>
                        <h3>Alamat dan kontak</h3>
                        <p>{organization.address}<br />{organization.email}<br />Instagram: {organization.instagram}</p>
                    </div>
                    <div>
                        <h3>About</h3>
                        <p>{organization.about}</p>
                    </div>
                </div>
            </footer>
        </>
    );
}

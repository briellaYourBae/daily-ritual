import { useRef, type ReactNode } from 'react';

export type PageId =
    | 'home'
    | 'organization-structure'
    | 'work-plan'
    | 'achievements'
    | 'bulletin'
    | 'feedback';

interface SiteShellProps {
    currentPage: PageId;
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

export function SiteShell({ currentPage, children }: SiteShellProps) {
    const sidebarRef = useRef<HTMLDialogElement>(null);

    return (
        <>
            <header>
                <button className="icon mobile-menu" type="button" aria-label="Buka menu" onClick={() => sidebarRef.current?.showModal()}>☰</button>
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
            <dialog
                id="sidebar"
                ref={sidebarRef}
                aria-label="Menu"
                onClick={(event) => {
                    if (event.target === event.currentTarget
                        && event.clientX > event.currentTarget.getBoundingClientRect().right) {
                        sidebarRef.current?.close();
                    }
                }}
            >
                <button className="icon" type="button" aria-label="Tutup menu" onClick={() => sidebarRef.current?.close()}>✕</button>
                <nav>
                    {navigationItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#/${item.id}`}
                            className={item.id === currentPage ? 'active' : undefined}
                            aria-current={item.id === currentPage ? 'page' : undefined}
                            onClick={() => sidebarRef.current?.close()}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
                <footer>
                    <strong>{organization.name}</strong><br />
                    {organization.email}<br />
                    Instagram: {organization.instagram}
                </footer>
            </dialog>
            {children}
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

export type PageId =
    | 'home'
    | 'organization-structure'
    | 'work-plan'
    | 'achievements'
    | 'bulletin'
    | 'feedback';

interface NavigationItem {
    id: PageId;
    label: string;
}

const organization = {
    name: 'HMPS Sistem Informasi',
    address: 'Jl. Contoh Kampus No. 1, Kota Anda',
    email: 'hmps.si@contoh.ac.id',
    instagram: '@hmps_si',
    about: 'Himpunan mahasiswa sebagai wadah belajar, berkarya, dan mengabdi.',
};

const navigationItems: NavigationItem[] = [
    { id: 'home', label: 'Beranda' },
    { id: 'organization-structure', label: 'Struktur Organisasi' },
    { id: 'work-plan', label: 'Rencana Kerja Tahunan' },
    { id: 'achievements', label: 'Capaian Hasil Kerja' },
    { id: 'bulletin', label: 'Buletin' },
    { id: 'feedback', label: 'Masukan dan Saran' },
];

export function renderSiteShell(currentPage: PageId, pageContent: string): string {
    const navigation = navigationItems.map((item) => {
        const activeAttributes = item.id === currentPage
            ? ' class="active" aria-current="page"'
            : '';
        return `<a href="#/${item.id}"${activeAttributes}>${item.label}</a>`;
    }).join('');

    return `
        <header>
            <button class="icon" id="open" type="button" aria-label="Buka menu">☰</button>
            <span class="logo">SI</span>
            <strong>${organization.name}</strong>
        </header>
        <dialog id="sidebar" aria-label="Menu">
            <button class="icon" id="close" type="button" aria-label="Tutup menu">✕</button>
            <nav>${navigation}</nav>
            <footer>
                <strong>${organization.name}</strong><br>
                ${organization.email}<br>
                Instagram: ${organization.instagram}
            </footer>
        </dialog>
        ${pageContent}
        <footer>
            <div class="grid">
                <div>
                    <span class="logo">SI</span>
                    <h3>${organization.name}</h3>
                    <p>© ${new Date().getFullYear()} ${organization.name}</p>
                </div>
                <div>
                    <h3>Alamat dan kontak</h3>
                    <p>${organization.address}<br>${organization.email}<br>Instagram: ${organization.instagram}</p>
                </div>
                <div>
                    <h3>About</h3>
                    <p>${organization.about}</p>
                </div>
            </div>
        </footer>
    `;
}

export function initializeSiteShell(root: HTMLElement): void {
    const sidebar = root.querySelector<HTMLDialogElement>('#sidebar');
    const openButton = root.querySelector<HTMLButtonElement>('#open');
    const closeButton = root.querySelector<HTMLButtonElement>('#close');

    if (!sidebar || !openButton || !closeButton) {
        throw new Error('Elemen navigasi situs tidak lengkap.');
    }

    openButton.addEventListener('click', () => sidebar.showModal());
    closeButton.addEventListener('click', () => sidebar.close());
    sidebar.addEventListener('click', (event) => {
        if (event.target === sidebar && event.clientX > sidebar.getBoundingClientRect().right) {
            sidebar.close();
        }
    });
}

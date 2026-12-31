interface NavigationItem {
    href: string;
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
    { href: 'index.html', label: 'Beranda' },
    { href: 'struktur.html', label: 'Struktur Organisasi' },
    { href: 'rkt.html', label: 'Rencana Kerja Tahunan' },
    { href: 'capaian.html', label: 'Capaian Hasil Kerja' },
    { href: 'buletin.html', label: 'Buletin' },
    { href: 'masukan.html', label: 'Masukan dan Saran' },
];

function createLogo(): HTMLSpanElement {
    const logo = document.createElement('span');
    logo.className = 'logo';
    logo.textContent = 'SI';
    return logo;
}

function createIconButton(id: string, label: string, text: string): HTMLButtonElement {
    const button = document.createElement('button');
    button.className = 'icon';
    button.id = id;
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.textContent = text;
    return button;
}

function createSidebar(currentPage: string): HTMLDialogElement {
    const sidebar = document.createElement('dialog');
    sidebar.id = 'sidebar';
    sidebar.setAttribute('aria-label', 'Menu');
    sidebar.append(createIconButton('close', 'Tutup menu', '✕'));

    const nav = document.createElement('nav');
    for (const item of navigationItems) {
        const link = document.createElement('a');
        link.href = item.href;
        link.textContent = item.label;

        if (item.href === currentPage) {
            link.className = 'active';
            link.setAttribute('aria-current', 'page');
        }

        nav.append(link);
    }
    sidebar.append(nav);

    const contact = document.createElement('footer');
    const contactName = document.createElement('strong');
    contactName.textContent = organization.name;
    contact.append(contactName, document.createElement('br'));
    contact.append(document.createTextNode(organization.email));
    contact.append(document.createElement('br'));
    contact.append(document.createTextNode(`Instagram: ${organization.instagram}`));
    sidebar.append(contact);

    return sidebar;
}

function createPageFooter(): HTMLElement {
    const footer = document.createElement('footer');
    const grid = document.createElement('div');
    grid.className = 'grid';

    const identity = document.createElement('div');
    identity.append(createLogo());
    const name = document.createElement('h3');
    name.textContent = organization.name;
    const copyright = document.createElement('p');
    copyright.textContent = `© ${new Date().getFullYear()} ${organization.name}`;
    identity.append(name, copyright);

    const address = document.createElement('div');
    const addressTitle = document.createElement('h3');
    addressTitle.textContent = 'Alamat dan kontak';
    const addressText = document.createElement('p');
    addressText.append(document.createTextNode(organization.address), document.createElement('br'));
    addressText.append(document.createTextNode(organization.email), document.createElement('br'));
    addressText.append(document.createTextNode(`Instagram: ${organization.instagram}`));
    address.append(addressTitle, addressText);

    const about = document.createElement('div');
    const aboutTitle = document.createElement('h3');
    aboutTitle.textContent = 'About';
    const aboutText = document.createElement('p');
    aboutText.textContent = organization.about;
    about.append(aboutTitle, aboutText);

    grid.append(identity, address, about);
    footer.append(grid);
    return footer;
}

export function initializeSiteShell(): void {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const header = document.createElement('header');
    const openButton = createIconButton('open', 'Buka menu', '☰');
    const organizationName = document.createElement('strong');
    organizationName.textContent = organization.name;
    header.append(openButton, createLogo(), organizationName);

    const sidebar = createSidebar(currentPage);
    const closeButton = sidebar.querySelector<HTMLButtonElement>('#close');

    if (!closeButton) {
        throw new Error('Tombol tutup menu tidak ditemukan.');
    }

    openButton.addEventListener('click', () => sidebar.showModal());
    closeButton.addEventListener('click', () => sidebar.close());
    sidebar.addEventListener('click', (event) => {
        if (event.target === sidebar && event.clientX > sidebar.getBoundingClientRect().right) {
            sidebar.close();
        }
    });

    document.body.prepend(header, sidebar);
    document.body.append(createPageFooter());
}

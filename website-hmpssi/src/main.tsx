import { useEffect, useRef, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles/global.css';
import { SiteShell, type PageId } from './components/site-shell';
import { AchievementsPage } from './pages/achievements';
import { BulletinPage } from './pages/bulletin';
import { FeedbackPage } from './pages/feedback';
import { HomePage } from './pages/home';
import { OrganizationStructurePage } from './pages/organization-structure';
import { WorkPlanPage } from './pages/work-plan';
import { NotFoundPage } from './pages/not-found';

const pages: Record<PageId, { title: string; description: string; component: ComponentType }> = {
    home: {
        title: 'Beranda',
        description: 'Situs resmi HMPS Sistem Informasi. Temukan informasi organisasi, struktur kepengurusan, program kerja, capaian, dan buletin terbaru.',
        component: HomePage,
    },
    'organization-structure': {
        title: 'Struktur Organisasi',
        description: 'Kenali struktur kepengurusan dan divisi HMPS Sistem Informasi periode 2026/2027.',
        component: OrganizationStructurePage,
    },
    'work-plan': {
        title: 'Rencana Kerja Tahunan',
        description: 'Lihat rencana program kerja tahunan HMPS Sistem Informasi.',
        component: WorkPlanPage,
    },
    achievements: {
        title: 'Capaian Hasil Kerja',
        description: 'Lihat kegiatan dan capaian hasil kerja HMPS Sistem Informasi.',
        component: AchievementsPage,
    },
    bulletin: {
        title: 'Buletin',
        description: 'Baca pengumuman, artikel, dan kabar kegiatan terbaru HMPS Sistem Informasi.',
        component: BulletinPage,
    },
    feedback: {
        title: 'Masukan dan Saran',
        description: 'Sampaikan masukan dan saran untuk HMPS Sistem Informasi.',
        component: FeedbackPage,
    },
};

const notFoundMetadata = {
    title: 'Halaman Tidak Ditemukan',
    description: 'Halaman yang Anda cari tidak ditemukan.',
};

function getCurrentPage(): PageId | 'not-found' {
    const route = window.location.hash.startsWith('#/')
        ? window.location.hash.slice(2).split('/')[0]
        : '';

    switch (route) {
        case '':
        case 'home':
            return 'home';
        case 'organization-structure':
        case 'work-plan':
        case 'achievements':
        case 'bulletin':
        case 'feedback':
            return route;
        default:
            return 'not-found';
    }
}

function updateMeta(selector: string, content: string): void {
    const meta = document.querySelector<HTMLMetaElement>(selector);
    if (!meta) throw new Error(`Tag metadata tidak ditemukan: ${selector}`);
    meta.content = content;
}

function App() {
    const [currentPage, setCurrentPage] = useState(getCurrentPage);
    const lenisRef = useRef<Lenis | null>(null);
    const isNotFound = currentPage === 'not-found';
    const Page = isNotFound ? NotFoundPage : pages[currentPage].component;
    const metadata = isNotFound ? notFoundMetadata : pages[currentPage];

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({ autoRaf: true, duration: 1 });
        lenisRef.current = lenis;
        return () => {
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    useEffect(() => {
        const handleHashChange = (): void => {
            setCurrentPage(getCurrentPage());
            if (window.location.hash.startsWith('#/')) {
                if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
                else window.scrollTo(0, 0);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        const title = `${metadata.title} | HMPS Sistem Informasi`;
        document.title = title;
        updateMeta('meta[name="description"]', metadata.description);
        updateMeta('meta[property="og:title"]', title);
        updateMeta('meta[property="og:description"]', metadata.description);
        updateMeta('meta[property="og:image"]', new URL('/og-image.png', window.location.origin).href);
        updateMeta('meta[property="og:url"]', new URL(window.location.pathname, window.location.origin).href);
        updateMeta('meta[name="twitter:title"]', title);
        updateMeta('meta[name="twitter:description"]', metadata.description);
        updateMeta('meta[name="twitter:image"]', new URL('/og-image.png', window.location.origin).href);
        updateMeta('meta[name="robots"]', isNotFound ? 'noindex,follow' : 'index,follow');
    }, [currentPage, isNotFound, metadata]);

    return (
        <SiteShell currentPage={isNotFound ? null : currentPage}>
            <Page />
        </SiteShell>
    );
}

const app = document.getElementById('app');
if (!app) {
    throw new Error('Elemen root aplikasi tidak ditemukan.');
}

createRoot(app).render(<App />);

import { useEffect, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import { SiteShell, type PageId } from './components/site-shell';
import { AchievementsPage } from './pages/achievements';
import { BulletinPage } from './pages/bulletin';
import { FeedbackPage } from './pages/feedback';
import { HomePage } from './pages/home';
import { OrganizationStructurePage } from './pages/organization-structure';
import { WorkPlanPage } from './pages/work-plan';

const pages: Record<PageId, { title: string; component: ComponentType }> = {
    home: { title: 'Beranda', component: HomePage },
    'organization-structure': { title: 'Struktur Organisasi', component: OrganizationStructurePage },
    'work-plan': { title: 'Rencana Kerja Tahunan', component: WorkPlanPage },
    achievements: { title: 'Capaian Hasil Kerja', component: AchievementsPage },
    bulletin: { title: 'Buletin', component: BulletinPage },
    feedback: { title: 'Masukan dan Saran', component: FeedbackPage },
};

function getCurrentPage(): PageId {
    const route = window.location.hash.startsWith('#/')
        ? window.location.hash.slice(2).split('/')[0]
        : '';

    switch (route) {
        case 'organization-structure':
        case 'work-plan':
        case 'achievements':
        case 'bulletin':
        case 'feedback':
            return route;
        default:
            return 'home';
    }
}

function App() {
    const [currentPage, setCurrentPage] = useState(getCurrentPage);
    const Page = pages[currentPage].component;

    useEffect(() => {
        const handleHashChange = (): void => {
            if (window.location.hash.startsWith('#/')) {
                setCurrentPage(getCurrentPage());
                window.scrollTo(0, 0);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        document.title = `${pages[currentPage].title} | HMPS Sistem Informasi`;
    }, [currentPage]);

    return (
        <SiteShell currentPage={currentPage}>
            <Page />
        </SiteShell>
    );
}

const app = document.getElementById('app');
if (!app) {
    throw new Error('Elemen root aplikasi tidak ditemukan.');
}

createRoot(app).render(<App />);

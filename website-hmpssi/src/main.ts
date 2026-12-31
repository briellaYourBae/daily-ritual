import './styles/global.css';
import { initializeModalButtons } from './components/modal';
import { initializeSiteShell, renderSiteShell, type PageId } from './components/site-shell';
import { initializeFeedbackForm } from './features/feedback-form';
import { initializeWorkPlanFilters } from './features/work-plan-filters';
import { renderAchievements } from './pages/achievements';
import { renderBulletin } from './pages/bulletin';
import { renderFeedback } from './pages/feedback';
import { renderHome } from './pages/home';
import { renderOrganizationStructure } from './pages/organization-structure';
import { renderWorkPlan } from './pages/work-plan';

interface PageDefinition {
    title: string;
    render: () => string;
}

const pages: Record<PageId, PageDefinition> = {
    home: { title: 'Beranda', render: renderHome },
    'organization-structure': { title: 'Struktur Organisasi', render: renderOrganizationStructure },
    'work-plan': { title: 'Rencana Kerja Tahunan', render: renderWorkPlan },
    achievements: { title: 'Capaian Hasil Kerja', render: renderAchievements },
    bulletin: { title: 'Buletin', render: renderBulletin },
    feedback: { title: 'Masukan dan Saran', render: renderFeedback },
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

function initializePageFeatures(page: PageId): void {
    if (page === 'work-plan') {
        initializeWorkPlanFilters();
    } else if (page === 'achievements' || page === 'bulletin') {
        initializeModalButtons();
    } else if (page === 'feedback') {
        initializeFeedbackForm();
    }
}

function renderCurrentPage(): void {
    const app = document.getElementById('app');
    if (!app) {
        throw new Error('Elemen root aplikasi tidak ditemukan.');
    }

    const currentPage = getCurrentPage();
    const page = pages[currentPage];
    document.title = `${page.title} | HMPS Sistem Informasi`;
    app.innerHTML = renderSiteShell(currentPage, page.render());
    initializeSiteShell(app);
    initializePageFeatures(currentPage);
    window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => {
    if (window.location.hash.startsWith('#/')) {
        renderCurrentPage();
    }
});

renderCurrentPage();

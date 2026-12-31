import { WorkPlanFilters } from '../features/work-plan-filters';
import '../styles/work-plan.css';

export function WorkPlanPage() {
    return (
        <main className="wrap">
            <h1 className="title">Rencana Kerja Tahunan</h1>
            <p className="muted">Saring program berdasarkan divisi dan status.</p>
            <WorkPlanFilters />
        </main>
    );
}

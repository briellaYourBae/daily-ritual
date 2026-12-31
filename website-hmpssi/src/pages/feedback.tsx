import { FeedbackForm } from '../features/feedback-form';
import '../styles/feedback.css';

export function FeedbackPage() {
    return (
        <main className="wrap">
            <h1 className="title">Masukan dan Saran</h1>
            <p className="muted">Sampaikan aspirasi Anda. Nama dan email boleh dikosongkan.</p>
            <FeedbackForm />
        </main>
    );
}

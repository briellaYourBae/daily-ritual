import type { FeedbackEntry } from '../types/feedback';

function isFeedbackEntry(value: unknown): value is FeedbackEntry {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    return 'nama' in value
        && typeof value.nama === 'string'
        && 'email' in value
        && typeof value.email === 'string'
        && 'kategori' in value
        && typeof value.kategori === 'string'
        && 'pesan' in value
        && typeof value.pesan === 'string'
        && 'waktu' in value
        && typeof value.waktu === 'string';
}

function getStringValue(data: FormData, key: string): string {
    const value = data.get(key);
    return typeof value === 'string' ? value : '';
}

export function initializeFeedbackForm(): void {
    const form = document.getElementById('form');
    const notification = document.getElementById('notif');
    const emailInput = form?.querySelector<HTMLInputElement>('input[name="email"]');

    if (!(form instanceof HTMLFormElement)
        || !(notification instanceof HTMLElement)
        || !emailInput) {
        throw new Error('Formulir masukan tidak lengkap.');
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const message = getStringValue(data, 'pesan').trim();

        if (message.length < 10) {
            notification.textContent = 'Tulis pesan minimal 10 karakter.';
            notification.className = 'error';
            return;
        }

        if (!emailInput.validity.valid) {
            notification.textContent = 'Periksa format email, contoh: nama@domain.com.';
            notification.className = 'error';
            return;
        }

        const entry: FeedbackEntry = {
            nama: getStringValue(data, 'nama'),
            email: getStringValue(data, 'email'),
            kategori: getStringValue(data, 'kategori'),
            pesan: message,
            waktu: new Date().toISOString(),
        };

        try {
            const storedValue = localStorage.getItem('masukan');
            const parsedValue: unknown = storedValue ? JSON.parse(storedValue) : [];
            if (!Array.isArray(parsedValue) || !parsedValue.every(isFeedbackEntry)) {
                throw new Error('Data masukan tersimpan memiliki format yang tidak valid.');
            }

            parsedValue.push(entry);
            localStorage.setItem('masukan', JSON.stringify(parsedValue));
            form.reset();
            notification.textContent = 'Masukan terkirim. Terima kasih!';
            notification.className = '';
        } catch (error) {
            console.error('Gagal menyimpan masukan.', error);
            notification.textContent = 'Masukan gagal disimpan. Periksa pengaturan penyimpanan browser.';
            notification.className = 'error';
        }
    });
}

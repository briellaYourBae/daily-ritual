import { useState, type FormEvent } from 'react';

interface FeedbackEntry {
    nama: string;
    email: string;
    kategori: string;
    pesan: string;
    waktu: string;
}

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

export function FeedbackForm() {
    const [notification, setNotification] = useState('');
    const [hasError, setHasError] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const message = getStringValue(data, 'pesan').trim();
        const emailInput = form.querySelector<HTMLInputElement>('input[name="email"]');

        if (message.length < 10) {
            setNotification('Tulis pesan minimal 10 karakter.');
            setHasError(true);
            return;
        }

        if (!emailInput?.validity.valid) {
            setNotification('Periksa format email, contoh: nama@domain.com.');
            setHasError(true);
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
            setNotification('Masukan terkirim. Terima kasih!');
            setHasError(false);
        } catch (error) {
            console.error('Gagal menyimpan masukan.', error);
            setNotification('Masukan gagal disimpan. Periksa pengaturan penyimpanan browser.');
            setHasError(true);
        }
    }

    return (
        <form className="card" noValidate onSubmit={handleSubmit}>
            <label>Nama (opsional)<input name="nama" /></label>
            <label>Email (opsional)<input name="email" type="email" /></label>
            <label>
                Kategori
                <select name="kategori">
                    <option>Kritik</option>
                    <option>Saran</option>
                    <option>Aspirasi</option>
                    <option>Lainnya</option>
                </select>
            </label>
            <label>Pesan<textarea name="pesan" rows={5} required /></label>
            <button className="btn" type="submit">Kirim Masukan</button>
            <p id="notif" className={hasError ? 'error' : undefined} role="status">{notification}</p>
        </form>
    );
}

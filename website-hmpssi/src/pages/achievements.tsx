import { useState } from 'react';
import { DetailModal } from '../components/modal';

const achievements = [
    { title: 'Kelas Web Dasar', date: '28 Nov 2026', summary: '40 peserta membuat halaman pertama.', detail: '40 peserta membuat halaman pertama. Dua sesi terlaksana. Evaluasi: tambah waktu praktik.' },
    { title: 'Bakti Sosial', date: '18 Okt 2026', summary: '75 paket tersalurkan.', detail: '75 paket tersalurkan. Melibatkan 25 panitia. Evaluasi: data penerima disiapkan lebih awal.' },
    { title: 'Pengenalan Himpunan', date: '5 Sep 2026', summary: '90 mahasiswa baru hadir.', detail: '90 mahasiswa baru hadir. Acara selesai tepat waktu. Evaluasi: perbanyak sesi tanya jawab.' },
];

export function AchievementsPage() {
    const [selected, setSelected] = useState<(typeof achievements)[number] | null>(null);

    return (
        <main className="wrap">
            <h1 className="title">Capaian Hasil Kerja</h1>
            <p className="muted">Dokumentasi kegiatan yang sudah terlaksana.</p>
            <div className="grid card-list">
                {achievements.map((achievement) => (
                    <article className="card" key={achievement.title}>
                        <div className="photo">Dokumentasi</div>
                        <h3>{achievement.title}</h3>
                        <small>{achievement.date}</small>
                        <p>{achievement.summary}</p>
                        <button className="btn" type="button" onClick={() => setSelected(achievement)}>Lihat Detail Laporan</button>
                    </article>
                ))}
            </div>
            {selected && (
                <DetailModal title={selected.title} onClose={() => setSelected(null)}>
                    <h2>{selected.title}</h2>
                    <p>{selected.date}</p>
                    <p>{selected.detail}</p>
                </DetailModal>
            )}
        </main>
    );
}

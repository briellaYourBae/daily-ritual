import { useState } from 'react';
import { DetailModal } from '../components/modal';

const bulletins = [
    { category: 'Pengumuman', division: 'PSDM', date: '10 Des 2026', title: 'Pendaftaran anggota baru dibuka', summary: 'Mahasiswa angkatan baru dapat mendaftar.', detail: 'Mahasiswa angkatan baru dapat mendaftar. Siapkan KTM dan formulir pendaftaran, lalu serahkan ke sekretariat.' },
    { category: 'Kegiatan', division: 'Akademik', date: '28 Nov 2026', title: 'Kelas web dasar bersama 40 peserta', summary: 'Peserta belajar HTML dan CSS dari nol.', detail: 'Peserta belajar HTML dan CSS dari nol. Kegiatan berlangsung dua hari dan ditutup dengan presentasi halaman buatan peserta.' },
    { category: 'Artikel', division: 'Kominfo', date: '15 Nov 2026', title: 'Merawat portofolio sejak semester awal', summary: 'Mulailah dari proyek kecil yang selesai.', detail: 'Mulailah dari proyek kecil yang selesai. Catat peran Anda, masalah yang dipecahkan, dan hasilnya pada setiap proyek.' },
];

export function BulletinPage() {
    const [selected, setSelected] = useState<(typeof bulletins)[number] | null>(null);

    return (
        <main className="wrap">
            <h1 className="title">Buletin</h1>
            <p className="muted">Berita, artikel, dan pengumuman himpunan.</p>
            <div className="grid card-list">
                {bulletins.map((bulletin) => (
                    <article className="card" key={bulletin.title}>
                        <div className="photo" />
                        <p><span className="badge">{bulletin.category}</span> <span className="badge alt">{bulletin.division}</span></p>
                        <small>{bulletin.date} oleh Tim Redaksi</small>
                        <h3>{bulletin.title}</h3>
                        <p>{bulletin.summary}</p>
                        <button className="btn" type="button" onClick={() => setSelected(bulletin)}>Baca Selengkapnya</button>
                    </article>
                ))}
            </div>
            {selected && (
                <DetailModal title={selected.title} onClose={() => setSelected(null)}>
                    <h2>{selected.title}</h2>
                    <p>{selected.detail}</p>
                </DetailModal>
            )}
        </main>
    );
}

import { useState } from 'react';

const programs = [
    { division: 'PSDM', status: 'Belum Terlaksana', title: 'Latihan Kepemimpinan', objective: 'Membentuk kader', time: 'Februari 2027', target: '30 peserta', badge: 's0' },
    { division: 'Kominfo', status: 'Sedang Berjalan', title: 'Kanal Media Himpunan', objective: 'Menyebarkan informasi', time: 'Sepanjang periode', target: '4 konten per bulan', badge: 's1' },
    { division: 'Akademik', status: 'Selesai', title: 'Kelas Web Dasar', objective: 'Meningkatkan kemampuan teknis', time: 'November 2026', target: '40 peserta', badge: 's2' },
    { division: 'Humas', status: 'Belum Terlaksana', title: 'Temu Alumni', objective: 'Memperluas jejaring', time: 'Maret 2027', target: '50 hadirin', badge: 's0' },
];

export function WorkPlanFilters() {
    const [division, setDivision] = useState('');
    const [status, setStatus] = useState('');
    const visiblePrograms = programs.filter((program) =>
        (!division || program.division === division) && (!status || program.status === status),
    );

    return (
        <>
            <div className="filter">
                <label>
                    Divisi
                    <select id="fd" value={division} onChange={(event) => setDivision(event.target.value)}>
                        <option value="">Semua divisi</option>
                        <option>PSDM</option>
                        <option>Kominfo</option>
                        <option>Akademik</option>
                        <option>Humas</option>
                    </select>
                </label>
                <label>
                    Status
                    <select id="fs" value={status} onChange={(event) => setStatus(event.target.value)}>
                        <option value="">Semua status</option>
                        <option>Belum Terlaksana</option>
                        <option>Sedang Berjalan</option>
                        <option>Selesai</option>
                    </select>
                </label>
            </div>
            {visiblePrograms.length === 0 && <p id="kosong">Tidak ada program yang cocok. Ubah pilihan filter.</p>}
            <div className="grid">
                {visiblePrograms.map((program) => (
                    <article className="card proker" key={program.title}>
                        <span className={`badge ${program.badge}`}>{program.status}</span>
                        <h3>{program.title}</h3>
                        <p>Divisi: {program.division}<br />Tujuan: {program.objective}<br />Waktu: {program.time}<br />Target: {program.target}</p>
                    </article>
                ))}
            </div>
        </>
    );
}

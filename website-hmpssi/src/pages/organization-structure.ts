import testPortrait from '../assets/test.jpeg';
import '../styles/structure.css';

export function renderOrganizationStructure(): string {
    return `
        <main class="wrap">
            <h1 class="title">Struktur Organisasi</h1>
            <p class="muted">Kepengurusan periode 2026/2027.</p>
            <div class="level">
                <div class="card person leader">
                    <img class="portrait" src="${testPortrait}" alt="Test, Ketua HMPS Sistem Informasi">
                    <h3>Test</h3>
                    <p>Ketua</p>
                </div>
            </div>
            <div class="level"><div class="card person"><span class="avatar">WK</span><h3>Nama Wakil</h3><p>Wakil Ketua</p></div></div>
            <div class="level">
                <div class="card person"><span class="avatar">SK</span><h3>Nama Sekretaris</h3><p>Sekretaris</p></div>
                <div class="card person"><span class="avatar">BD</span><h3>Nama Bendahara</h3><p>Bendahara</p></div>
            </div>
            <h2 class="title">Divisi</h2>
            <div class="grid">
                <div class="card"><h3>PSDM</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
                <div class="card"><h3>Kominfo</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
                <div class="card"><h3>Akademik</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
                <div class="card"><h3>Humas</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
            </div>
        </main>
    `;
}

import testPortrait from '../assets/test.jpeg';
import '../styles/structure.css';

export function OrganizationStructurePage() {
    return (
        <main className="wrap">
            <h1 className="title">Struktur Organisasi</h1>
            <p className="muted">Kepengurusan periode 2026/2027.</p>
            <div className="level">
                <div className="card person leader">
                    <img className="portrait" src={testPortrait} alt="Test, Ketua HMPS Sistem Informasi" />
                    <h3>Test</h3>
                    <p>Ketua</p>
                </div>
            </div>
            <div className="level"><div className="card person"><span className="avatar">WK</span><h3>Nama Wakil</h3><p>Wakil Ketua</p></div></div>
            <div className="level">
                <div className="card person"><span className="avatar">SK</span><h3>Nama Sekretaris</h3><p>Sekretaris</p></div>
                <div className="card person"><span className="avatar">BD</span><h3>Nama Bendahara</h3><p>Bendahara</p></div>
            </div>
            <h2 className="title">Divisi</h2>
            <div className="grid">
                <div className="card"><h3>PSDM</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
                <div className="card"><h3>Kominfo</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
                <div className="card"><h3>Akademik</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
                <div className="card"><h3>Humas</h3><ul><li>Nama Koordinator (Koordinator)</li><li>Nama Anggota 1</li><li>Nama Anggota 2</li></ul></div>
            </div>
        </main>
    );
}

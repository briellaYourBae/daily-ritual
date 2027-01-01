import '../styles/not-found.css';

export function NotFoundPage() {
    return (
        <main className="wrap">
            <section className="not-found-page" aria-labelledby="not-found-title">
                <span className="not-found-code" aria-hidden="true">404</span>
                <h1 id="not-found-title">Halaman tidak ditemukan</h1>
                <p className="muted">Maaf, halaman yang kamu cari tidak tersedia atau alamatnya salah.</p>
                <a className="btn" href="#/home">Kembali ke Beranda</a>
            </section>
        </main>
    );
}

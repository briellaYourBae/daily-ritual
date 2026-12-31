import '../styles/feedback.css';

export function renderFeedback(): string {
    return `
        <main class="wrap">
            <h1 class="title">Masukan dan Saran</h1>
            <p class="muted">Sampaikan aspirasi Anda. Nama dan email boleh dikosongkan.</p>
            <form id="form" class="card" novalidate>
                <label>Nama (opsional)<input name="nama"></label>
                <label>Email (opsional)<input name="email" type="email"></label>
                <label>Kategori<select name="kategori"><option>Kritik</option><option>Saran</option><option>Aspirasi</option><option>Lainnya</option></select></label>
                <label>Pesan<textarea name="pesan" rows="5" required></textarea></label>
                <button class="btn">Kirim Masukan</button>
                <p id="notif" role="status"></p>
            </form>
        </main>
    `;
}

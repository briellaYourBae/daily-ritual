// GANTI: identitas organisasi (dipakai header, sidebar, dan footer di semua halaman)
const ORG = {
  nama: 'HMPS Sistem Informasi',
  alamat: 'Jl. Contoh Kampus No. 1, Kota Anda',
  email: 'hmps.si@contoh.ac.id',
  instagram: '@hmps_si',
  about: 'Himpunan mahasiswa sebagai wadah belajar, berkarya, dan mengabdi.'
};
const MENU = [['index.html','Beranda'],['struktur.html','Struktur Organisasi'],['rkt.html','Rencana Kerja Tahunan'],['capaian.html','Capaian Hasil Kerja'],['buletin.html','Buletin'],['masukan.html','Masukan dan Saran']];
const current = location.pathname.split('/').pop() || 'index.html';
const links = MENU.map(([url, text]) => `<a href="${url}" ${url === current ? 'class="active" aria-current="page"' : ''}>${text}</a>`).join('');
const contact = `${ORG.email}<br>Instagram: ${ORG.instagram}`;

// GANTI: logo teks "SI" bisa diganti <img src="assets/images/logo.png" alt="Logo">
document.body.insertAdjacentHTML('afterbegin', `
<header><button class="icon" id="open" aria-label="Buka menu">☰</button><span class="logo">SI</span><strong>${ORG.nama}</strong></header>
<dialog id="sidebar" aria-label="Menu"><button class="icon" id="close" aria-label="Tutup menu">✕</button>
<nav>${links}</nav><footer><strong>${ORG.nama}</strong><br>${contact}</footer></dialog>`);
document.body.insertAdjacentHTML('beforeend', `
<footer><div class="grid"><div><span class="logo">SI</span><h3>${ORG.nama}</h3><p>© ${new Date().getFullYear()} ${ORG.nama}</p></div>
<div><h3>Alamat dan kontak</h3><p>${ORG.alamat}<br>${contact}</p></div><div><h3>About</h3><p>${ORG.about}</p></div></div></footer>`);

const sidebar = document.getElementById('sidebar');
document.getElementById('open').onclick = () => sidebar.showModal(); // Escape otomatis menutup <dialog>
document.getElementById('close').onclick = () => sidebar.close();
sidebar.onclick = e => { // klik area gelap di luar sidebar
  if (e.target === sidebar && e.offsetX > sidebar.offsetWidth) sidebar.close();
};

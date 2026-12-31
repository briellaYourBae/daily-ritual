const form = document.getElementById('form');
const notif = document.getElementById('notif');
function show(text, error) {
  notif.textContent = text;
  notif.className = error ? 'error' : '';
}
form.onsubmit = e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.pesan.trim().length < 10) return show('Tulis pesan minimal 10 karakter.', true);
  if (!form.elements.email.validity.valid) return show('Periksa format email, contoh: nama@domain.com.', true);
  try {
    const list = JSON.parse(localStorage.getItem('masukan') || '[]');
    list.push({ ...data, waktu: new Date().toISOString() });
    localStorage.setItem('masukan', JSON.stringify(list));
    form.reset();
    show('Masukan terkirim. Terima kasih!');
  } catch {
    show('Masukan gagal disimpan. Periksa pengaturan penyimpanan browser.', true);
  }
};

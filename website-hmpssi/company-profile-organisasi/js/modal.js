document.body.insertAdjacentHTML('beforeend', '<dialog id="modal"><div></div><button class="btn">Tutup</button></dialog>');
const modal = document.getElementById('modal');
document.querySelectorAll('[data-modal]').forEach(button => {
  button.onclick = () => {
    modal.firstElementChild.innerHTML = button.nextElementSibling.innerHTML;
    modal.showModal();
  };
});
modal.querySelector('button').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };

const fd = document.getElementById('fd');
const fs = document.getElementById('fs');
function filter() {
  let shown = 0;
  document.querySelectorAll('.proker').forEach(card => {
    const match = (!fd.value || card.dataset.divisi === fd.value) && (!fs.value || card.dataset.status === fs.value);
    card.hidden = !match;
    if (match) shown++;
  });
  document.getElementById('kosong').hidden = shown > 0;
}
fd.onchange = fs.onchange = filter;
filter();

// Menu di HP
const tombol = document.querySelector('.tombol-menu');
const menu = document.getElementById('menu');
function bukaMenu(buka) {
  menu.classList.toggle('buka', buka);
  tombol.setAttribute('aria-expanded', buka);
}
tombol.addEventListener('click', () => bukaMenu(!menu.classList.contains('buka')));
menu.addEventListener('click', e => { if (e.target.closest('a')) bukaMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') bukaMenu(false); });

// Garis tipis di bawah menu saat halaman digulir
const atas = document.querySelector('.atas');
function garisMenu() { atas.classList.toggle('turun', scrollY > 8); }
addEventListener('scroll', garisMenu, { passive: true });
garisMenu();

// Bandingkan foto sebelum dan sesudah
document.querySelectorAll('.banding').forEach(b => {
  b.querySelector('input').addEventListener('input', e => b.style.setProperty('--p', e.target.value + '%'));
});

// Perbesar gambar
const kotak = document.querySelector('.besar-gambar');
if (kotak) {
  const gulir = kotak.querySelector('.gulir');
  const gambar = gulir.querySelector('img');
  document.querySelectorAll('.gambar').forEach(t => {
    const asal = t.querySelector('img');
    t.setAttribute('aria-label', 'Perbesar: ' + asal.alt);
    t.addEventListener('click', () => {
      gambar.src = asal.currentSrc || asal.src;
      gambar.alt = asal.alt;
      gulir.classList.remove('dekat');
      kotak.showModal();
    });
  });
  gulir.addEventListener('click', e => {
    if (e.target === gambar) gulir.classList.toggle('dekat');
    else kotak.close();
  });
  kotak.querySelector('.tutup').addEventListener('click', () => kotak.close());
}

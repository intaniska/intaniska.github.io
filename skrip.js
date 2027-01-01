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

// Tandai menu sesuai bagian yang sedang dibaca
const bagian = [...document.querySelectorAll('[data-menu]')];
const atas = document.querySelector('.atas');
function tandai() {
  atas.classList.toggle('turun', scrollY > 8);
  const batas = innerHeight * 0.35;
  let kini = bagian.filter(b => b.getBoundingClientRect().top <= batas).pop();
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) kini = bagian.at(-1);
  menu.querySelectorAll('a').forEach(a => {
    const aktif = !!kini && a.hash === '#' + kini.dataset.menu;
    a.classList.toggle('aktif', aktif);
    if (aktif) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', tandai, { passive: true });
addEventListener('resize', tandai);
tandai();

// Bandingkan foto sebelum dan sesudah
document.querySelectorAll('.banding').forEach(b => {
  b.querySelector('input').addEventListener('input', e => b.style.setProperty('--p', e.target.value + '%'));
});

// Perbesar gambar
const kotak = document.querySelector('.besar-gambar');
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

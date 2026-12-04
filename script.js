const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', () => {
  const opened = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(opened));
  menu.textContent = opened ? '×' : '☰';
});
document.querySelectorAll('#links a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

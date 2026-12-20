const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggle(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggle(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {if (!e.target.closest('header')) toggle(false)});
const sections = [...document.querySelectorAll('section')];
function highlight() {
  const active = sections.filter(s => s.getBoundingClientRect().top <= 140).pop();
  const id = innerHeight + scrollY >= document.body.scrollHeight - 2 ? 'visit' : active?.id || 'top';
  for (const link of nav.children) {
    if (link.hash === '#' + id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',highlight,{passive:true});
highlight();

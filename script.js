const elements = [...document.querySelectorAll('[data-en]')];
elements.forEach(el => el.dataset.fr = el.textContent);
const buttons = document.querySelectorAll('.languages button');
const description = document.querySelector('meta[name="description"]');
const french = { title:document.title, description:description.content };
const url = new URL(location.href);
function translate(lang) {
  document.documentElement.lang = lang;
  elements.forEach(el => el.textContent = el.dataset[lang]);
  buttons.forEach(btn => btn.setAttribute('aria-pressed', btn.lang === lang));
  document.title = lang === 'fr' ? french.title : 'Benoît Berenger | Software Engineering & AI Consulting and Training';
  description.content = lang === 'fr' ? french.description : 'Hands-on AI coding workshops, software architecture reviews and course design. Remote in English and French.';
}
let saved;
try { saved = localStorage.getItem('lang'); } catch {}
translate([url.searchParams.get('lang'), saved, navigator.language.slice(0,2), 'en'].find(l=>['fr','en'].includes(l)));
buttons.forEach(btn => btn.onclick = () => {
  translate(btn.lang);
  try { localStorage.setItem('lang',btn.lang); } catch {}
  const current = new URL(location.href);
  current.searchParams.set('lang',btn.lang);
  history.replaceState(null,'',current);
});
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function toggle(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.textContent = open ? '×' : '☰';
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.onclick = () => toggle(false);
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')) {toggle(false); menu.focus();}
});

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
  const catalog = document.body.classList.contains("catalog");
  document.querySelectorAll('a[href^="index.html"],a[href^="formations.html"]').forEach(a=>{ const link = new URL(a.href); link.searchParams.set("lang",lang); a.href=link.href; });
  document.title = lang === 'fr' ? french.title : catalog ? 'Benoît Berenger | Training courses' : 'Benoît Berenger | Software Engineering & AI Consulting and Training';
  description.content = lang === 'fr' ? french.description : catalog ? 'Four live courses in AI-assisted coding, testing, architecture and teaching. Available in English and French.' : 'Hands-on AI coding workshops, software architecture reviews and course design. Remote in English and French.';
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
const expand = document.getElementById('expand');
if (expand) {
  const courses = [...document.querySelectorAll('.list details')];
  function updateExpand() {
    const all = courses.every(course=>course.open);
    expand.setAttribute('aria-expanded',all);
    expand.dataset.fr = all ? 'Tout replier' : 'Tout déplier';
    expand.dataset.en = all ? 'Collapse all' : 'Expand all';
    expand.textContent = expand.dataset[document.documentElement.lang];
  }
  expand.onclick = () => {
    const open = !courses.every(course=>course.open);
    courses.forEach(course=>course.open=open);
    updateExpand();
  };
  courses.forEach(course=>course.ontoggle=updateExpand);
  function reveal() {
    const course = courses.find(el=>'#'+el.id===location.hash);
    if (course) {course.open=true; course.scrollIntoView();}
  }
  reveal();
  window.addEventListener('hashchange',reveal);
  let selected, previous;
  window.addEventListener('beforeprint',()=>{
    previous=courses.map(course=>course.open);
    courses.forEach(course=>{
      course.hidden=Boolean(selected && course!==selected);
      course.open=!course.hidden;
    });
  });
  window.addEventListener('afterprint',()=>{
    courses.forEach((course,i)=>{course.hidden=false;course.open=previous[i];});
    selected=null;
  });
  document.getElementById('print').onclick=()=>{selected=null;window.print();};
  courses.forEach(course=>course.querySelector('.print-one').onclick=()=>{
    selected=course; window.print();
  });
}

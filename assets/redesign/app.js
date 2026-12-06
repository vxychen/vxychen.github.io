const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
menu?.addEventListener('click', () => {
 const open = menu.getAttribute('aria-expanded') !== 'true';
 menu.setAttribute('aria-expanded', String(open));
 menu.textContent = open ? 'Close' : 'Menu';
 nav.classList.toggle('open', open);
});
nav?.addEventListener('click', event => {
 if (event.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='Menu'; }
});
document.addEventListener('keydown', event => {
 if(event.key === 'Escape' && nav?.classList.contains('open')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='Menu'; menu.focus(); }
});
const search = document.querySelector('#publication-search');
const filters = [...document.querySelectorAll('[data-filter]')];
let category = 'all';
function filterPublications(){
 const query = search.value.trim().toLocaleLowerCase();
 let shown = 0;
 document.querySelectorAll('[data-publication]').forEach(entry => {
  const match = (category === 'all' || entry.dataset.publication === category) && entry.textContent.toLocaleLowerCase().includes(query);
  entry.hidden = !match;
  shown += Number(match);
 });
 document.querySelectorAll('[data-category]').forEach(group => {
  const visible = [...group.children].some(child=>!child.hidden);
  group.hidden = !visible;
  document.querySelector(`[data-heading="${group.dataset.category}"]`).hidden = !visible;
 });
 document.querySelector('#publication-status').textContent = shown ? `Showing ${shown} ${shown===1?'entry':'entries'}` : 'No matching publications. Try another search or category.';
}
if(search){search.addEventListener('input',filterPublications);filters.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filterPublications();}));}

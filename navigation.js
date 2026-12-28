'use strict';
// Small, progressive-enhancement menu: links remain accessible without JavaScript.
(() => {
  const button = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!button || !nav) return;
  const mobile = matchMedia('(max-width: 900px)');
  const close = () => {button.setAttribute('aria-expanded','false');nav.classList.remove('is-open');};
  const adapt = () => {button.hidden = !mobile.matches;nav.classList.toggle('has-menu',mobile.matches);close();};
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);
  });
  nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){close();button.focus();}});
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!button.contains(e.target))close();});
  mobile.addEventListener?.('change',adapt);
  adapt();
})();

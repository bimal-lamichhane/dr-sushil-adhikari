'use strict';
const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#navigation');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'मेनु बन्द गर्नुहोस्':'मेनु खोल्नुहोस्');}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
window.addEventListener('resize',()=>{if(window.innerWidth>760)setMenu(false);});

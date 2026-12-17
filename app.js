'use strict';
const q=(sel,root=document)=>root.querySelector(sel);
const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const menu=q('.toggle'), bar=q('.bar');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
  bar.classList.toggle('open',open);
}
menu.addEventListener('click',()=>toggleMenu(!bar.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){toggleMenu(false);menu.focus()}});
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))toggleMenu(false)});
const viewer=q('#viewer'), pics=all('.pic'), big=q('#large');
let index=0;
function showPhoto(i) {
 index=(i+pics.length)%pics.length;
 const img=q('img',pics[index]);
 big.src=img.src; big.alt=img.alt;
 q('#counter').textContent=(index+1)+' / '+pics.length;
}
pics.forEach((p,i)=>p.addEventListener('click',()=>{showPhoto(i);viewer.showModal();document.body.classList.add('locked')}));
q('#prev').onclick=()=>showPhoto(index-1);
q('#next').onclick=()=>showPhoto(index+1);
q('.close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>document.body.classList.remove('locked'));
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showPhoto(index+1);if(e.key==='ArrowLeft')showPhoto(index-1)});
let downX;
big.addEventListener('touchstart',e=>downX=e.touches[0].clientX,{passive:true});
big.addEventListener('touchend',e=>{const delta=downX-e.changedTouches[0].clientX;if(Math.abs(delta)>50)showPhoto(index+Math.sign(delta))});
function chat(message){
 const url=document.body.dataset.wa+'?text='+encodeURIComponent('Здравствуйте! '+message);
 window.open(url,'_blank','noopener,noreferrer');
}
function money(n){return new Intl.NumberFormat('ru-RU').format(n)+' ₽'}

const switches=all('[data-group]'),plans=all('.plan'),treatment=q('.treatment');
switches.forEach((b,i)=>b.onclick=()=>{
 switches.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
 plans.forEach((p,j)=>p.hidden=j!==i);
 treatment.src=plans[i].dataset.photo;
 treatment.alt=plans[i].dataset.alt;
});

const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
if(menuButton&&navLinks){
 function toggleMenu(on){
  navLinks.classList.toggle('open',on);
  menuButton.setAttribute('aria-expanded',String(on));
  menuButton.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');
 }
 menuButton.onclick=()=>toggleMenu(!navLinks.classList.contains('open'));
 navLinks.onclick=()=>toggleMenu(false);
 menuButton.closest('header').onkeydown=event=>{
  if(event.key==='Escape'&&navLinks.classList.contains('open')){toggleMenu(false);menuButton.focus()}
 };
}

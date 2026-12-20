(()=>{
 const form=document.getElementById('solicitud');
 if(!form)return;
 const type=form.querySelector('select'), group=form.querySelector('.campos'), result=form.querySelector('output');
 const fields={
 pieza:['Pieza y uso','Medidas o referencia disponible','Cantidad','Código y versión para reposiciones (opcional)'],
 reparacion:['Equipo y modelo','Falla observada','Pruebas realizadas o pendientes','Referencia interna de la tienda (opcional)'],
 digital:['Servicio de interés','¿Qué necesitas resolver?','Herramientas actuales (opcional)']
 };
 const reset=()=>{result.hidden=true;result.replaceChildren()};
 function render(){
 reset(); group.replaceChildren();
 fields[type.value].forEach((label,i)=>{
 const el=document.createElement('label'),input=document.createElement('input');
 el.textContent=label;input.maxLength=180;input.required=!label.includes('opcional');input.pattern='.*\\S.*';
 if(type.value==='pieza'&&i===2){input.type='number';input.min='1';input.max='999999';input.value='1'}
 el.append(input);group.append(el);
 });
 }
 function route(){
 const key=location.hash.split(':').pop().replace(/^#/,'');
 if(Object.hasOwn(fields,key))type.value=key;
 render();form.hidden=false;
 }
 type.onchange=render;form.oninput=reset;
 form.onsubmit=e=>{
 e.preventDefault();
 const lines=['Hola, quiero consultar sobre '+type.selectedOptions[0].textContent.toLowerCase()+'.'];
 for(const el of form.querySelectorAll('select,input')){
 if(el!==type&&el.value.trim())lines.push(el.parentNode.firstChild.textContent.replace(' (opcional)','')+': '+el.value.trim());
 }
 const message=lines.join('\n'),p=document.createElement('p'),link=document.createElement('a');
 p.textContent=message;link.href='https://wa.me/34647551192?text='+encodeURIComponent(message);
 link.target='_blank';link.rel='noopener noreferrer';link.className='btn btn-primary';link.textContent='Continuar en WhatsApp';
 result.replaceChildren(p,link);result.hidden=false;link.focus();
 };
 if(!document.documentElement.hasAttribute('data-preview'))window.addEventListener('hashchange',route);
 route();
})();

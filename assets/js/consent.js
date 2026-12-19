(()=>{
const box=document.querySelector('#consent'), open=document.querySelector('#prefs');
if(!box||!open)return;
const id='G-LL37FE4YGB', key='lgtg_choice_v1', disabled='ga-disable-'+id;
const preview=document.documentElement.hasAttribute('data-preview')||location.protocol!=='https:';
const read=()=>{try{return document.cookie.split('; ').find(x=>x.startsWith(key+'='))?.split('=')[1]}catch{return undefined}};
let choice=preview?window.previewChoice:read(), loaded=false;
window[disabled]=true;
function start(){
 if(preview||loaded||choice!=='yes')return;
 loaded=true;window[disabled]=false;
 window.dataLayer=window.dataLayer||[];
 function gtag(){window.dataLayer.push(arguments)}
 window.gtag=gtag;
 gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 gtag('js',new Date());
 gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,send_page_view:true});
 const tag=document.createElement('script');
 tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(tag);
}
function display(){
 box.hidden=false;
 box.querySelector('output').textContent=choice==='yes'?'Analítica aceptada':choice==='no'?'Analítica rechazada':'Sin elegir';
}
open.onclick=()=>{display();box.querySelector('button').focus()};
function save(value){
 choice=value;box.hidden=true;
 if(preview){window.previewChoice=value;return}
 try{document.cookie=key+'='+value+'; Max-Age=15552000; Path=/; SameSite=Lax; Secure'}catch{if(value==='yes')return}
 if(value==='yes'){if(read()==='yes')start();else window[disabled]=true;return}
 window[disabled]=true;
 if(loaded&&window.gtag)window.gtag('consent','update',{analytics_storage:'denied'});
 let entries=[];try{entries=document.cookie.split('; ')}catch{}
 for(const entry of entries){
 const name=entry.split('=')[0];
 if(/^_ga(?:_|$)/.test(name))for(const suffix of ['', '; Domain=luisgtechgroup.com','; Domain='+location.hostname])
 try{document.cookie=name+'=; Max-Age=0; Path=/; Secure'+suffix}catch{}
 }
 if(loaded)location.reload();
}
box.querySelectorAll('button[data-choice]').forEach(b=>b.onclick=()=>save(b.dataset.choice));
box.querySelector('a').onclick=()=>{box.hidden=true};
if(!preview){
 window.addEventListener('pageshow',()=>{if(loaded&&read()!=='yes'){window[disabled]=true;location.reload()}});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&loaded&&read()!=='yes'){window[disabled]=true;location.reload()}});
}
if(choice==='yes')start();else if(choice!=='no'&&!document.querySelector('main.legal')&&!location.pathname.endsWith('/legal.html'))display();
})();
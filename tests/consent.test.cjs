// Run from the repository root with node --test tests/consent.test.cjs
const { test }=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=path=>fs.readFileSync(path,'utf8');
const code=read('assets/js/consent.js');
for(const page of ['index.html','servicios.html','sobre-nosotros.html','contacto.html','legal.html','legal/privacidad.html','legal/cookies.html','legal/aviso-legal.html']){
 test(page,()=>{
  const html=read(page);
  assert.equal((html.match(/src="[^"]*assets\/js\/consent\.js/g)||[]).length,1);
  assert.doesNotMatch(html,/googletagmanager\.com|google-analytics\.com|gtag\(/);
  for(const id of ['consent','prefs'])assert.equal(html.split('id="'+id+'"').length,2);
  for(const choice of ['','no','yes']){
   const scripts=[],calls=[],buttons=['no','yes'].map(value=>({dataset:{choice:value},focus(){}}));
   const panel={hidden:true,querySelector:k=>k==='button'?buttons[0]:{},querySelectorAll:()=>buttons};
   const prefs={},jar=new Map();if(choice)jar.set('lgtg_choice_v1',choice);
   const document={documentElement:{hasAttribute:()=>false},head:{append:s=>scripts.push(s.src)},
    querySelector:k=>k==='#prefs'?prefs:k==='#consent'?panel:page.startsWith('legal')?{}:null,
    addEventListener(){},createElement:()=>({}),
    get cookie(){return [...jar].map(pair=>pair.join('=')).join('; ')},
    set cookie(v){const [name,val]=v.split(';')[0].split('=');if(!val)jar.delete(name);else jar.set(name,val)}
   };
   const window={addEventListener(){},dataLayer:calls};
   const location={protocol:'https:',hostname:'www.luisgtechgroup.com',pathname:'/'+page,reload(){}};
   vm.runInNewContext(code,{document,window,location});
   assert.equal(scripts.length,Number(choice==='yes'));
   if(!choice){buttons[0].onclick();assert.equal(scripts.length,0);assert.equal(jar.get('lgtg_choice_v1'),'no')}
   prefs.onclick();buttons[1].onclick();buttons[1].onclick();
   assert.deepEqual(scripts,['https://www.googletagmanager.com/gtag/js?id=G-LL37FE4YGB']);
   assert.equal(calls.filter(x=>x[0]==='config'&&x[1]==='G-LL37FE4YGB'&&x[2].send_page_view).length,1);
   assert.equal(calls[0][2].ad_storage,'denied');
   jar.set('_ga','sample');jar.set('_ga_LL37FE4YGB','sample');jar.set('other','keep');
   buttons[0].onclick();
   assert.equal(window['ga-disable-G-LL37FE4YGB'],true);
   assert.equal(calls.at(-1)[2].analytics_storage,'denied');
   assert.equal(jar.get('lgtg_choice_v1'),'no');assert.equal(jar.get('other'),'keep');
   assert.equal(jar.size,2);
  }
 })
}
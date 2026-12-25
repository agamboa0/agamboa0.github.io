const {models,picks,known,recovered}=window.results;
const $=id=>document.getElementById(id);
let es=new URLSearchParams(location.search).get('lang')==='es',show=false;
const tr=(en,sp)=>es?sp:en;
const fmt=(v,k=0)=>v.toFixed(k).replace('.',tr('.',','));
const ink='#183242',accent='#006e71',grey='#9baaba',orange='#bd5525';
function axes(id,xTicks,yTicks,xlabel,ylabel,desc){
  const el=$(id),W=Math.max(250,el.clientWidth),H=321,l=52,r=W-20,t=13,b=269;
  const x=v=>l+(r-l)*(v-xTicks[0])/(xTicks.at(-1)-xTicks[0]);
  const y=v=>b+(t-b)*(v-yTicks[0])/(yTicks.at(-1)-yTicks[0]);
  el.setAttribute('viewBox','0 0 '+W+' '+H);
  el.setAttribute('aria-label',desc);el.replaceChildren();
  function add(tag,attrs,str){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
    if(str!==undefined)e.textContent=str;
    el.append(e);return e;
  }
  const line=(x1,y1,x2,y2,stroke='#dce5e8')=>add('line',{x1,y1,x2,y2,stroke});
  const label=(x,y,v,opts={})=>add('text',{x,y,fill:ink,'font-size':12,'text-anchor':'middle',...opts},v);
  xTicks.forEach(v=>{line(x(v),t,x(v),b);label(x(v),b+18,v)});
  yTicks.forEach(v=>{line(l,y(v),r,y(v));label(l-7,y(v)+4,v,{'text-anchor':'end'})});
  label((l+r)/2,H-8,xlabel);
  label(13,141,ylabel,{transform:'rotate(-90 13 141)'});
  const curve=(pts,color,dash='',w=2.8)=>add('polyline',{points:pts.map(([a,z])=>x(a)+','+y(z)).join(' '),fill:'none',stroke:color,'stroke-width':w,'stroke-dasharray':dash,'stroke-linejoin':'round'});
  return {x,y,curve,add,line};
}
function steps(m,max){
  return m.vs.flatMap((v,i)=>[[v,m.tops[i]],[v,m.tops[i+1]??max]]);
}
function draw(){
  const speed=tr('Shear-wave velocity, Vs (m/s)','Velocidad de onda S, Vs (m/s)'),depth=tr('Depth (m)','Profundidad (m)');
  const test=axes('synthetic',[0,250,500,750,1000],[20,16,12,8,4,0],speed,depth,tr('Synthetic recovery','Recuperación sintética')+(show?' · 700 vs 950 m/s':''));
  test.curve(steps(recovered,20),accent);
  if(show)test.curve(steps(known,20),orange,'6 4',3);
  $('reveal').textContent=show?tr('Hide reference','Ocultar referencia'):tr('Reveal known model','Revelar modelo conocido');
  $('reveal').setAttribute('aria-expanded',String(show));
  $('truth').hidden=$('ref').hidden=!show;
}
function language(value){
  es=value;const lang=es?'es':'en';
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-en]').forEach(node=>node.textContent=node.dataset[lang]);
  for(const key of ['en','es'])$(key).setAttribute('aria-pressed',String(key===lang));
  $('back').href=$('return').href='../index.html?lang='+lang+'#projects';
  $('return').textContent=tr('Back to projects','Volver a proyectos');
  if(location.protocol!=='file:'){
    const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
  }
  draw();
}
$('en').onclick=()=>language(false);$('es').onclick=()=>language(true);
$('reveal').onclick=()=>{show=!show;draw()};
window.addEventListener('resize',draw);
language(es);

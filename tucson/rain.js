const data=window.tucson, $=id=>document.getElementById(id);
let es=false,level='0.2';
const tr=(a,b)=>es?b:a;
const num=(n,d=0)=>n.toLocaleString(es?'de-DE':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=x=>num(100*x,1)+tr('%',' %');
function detection(){
  const rows=data.scores[level], wet=rows[0][0]+rows[0][1];
  $('metric').textContent='KTUS · '+num(wet)+tr(' intervals ≥ ',' intervalos ≥ ')+num(+level,1)+' mm / 30 min';
  document.querySelectorAll('.controls button').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.value===level));
    b.textContent=num(Number(b.value),1);
  });
  $('counts').replaceChildren();$('bars').replaceChildren();
  for(const [i,name] of ['IMERG','CMORPH'].entries()){
    const [hit,miss,alarm]=rows[i],row=$('counts').insertRow();
    const heading=document.createElement('th');heading.scope='row';heading.textContent=name;row.append(heading);
    for(const v of [hit,miss,alarm])row.insertCell().textContent=num(v);
    const box=document.createElement('div');box.className=i?'blue':'orange';
    const h=document.createElement('h3');h.textContent=name;box.append(h);
    for(const [title,ratio] of [[tr('Rainy gauge intervals detected','Intervalos lluviosos detectados'),hit/wet],[tr('False alarms among detections','Falsas alarmas entre detecciones'),alarm/(hit+alarm)]]){
      const p=document.createElement('p'),b=document.createElement('b');
      b.textContent=pct(ratio);p.append(title+' ',b);
      const bar=document.createElement('div');bar.className='track';const fill=document.createElement('div');fill.style.width=100*ratio+'%';bar.append(fill);box.append(p,bar);
    }
    $('bars').append(box);
  }
  const lead=rows[0][0]>rows[1][0]?'IMERG':'CMORPH';
  $('note').textContent=lead+tr(' detected ',' detectó ')+num(Math.abs(rows[0][0]-rows[1][0]))+tr(' more rainy half-hours than ',' medias horas lluviosas más que ')+(lead==='IMERG'?'CMORPH':'IMERG')+tr(' at this threshold.',' con este umbral.');
}
function monthly(){
  const m=+$('month').value;
  $('monthly').textContent=['KTUS','IMERG','CMORPH'].map((s,i)=>s+' '+num(data.monthly[m][i],1)+' mm').join('   ·   ')+'   /   '+data.months[m]+tr(' months included',' meses incluidos');
}
function quantile(){
  const d=+$('dur').value,r=+$('period').value,v=data.idf[d][r];
  $('estimate').textContent=d+' min   ·   '+num(v,2)+' mm/h   →   '+num(v*d/60,1)+' mm '+tr('in ','en ')+d+' min';
  $('chance').textContent=tr('Under the fitted model, the annual maximum for this duration has a ','Según el ajuste, el máximo anual para esta duración tiene una probabilidad del ')+pct(1/r)+tr(' chance of exceeding that intensity in any given year.',' de superar esa intensidad en un año cualquiera.');
}
function options(id,entries,defaultValue){
  const previous=$(id).value;
  $(id).replaceChildren(...entries.map(([v,s])=>new Option(s,String(v))));
  $(id).value=previous||defaultValue;
}
function language(lang){
  es=lang==='es';document.documentElement.lang=lang;
  document.title=tr('Tucson · Satellite rainfall','Tucson · Precipitación satelital')+' | Alejandro Gamboa Ortiz';
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
  for(const k of ['en','es'])$(k).setAttribute('aria-pressed',String(k===lang));
  $('back').href=$('return').href='../index.html?lang='+lang+'#projects';
  $('return').textContent=tr('Back to projects','Volver a proyectos');
  options('month',data.monthly.map((_,i)=>[i,new Intl.DateTimeFormat(lang,{month:'long'}).format(new Date(2024,i,1))]),'7');
  options('dur',Object.keys(data.idf).map(k=>[k,k+' min']),'15');
  options('period',[2,5,10,25].map(k=>[k,k+tr(' years',' años')]),'25');
  if(location.protocol!=='file:'){
    const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
  }
  monthly();detection();quantile();
}
for(const key of ['es','en'])$(key).onclick=()=>language(key);
document.querySelectorAll('.controls button').forEach(b=>b.onclick=()=>{level=b.value;detection()});
$('month').onchange=monthly;
$('dur').onchange=$('period').onchange=quantile;
language(new URLSearchParams(location.search).get('lang')==='es'?'es':'en');


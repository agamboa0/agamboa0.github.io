const $=id=>document.getElementById(id);
const langFromURL=()=>new URLSearchParams(location.search).get('lang')==='es'?'es':'en';
let lang=langFromURL(),active=10;
function render(){
  const es=lang==='es',fmt=v=>v.toFixed(2).replace('.',es?',':'.');
  const [w,g]=window.ertMetrics[active];
  const summary='λ = '+active+'   ·   RMS   ·   Wenner '+fmt(w)+' %   ·   '+(es?'Gradiente':'Gradient')+' '+fmt(g)+' %';
  $('metric').textContent=summary;
  $('fit-title').textContent=summary;
  document.querySelectorAll('.controls button').forEach(b=>b.setAttribute('aria-pressed',String(+b.value===active)));
  for(const [id,file] of [['model','model'],['response','fit']]){
    const url=file+'-'+active+'.png';
    $(id).src=$(id).parentElement.href=url;
    $(id).alt=(id==='model'?(es?'Secciones de resistividad':'Resistivity sections'):(es?'Ajuste de resistividad aparente':'Apparent resistivity fit'))+' · '+summary;
  }
  $('scores').replaceChildren();
  for(const [k,values] of Object.entries(window.ertMetrics)){
    const row=document.createElement('tr');
    if(+k===active)row.className='selected';
    [k,...values.map(fmt)].forEach((v,i)=>{
      const cell=document.createElement(i?'td':'th');
      if(!i)cell.scope='row';
      cell.textContent=v;row.append(cell);
    });
    $('scores').append(row);
  }
}
function language(value){
  lang=value;document.documentElement.lang=lang;
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
  for(const key of ['en','es'])$(key).setAttribute('aria-pressed',String(key===lang));
  $('return').textContent=lang==='es'?'Volver a proyectos':'Back to projects';
  $('back').href=$('return').href='../index.html?lang='+lang+'#projects';
  if(location.protocol!=='file:'){
    const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
  }
  render();
}
document.querySelectorAll('.controls button').forEach(b=>b.onclick=()=>{active=+b.value;render()});
for(const key of ['es','en'])$(key).onclick=()=>language(key);
language(lang);

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

class Element {
  constructor(tag='div') { this.tag=tag; this.children=[]; this.attrs={}; this.dataset={}; this.events={}; this.className=''; this.textContent=''; this.open=false; this.classList={toggle:()=>{}}; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children=[...items]; }
  setAttribute(name,value) { this.attrs[name]=value; }
  addEventListener(name,callback) { this.events[name]=callback; }
  showModal() { this.open=true; }
  close() { this.open=false; if(this.events.close)this.events.close(); }
  click() { if(this.events.click)this.events.click({target:this}); }
}
const grid=new Element(), dialog=new Element('dialog'), detail=new Element(), close=new Element('button'), cv=new Element('a');
const language=['en','es'].map(lang=>{const e=new Element('button');e.dataset.lang=lang;return e});
const filters=['all','geophysics','water'].map(filter=>{const e=new Element('button');e.dataset.filter=filter;return e});
const staticText=['heroOne','heroTwo','projectsTitle','navContact','contactButton','contactIntro','heroIntro','aboutText2'].map(key=>{const e=new Element();e.dataset.i18n=key;return e});
const staticAria=['navLabel','filterLabel'].map(key=>{const e=new Element();e.dataset.aria=key;return e});
const portrait=new Element('img');portrait.dataset.alt='portraitAlt';
const singles={'#project-grid':grid,'#case-dialog':dialog,'#case-content':detail,'.dialog-close':close,'#cv-link':cv};
const lists={'[data-lang]':language,'[data-filter]':filters,'[data-i18n]':staticText,'[data-aria]':staticAria,'[data-alt]':[portrait]};
const storage={};
const labLink=()=>grid.children.find(c=>c.children[1].children[3].tag==='a')?.children[1].children[3];
const ctx=vm.createContext({
  URL,URLSearchParams,location:{href:'https://agamboa0.github.io/',search:''},
  history:{replaceState(_state,_title,url){ctx.location.href=url.toString();ctx.location.search=url.search}},
  localStorage:{getItem:key=>storage[key]||null,setItem:(key,value)=>{storage[key]=value}},
  document:{documentElement:new Element('html'),querySelector:s=>singles[s],querySelectorAll:s=>lists[s]||[],createElement:tag=>new Element(tag)}
});
vm.runInContext(fs.readFileSync('content.js','utf8')+'\n;globalThis.allContent=CONTENT;',ctx);
vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);
assert.equal(grid.children.length,5,'all five projects shown');
assert.equal(labLink().href,'masw-lab/index.html?lang=en');
assert.ok(fs.existsSync('masw-lab/index.html'));
assert.equal(ctx.document.documentElement.lang,'en');
assert.equal(cv.href,'assets/CV_EN.pdf');
assert.equal(portrait.attrs.alt,'Illustrated portrait of Alejandro Gamboa Ortiz');
assert.match(staticText[6].textContent,/AI-assisted scientific computing/);
assert.match(staticText[7].textContent,/artificial intelligence, machine learning/);
language[1].click();
assert.equal(ctx.document.documentElement.lang,'es');
assert.equal(cv.href,'assets/CV_ES.pdf');
assert.equal(portrait.attrs.alt,'Retrato ilustrado de Alejandro Gamboa Ortiz');
assert.equal(storage['ago-portfolio-language'],'es');
assert.equal(staticText[2].textContent,'Proyectos');
assert.equal(staticText[3].textContent,'Contacto');
assert.equal(staticText[4].textContent,'Hablemos');
assert.match(staticText[6].textContent,/computación científica asistida por IA/);
assert.match(staticText[7].textContent,/inteligencia artificial, el aprendizaje automático/);
filters[1].click();assert.equal(grid.children.length,2,'geophysics filter');
assert.equal(labLink().href,'masw-lab/index.html?lang=es');
assert.equal(labLink().tag,'a');
filters[2].click();assert.equal(grid.children.length,3,'hydrology filter');
assert.ok(grid.children.some(c=>c.children[1].children[3].href==='biloxi/index.html?lang=es'));
assert.ok(grid.children.some(c=>c.children[1].children[3].href==='watershed-response/index.html?lang=es'));
filters[0].click();assert.equal(grid.children.length,5,'all projects restored');
assert.equal(grid.children[1].children[1].children[3].href,'ert/index.html?lang=es');
assert.equal(grid.children[2].children[1].children[3].href,'tucson/index.html?lang=es');
for (const [lang,content] of Object.entries(ctx.allContent)) {
  assert.equal(content.projects.length,5);
  const biloxi=content.projects.find(project=>project.id==='biloxi');
  const tucson=content.projects.find(project=>project.id==='tucson');
  assert.equal(biloxi.demo,'biloxi/index.html');
  assert.equal(tucson.demo,'tucson/index.html');
  const watershed=content.projects.find(project=>project.id==='watershed-response');
  assert.equal(watershed.demo,'watershed-response/index.html');
  assert.ok(fs.existsSync(watershed.thumb));
  assert.match(biloxi.summary,/modelo|model/i);
  for(const project of content.projects){
    if(project.demo){assert.ok(fs.existsSync(project.thumb)&&fs.existsSync(project.demo));continue;}
    assert.ok(project.question&&project.approach&&project.result&&project.limit,`${lang}/${project.id} content`);
    for(const asset of [project.thumb,...project.figures.map(figure=>figure[0])]) assert.ok(fs.existsSync(path.join('.',asset)),asset);
  }
}
const biloxiPage=fs.readFileSync('biloxi/index.html','utf8');
assert.ok(biloxiPage.includes('data-en=')&&biloxiPage.includes('data-es='));
assert.match(biloxiPage,/Rainfall–runoff modeling and model evaluation/);
for(const asset of ['biloxi-basin.png','biloxi-rainfall-products.png','biloxi-event-response.png','biloxi-observed-simulated.png','biloxi-five-model-fdc.png','biloxi-five-model-tradeoffs.png','biloxi-seasonal-low-flow.png','biloxi-ml-error-diagnostic.png']){
  assert.ok(biloxiPage.includes(`../assets/${asset}`),asset);
  assert.ok(fs.existsSync(`assets/${asset}`),asset);
}
assert.ok(biloxiPage.includes('../assets/biloxi-seasonal-low-flow.png'));
assert.equal((biloxiPage.match(/<figure>/g)||[]).length,9);
assert.ok(fs.existsSync('assets/biloxi-seasonal-low-flow.png'));
const tucsonPage=fs.readFileSync('tucson/index.html','utf8');
assert.ok(tucsonPage.includes('data-en=')&&tucsonPage.includes('data-es='));
assert.match(tucsonPage,/Sub-hourly rainfall analysis and satellite evaluation/);
for(const asset of ['coverage.png','spatial_audit.png','month.png','daily_comparison.png','idf_uncertainty.png']){
  assert.ok(tucsonPage.includes(`src="${asset}"`),asset);
  assert.ok(fs.existsSync(`tucson/${asset}`),asset);
}
assert.equal((tucsonPage.match(/<figure/g)||[]).length,5);
const watershedPage=fs.readFileSync('watershed-response/index.html','utf8');
assert.ok(watershedPage.includes('data-en=')&&watershedPage.includes('data-es='));
assert.equal((watershedPage.match(/<figure>/g)||[]).length,6);
assert.ok(watershedPage.includes('href="../tucson/rain.css"'));
assert.ok(watershedPage.includes('href="watershed.css"'));
assert.ok(watershedPage.includes('src="page.js"'));
assert.ok(!watershedPage.includes('Local review only'));
assert.equal((watershedPage.match(/data-en=/g)||[]).length,(watershedPage.match(/data-es=/g)||[]).length);
for(const name of ['01_basin_drainage','02_aet_balance','03_seasonal_cycle','04_event_hydrographs','05_event_controls','06_soil_states']){
  assert.ok(fs.existsSync('watershed-response/figures/'+name+'.png'),name);
  assert.ok(watershedPage.includes('figures/'+name+'.png'),name);
}
for(const lang of ['ES','EN'])assert.ok(fs.existsSync(`assets/CV_${lang}.pdf`));
assert.ok(fs.existsSync('assets/alejandro-watercolor.webp'));
assert.ok(fs.statSync('assets/github-avatar.jpg').size<1000000);
const html=fs.readFileSync('index.html','utf8');
assert.ok(html.includes('href="mailto:agamboao@unal.edu.co"'));
assert.ok(html.includes('id="contact"'));
assert.ok(fs.readFileSync('styles.css','utf8').includes('text-align:justify'));

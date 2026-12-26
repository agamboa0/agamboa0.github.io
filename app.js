(() => {
  const query = new URLSearchParams(location.search);
  let saved;
  try { saved = localStorage.getItem('ago-portfolio-language'); } catch (_) {}
  let lang = ['es','en'].includes(query.get('lang')) ? query.get('lang') : (['es','en'].includes(saved) ? saved : 'en');
  let filter = 'all';
  let currentId = null;
  const grid = document.querySelector('#project-grid');
  const dialog = document.querySelector('#case-dialog');
  const caseContent = document.querySelector('#case-content');
  const textNode = (tag, text, className) => { const el = document.createElement(tag); if(className) el.className = className; el.textContent = text; return el; };
  const paragraph = (title, value) => { const section=document.createElement('section'); section.append(textNode('h3',title),textNode('p',value)); return section; };
  function renderProjects(){
    const t=CONTENT[lang]; grid.replaceChildren();
    t.projects.filter(p=>filter==='all'||p.category===filter).forEach(p=>{
      const card=document.createElement('article');card.className='project-card';
      const visual=document.createElement('div');visual.className='project-image';
      const img=document.createElement('img');img.src=p.thumb;img.alt=p.alt;img.loading='lazy';visual.append(img);
      const body=document.createElement('div');body.className='card-body';
      const button=textNode(p.demo?'a':'button',p.demo?(p.action||t.labOpen):t.open);
      if(p.demo) button.href=p.demo+'?lang='+lang;
      else {button.type='button';button.setAttribute('aria-label',t.open+': '+p.title);button.addEventListener('click',()=>openCase(p.id));}
      body.append(textNode('span',p.label,'card-category'),textNode('h3',p.title),textNode('p',p.summary),button);card.append(visual,body);grid.append(card);
    });
  }
  function renderCase(id){
    const t=CONTENT[lang],p=t.projects.find(item=>item.id===id);if(!p)return;
    const head=document.createElement('header');head.className='case-header';
    const heading=textNode('h2',p.title);heading.id='case-title';head.append(textNode('div',p.label,'card-category'),heading,textNode('p',p.summary));
    const gridTop=document.createElement('div');gridTop.className='case-grid';gridTop.append(paragraph(t.question,p.question),paragraph(t.approach,p.approach));
    const gridResult=document.createElement('div');gridResult.className='case-grid';gridResult.append(paragraph(t.result,p.result),paragraph(t.scope,p.limit));
    const figures=document.createElement('section');figures.className='case-figures';figures.append(textNode('h3',t.figures));
    p.figures.forEach(([src,caption])=>{const fig=document.createElement('figure'),img=document.createElement('img');img.src=src;img.alt=caption;img.loading='lazy';fig.append(img,textNode('figcaption',caption));figures.append(fig);});
    const tags=document.createElement('div');tags.className='tags';tags.setAttribute('aria-label',t.tools);p.tags.forEach(tag=>tags.append(textNode('span',tag)));
    caseContent.replaceChildren(head,gridTop,gridResult,figures,tags);
  }
  function openCase(id){currentId=id;renderCase(id);dialog.showModal();}
  function render(){
    const t=CONTENT[lang];document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t[el.dataset.i18n]});
    document.querySelectorAll('[data-aria]').forEach(el=>el.setAttribute('aria-label',t[el.dataset.aria]));
    document.querySelectorAll('[data-alt]').forEach(el=>el.setAttribute('alt',t[el.dataset.alt]));
    document.querySelectorAll('[data-lang]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang)));
    document.querySelector('#cv-link').href=`assets/CV_${lang.toUpperCase()}.pdf`;
    renderProjects();if(currentId&&dialog.open)renderCase(currentId);
  }
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{lang=button.dataset.lang;try{localStorage.setItem('ago-portfolio-language',lang)}catch(_){}const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);render();}));
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderProjects();}));
  document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{currentId=null});
  render();
})();

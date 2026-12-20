'use strict';const $=id=>document.getElementById(id),papers=window.PAPERS||[],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const reduced=matchMedia('(prefers-reduced-motion: reduce)');const activeThemes=new Set();let toastTimer,firstOnly=false,publicationView="all";const state=new Map();const dkey=p=>p.date||String(p.year);
const authorTokens=p=>(p.authors||'').split(',').map(s=>s.trim());
const isMine=s=>s.replace(/[*†]/g,'').trim()==='Yunfan Ye';
const isFirst=p=>{
  const names=authorTokens(p);
  return isMine(names[0])||names.some(n=>isMine(n)&&n.includes('*'));
};
const isLead=p=>isFirst(p)||authorTokens(p).some(n=>isMine(n)&&n.includes('†'));
const sorted=[...papers].sort((a,b)=>{
  // Preserve reverse chronological order, except for the requested 2023 grouping.
  if(Number(a.year)===2023&&Number(b.year)===2023){
    const priority=Number(isFirst(b))-Number(isFirst(a));
    if(priority)return priority;
  }
  const x=dkey(a),y=dkey(b);
  return x<y?1:x>y?-1:0;
});
const safeUrl=u=>/^https?:\/\//i.test(u)?esc(u):'#';const link=(name,u)=>`<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${esc(name)} <span aria-hidden="true">↗</span></a>`;
function notify(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),1700)}async function copy(text){try{await navigator.clipboard.writeText(text);return true}catch{const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();return ok}}
// A research theme is a direct entry into the corresponding publications.
const themeButtons=[...document.querySelectorAll('.theme')];
const viewButtons=[...document.querySelectorAll('[data-view]')];
function syncThemes(){
  themeButtons.forEach(b=>b.setAttribute('aria-pressed',String(activeThemes.has(b.dataset.theme))));
}
function setView(view){
  publicationView=view;
  viewButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
}
function resetAuthor(){
  firstOnly=false;
  $('first-toggle').setAttribute('aria-pressed','false');
}
function setTheme(key,jump=false){
  const wasActive=activeThemes.has(key);
  activeThemes.clear();
  if(!wasActive)activeThemes.add(key);
  syncThemes();
  if(jump){
    setView('all');resetAuthor();$('search').value='';
  }
  render();
  if(jump)$('papers').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
}
themeButtons.forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.theme,true)));
viewButtons.forEach(b=>b.addEventListener('click',()=>{
  setView(b.dataset.view);
  // Choosing All explicitly clears the theme filter as well.
  if(publicationView==='all'){activeThemes.clear();syncThemes()}
  render();
}));
$('theme-filters').addEventListener('click',e=>{
  const b=e.target.closest('[data-clear-theme]');if(b)setTheme(b.dataset.clearTheme);
});
function media(p){if(p.comparison){return `<div><div class="compare" style="--split:${state.get(p.id+'-split')??52}%"><img src="${esc(p.comparison.input)}" alt="Input image from DiffusionEdge paper" loading="lazy"><img class="after" src="${esc(p.comparison.output)}" alt="DiffusionEdge prediction from paper" loading="lazy"><div class="split"></div><div class="handle">‹ ›</div><span class="label left">INPUT</span><span class="label right">OURS</span><input type="range" min="0" max="100" value="${state.get(p.id+'-split')??52}" data-compare="${esc(p.id)}" aria-label="Compare input image and DiffusionEdge prediction"></div><div class="compare-caption"><span>Drag to compare · paper crop</span><button data-figure="${esc(p.id)}">Full figure ↗</button></div></div>`}if(p.motion&&p.motion.src&&p.image){const poster=esc(p.cover||p.image);return `<div class="media motion">${p.motion.type==='gif'?`<img src="${esc(p.motion.src)}" alt="${esc(p.short)} animated research demo" loading="lazy">`:`<video muted loop playsinline controls preload="metadata" poster="${poster}" src="${esc(p.motion.src)}" aria-label="${esc(p.short)} research demo video"></video>`}</div>`}if(p.image){return `<button class="media" data-figure="${esc(p.id)}" aria-label="View full research figure for ${esc(p.short)}"><img loading="lazy" src="${esc(p.cover||p.image)}" alt="${esc(p.short)} research figure"><span class="expand" aria-hidden="true">↗</span></button>`}return `<div class="media missing"><span class="short">${esc(p.short)}</span><small>MEDIA TO BE ADDED</small></div>`}
function bib(p){return p.bibtex||`@misc{${p.id}${p.year},\n  title = {${p.title}},\n  author = {${p.authors.replace(/[*†]/g,'').split(', ').join(' and ')}},\n  year = {${p.year}},\n  note = {${p.venue}}\n}`};function detail(p){const s=state.get(p.id);if(!s)return '';return s==='abstract'?`<div class="detail" id="detail-${p.id}"><p>${esc(p.abstract||p.desc)}</p>${!p.abstract?'<small>Research summary · full abstract to be added.</small>':''}</div>`:`<div class="detail" id="detail-${p.id}">${p.bibtex?'':'<small>Draft BibTeX from existing metadata · verify before citing.</small>'}<pre>${esc(bib(p))}</pre><button data-copy-bib="${p.id}">Copy BibTeX</button></div>`};function row(p){
  const s=state.get(p.id);
  const id=esc(p.id);
  const disclosure=(kind,label)=>`<button type="button" data-detail="${id}" data-kind="${kind}" aria-controls="detail-slot-${id}" aria-expanded="${s===kind}">${label} ${s===kind?'−':'+'}</button>`;
  return `<article class="paper${p.selected?' is-selected':''}" id="paper-${id}">
    ${media(p)}
    <div class="paper-info">
      <div class="meta">${esc(p.venue)} · ${p.year}</div>
      <h3>${p.links?.Paper||p.links?.Preprint?`<a href="${safeUrl(p.links.Paper||p.links.Preprint)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>`:esc(p.title)}</h3>
      <div class="authors">${esc(p.authors).replaceAll('Yunfan Ye','<strong>Yunfan Ye</strong>')}</div>
      ${p.desc?`<p class="description">${esc(p.desc)}</p>`:''}
      <div class="resources">${Object.entries(p.links||{}).map(([n,u])=>link(n,u)).join('')}${p.abstract?disclosure('abstract','Abstract'):''}${p.bibtex?disclosure('bibtex','BibTeX'):''}</div>
      ${p.abstract||p.bibtex?`<div class="detail-slot" id="detail-slot-${id}">${detail(p)}</div>`:''}
    </div>
  </article>`;
}
// Video demos are silent loops and play only while visible; native controls
// remain available, including when the visitor prefers reduced motion.
let videoObserver;
const visibleVideos=new Set();
function playVideo(v){
  if(!reduced.matches&&!document.hidden&&v.isConnected)v.play().catch(()=>{});
}
function bindVideos(){
  if(videoObserver)videoObserver.disconnect();
  visibleVideos.clear();
  const videos=document.querySelectorAll('.motion video');
  if(!('IntersectionObserver' in window))return;
  videoObserver=new IntersectionObserver(entries=>{
    for(const {target:v,isIntersecting,intersectionRatio} of entries){
      if(isIntersecting&&intersectionRatio>=0.35){
        visibleVideos.add(v);playVideo(v);
      }else{
        visibleVideos.delete(v);v.pause();
      }
    }
  },{threshold:[0,0.35]});
  videos.forEach(v=>videoObserver.observe(v));
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)visibleVideos.forEach(v=>v.pause());
  else visibleVideos.forEach(playVideo);
});
if(reduced.addEventListener)reduced.addEventListener('change',()=>{
  if(reduced.matches)visibleVideos.forEach(v=>v.pause());
  else visibleVideos.forEach(playVideo);
});
function render(){
  const q=$('search').value.trim().toLowerCase();
  const pool=sorted.filter(p=>(!activeThemes.size||activeThemes.has(p.theme))&&
    (publicationView!=='selected'||(p.selected&&isLead(p))));
  const searched=pool.filter(p=>[p.title,p.authors,p.venue,p.year,p.desc,p.short].join(' ').toLowerCase().includes(q));
  const list=searched.filter(p=>!firstOnly||isLead(p));
  $('first-count').textContent=searched.filter(isLead).length;
  const chips=$('theme-filters');
  if(activeThemes.size){
    chips.hidden=false;
    chips.innerHTML=[...activeThemes].map(k=>{
      const b=themeButtons.find(button=>button.dataset.theme===k);
      const nm=esc(b.querySelector('strong').textContent);
      const n=sorted.filter(p=>p.theme===k).length;
      return `<button class="theme-filter" type="button" data-clear-theme="${esc(k)}" aria-label="Remove ${nm} filter">${nm} <span>· ${n}</span> ×</button>`;
    }).join('');
  }else{chips.hidden=true;chips.innerHTML=''}
  // Stop detached video elements immediately when the list is filtered.
  document.querySelectorAll('.motion video').forEach(v=>v.pause());
  $('paper-list').innerHTML=list.length?list.map(row).join(''):'<p class="no-results">No matching publications. Try another keyword or filter.</p>';
  $('paper-status').textContent=`${list.length} publication${list.length===1?'':'s'} shown`;
  bindVideos();
}
$('search').addEventListener('input',render);
$('first-toggle').addEventListener('click',()=>{
  firstOnly=!firstOnly;$('first-toggle').setAttribute('aria-pressed',String(firstOnly));render();
});
let figureTrigger;function openFigure(id,b){const p=papers.find(p=>p.id===id);if(!p?.image)return;figureTrigger=b;$('figure-title').textContent=p.short;$('figure-image').src=p.image;$('figure-image').alt=p.title+' — full original research figure';$('figure-dialog').showModal();$('close-dialog').focus()}$('close-dialog').addEventListener('click',()=>$('figure-dialog').close());$('figure-dialog').addEventListener('click',e=>{if(e.target===$('figure-dialog'))$('figure-dialog').close()});$('figure-dialog').addEventListener('close',()=>figureTrigger?.focus());
function jumpPaper(id){
  if(!papers.some(p=>p.id===id))return;
  $('search').value='';resetAuthor();setView('all');activeThemes.clear();syncThemes();
  render();
  requestAnimationFrame(()=>{
    const el=$('paper-'+id);if(el){el.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});history.replaceState(null,'','#paper-'+id)}
  });
}
document.addEventListener('click',async e=>{const b=e.target.closest('button,a');if(!b)return;if(b.dataset.jump){e.preventDefault();jumpPaper(b.dataset.jump)}if(b.dataset.figure)openFigure(b.dataset.figure,b);if(b.dataset.detail){const p=papers.find(p=>p.id===b.dataset.detail);const kind=b.dataset.kind;state.set(p.id,state.get(p.id)===kind?'':kind);const article=b.closest('.paper');article.querySelector('.detail-slot').innerHTML=detail(p);article.querySelectorAll('[data-kind]').forEach(btn=>{const open=state.get(p.id)===btn.dataset.kind;btn.setAttribute('aria-expanded',String(open));btn.textContent=(btn.dataset.kind==='abstract'?(p.abstract?'Abstract':'Summary'):'BibTeX')+(open?' −':' +')})}if(b.dataset.copyBib){const p=papers.find(p=>p.id===b.dataset.copyBib);notify(await copy(bib(p))?'BibTeX copied':'Copy unavailable; select the text manually.')}});document.addEventListener('input',e=>{if(e.target.dataset.compare){e.target.closest('.compare').style.setProperty('--split',e.target.value+'%');state.set(e.target.dataset.compare+'-split',e.target.value)}});
const nav=[...document.querySelectorAll('nav a')],sections=['about','teaching','papers'].map($);let ticking=false;function updateNav(){const threshold=document.querySelector('.header').offsetHeight+85;let idx=0;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=threshold)idx=i});if(window.scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-5)idx=sections.length-1;nav.forEach((a,i)=>{a.classList.toggle('active',idx===i);if(idx===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});const a=nav[idx];const indicator=document.querySelector('.indicator');indicator.style.width=a.offsetWidth+'px';indicator.style.transform=`translateX(${a.offsetLeft}px)`;const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress').style.width=(max?Math.max(0,Math.min(100,scrollY/max*100)):0)+'%';ticking=false}function schedule(){if(!ticking){ticking=true;requestAnimationFrame(updateNav)}}window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);render();updateNav();if(location.hash.startsWith('#paper-'))jumpPaper(location.hash.slice(7));

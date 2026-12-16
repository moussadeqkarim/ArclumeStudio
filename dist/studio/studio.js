import {projects,categories,industries} from './projects.js';
const $ = selector => document.querySelector(selector);
const deck = $('#deck'), grid = $('#grid'), modal = $('#project'), menu = $('#mobile');
const industry = $('select'), filters = $('#filters');
const booking = window.ARCLUME_CONFIG.calendlyUrl;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width:700px)');
const catalog = [...projects].sort((a,b)=>a.order-b.order);
const featured = catalog.filter(p=>p.featured).sort((a,b)=>a.featured-b.featured);
const find = id => catalog.find(p=>p.id===id);
const route = p => '?project='+encodeURIComponent(p.slug);
const categoryParam = new URLSearchParams(location.search).get('category');
let active = categories.find(name=>name.toLowerCase()===categoryParam)||'All', center = 2;

document.querySelectorAll('.start').forEach(a=>a.href=booking);
$('#menu').onclick=()=>menu.showModal();
menu.onclick=e=>{if(e.target.closest('a,button'))menu.close()};

// Campaign type stays separate from the photography.
const graphics = {
 citrus:'<strong>Aranciata<br>Italiana</strong>',pace:'<b>PACE</b>',shoe:'<b>OFF<br>TRACK</b>',
 olive:'<span>Rivermere°</span>',plip:'<b>plip</b>',
 villa:'<span>Casa Vara</span><strong>Contemporary<br>homes for<br>modern living</strong>',
 growth:'<strong>Search<br>trends</strong><small>Demo data</small>',
};
function artwork(p,mode='tile'){
 const el=document.createElement('div');
 el.className='art '+p.id+' '+mode+(p.shopTheme?' storefront':'');
 const stem=p.mediaType==='video'?p.poster:p.image;
 if(stem && p.id!=='growth'){
   const img=new Image();
   img.alt=p.alt; img.width=p.width||1254; img.height=p.height||1254;
   img.loading=mode==='tile'?'lazy':'eager';
   img.sizes=mode==='large'?'95vw':mode==='cover'?'35vw':'(max-width:700px) 52vw, 25vw';
   if(p.shopTheme)img.sizes=mode==='large'?'1024px':'(max-width:1000px) 50vw, 34vw';
   img.srcset='media/'+stem+'-480.webp 480w, media/'+stem+'.webp '+img.width+'w';
   img.src='media/'+stem+'.webp';
   img.style.objectPosition=p.shopTheme?'center top':p.position||'center';
   el.append(img);
 }else{
   el.innerHTML='<svg viewBox="0 0 300 300" role="img" aria-label="'+p.alt+'">'+Array.from({length:14},(_,i)=>'<path d="M-10 '+(211+17*i)+' C90 '+(190+18*i)+' 170 '+(72+13*i)+' 310 '+(65+14*i)+'" fill="none" stroke="black" stroke-width="6"/>').join('')+'</svg>';
 }
 if(graphics[p.id] && !(mode!=='tile' && p.id==='villa'))el.insertAdjacentHTML('beforeend',graphics[p.id]);
 return el;
}
function populateDeck(){
 featured.forEach((p,i)=>{
   const a=document.createElement('a');
   a.href=route(p); a.setAttribute('aria-label','View '+p.title);
   a.append(artwork(p,'cover')); a.draggable=false;
   a.onclick=e=>{
     if(e.ctrlKey||e.metaKey)return;
     e.preventDefault();
     if(dragged && e.detail)return;
     const offset=Number(a.dataset.slot);
     if(offset)rotate(offset);else openProject(p);
   };
   deck.append(a);
 });
 rotate(0);
}
function rotate(delta,focus=false){
 const n=featured.length;
 center=(center+delta+n)%n;
 [...deck.children].forEach((a,i)=>{
   const slot=(i-center+n+2)%n-2;
   a.hidden=Math.abs(slot)>2;
   a.dataset.slot=slot; a.tabIndex=slot===0?0:-1;
   a.setAttribute('aria-label',(slot?'Feature ':'View ')+featured[i].title);
 });
 if(focus)deck.children[center].focus({preventScroll:true});
}
let startX,dragged=false;
deck.onpointerdown=e=>{startX=e.clientX;dragged=false};
deck.onpointercancel=()=>startX=null;
deck.onpointerup=e=>{
 if(startX!=null && Math.abs(e.clientX-startX)>32){
   dragged=true;rotate(Math.sign(startX-e.clientX));
 }
 startX=null;
};
deck.onkeydown=e=>{
 dragged=false;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowRight'?1:-1,true)}
};
populateDeck();

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)entry.target.pause();
}));
function player(p,preview){
 const v=document.createElement('video');
 v.playsInline=true;v.muted=true;v.controls=!preview;v.loop=preview||Boolean(p.loop && !reduced.matches);v.preload='none';
 v.poster='media/'+p.poster+'.webp';v.setAttribute('aria-label',p.title);
 for(const file of p.video){
   const source=document.createElement('source');source.src='video/'+file;v.append(source);
 }
 if(p.captions){const track=document.createElement('track');track.src='video/'+p.captions;track.kind='captions';track.srclang='en';track.label='English';v.append(track)}
 observer.observe(v);return v;
}
function clearMedia(root){
 root.querySelectorAll('video').forEach(v=>{v.pause();observer.unobserve(v)});
 root.replaceChildren();
}
function card(p){
 const a=document.createElement('a');a.href=route(p);a.className='card';
 a.setAttribute('aria-label',p.title+' — '+p.category.join(', '));
 if(!p.shopTheme && !p.printAd) a.style.flexGrow=p.ratio;
 a.append(artwork(p));
 if(p.mediaType==='video'){
   let v,timer;
   a.onpointerenter=e=>{if(e.pointerType!=='mouse'||reduced.matches||navigator.connection?.saveData)return;
     timer=setTimeout(()=>{
       if(!a.isConnected||!a.matches(':hover')||modal.open&&!modal.contains(a))return;
       if(!v){v=player(p,true);a.append(v)}
       v.hidden=false;v.play().catch(()=>{v.hidden=true});
     },140);};
   a.onpointerleave=()=>{clearTimeout(timer);if(v){v.pause();v.hidden=true}};
   a.insertAdjacentHTML('beforeend','<span class="play"><i aria-hidden="true"></i>Video</span>');
 }
 const info=document.createElement('span');info.className='info';info.textContent=p.title+' · '+p.category[0];a.append(info);
 a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();openProject(p)}};
 return a;
}
categories.forEach(name=>{
 const b=document.createElement('button');b.textContent=name;
 b.onclick=()=>{active=name;
   const url=new URL(location.href);
   if(name==='All')url.searchParams.delete('category');
   else url.searchParams.set('category',name.toLowerCase());
   history.replaceState(history.state,'',url);
   render();b.scrollIntoView({block:'nearest',inline:'nearest'})};
 filters.append(b);
});
industry.add(new Option('All industries',''));
industries.forEach(name=>industry.add(new Option(name,name)));
industry.onchange=render;
$('#empty button').onclick=()=>{industry.value='';filters.firstChild.click();filters.firstChild.focus()};
function render(){
 for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===active);
 industry.options[0].textContent=industry.value?'All industries':'Industry';
 const matches=catalog.filter(p=>(active==='All'||p.category.includes(active))&&(!industry.value||industry.value===p.industry));
 const themes=matches.filter(p=>p.shopTheme);
 const items=matches.filter(p=>!p.printAd&&!p.shopTheme);
 const posters=matches.filter(p=>p.printAd);
 const complete=items.length===catalog.filter(p=>!p.printAd&&!p.shopTheme).length;
 $('#count').textContent=matches.length+(matches.length===1?' project':' projects');
 $('#empty').hidden=!!matches.length;
 clearMedia(grid);
 // Keep poster lettering in frame, even when industry filters leave one result.
 const wall=document.createElement('div');
 wall.className='posters';
 wall.append(...posters.map(card));
 if(posters.length && active==='Ads')grid.append(wall);
 // Distribute remaining items evenly, keeping the opening desktop row at five.
 const rows=mobile.matches&&items.length?1:Math.ceil(items.length/6);
 for(let i=0;i<rows;i++){
   const group=items.splice(0,Math.round(items.length/(rows-i)));
   const row=document.createElement('div');row.className='row';
   const ratio=group.reduce((sum,p)=>sum+p.ratio,0);row.style.aspectRatio=ratio;if(ratio<2.6)row.style.maxWidth=(ratio*36)+'vw';
   if(mobile.matches && complete){
     const autoIndex=group.findIndex(p=>p.id==='auto');
     const grapesIndex=group.findIndex(p=>p.id==='grapes');
     if(autoIndex>=0 && grapesIndex>=0)[group[autoIndex],group[grapesIndex]]=[group[grapesIndex],group[autoIndex]];
   }
   if(mobile.matches && complete && group.length%2===0){
     // Pair landscape breaks to keep both mobile columns filled.
     for(const [id,slot] of [['villa',2],['growth',17]]){
       const index=group.findIndex(p=>p.id===id);
       if(index>=0)group.splice(slot,0,group.splice(index,1)[0]);
     }
     row.classList.add('wide','paired');
   }else if(mobile.matches && group.length%2 && group.length>2 && group.some(p=>p.mediaType==='image')){
     const wide=group.findIndex(p=>p.ratio>1.05 && p.mediaType==='image');
     const index=wide<0?group.findIndex(p=>p.mediaType==='image'):wide;
     group.splice(Math.min(2,group.length-1),0,group.splice(index,1)[0]);
     row.classList.add('wide');
   }
   row.append(...group.map(card));grid.append(row);
 }
 if(themes.length){
   const shops=document.createElement('div');
   shops.className='storefronts';
   shops.append(...themes.map(card));
   grid.append(shops);
 }
 if(posters.length && active!=='Ads')grid.append(wall);
}
mobile.addEventListener('change',render);render();
if(active!=='All' && mobile.matches){
 const bar=$('.toolbar');
 const selected=filters.querySelector('[aria-pressed=true]');
 bar.scrollLeft=selected.getBoundingClientRect().left-(bar.clientWidth-selected.offsetWidth)/2;
}

function openProject(p){
 document.querySelectorAll('video').forEach(v=>v.pause());
 if(modal.open)history.replaceState(history.state,'',route(p));else history.pushState({studio:true},'',route(p));show(p);
}
function show(p){
 const article=$('article');clearMedia(article);
 document.title=p.title+' — Vorellia Studio';
 const media=p.mediaType==='video'?player(p,false):artwork(p,'large');
 if(p.shopTheme){
   const bar=document.createElement('div');
   bar.className='preview-bar';
   bar.textContent=p.title+' · Shopify concept';
   const zoom=document.createElement('button');
   zoom.type='button';
   zoom.textContent='Zoom in +';
   zoom.onclick=()=>{
     const enlarged=media.classList.toggle('enlarged');
     media.tabIndex=enlarged?0:-1;
     zoom.setAttribute('aria-pressed',String(enlarged));
     zoom.textContent=enlarged?'Fit width −':'Zoom in +';
     media.scrollLeft=(media.scrollWidth-media.clientWidth)/2;
   };
   bar.append(zoom);
   article.append(bar);
 }
 article.append(media);
 const url=new URL(booking);
 url.searchParams.set('a1','Interested in '+p.category.join(', ')+' — reference: '+p.title+' ('+new URL('/studio/'+route(p),'https://vorellia.com').href+')');
 const copy=document.createElement('div');copy.className='copy';
 copy.innerHTML='<p>'+[p.status,p.industry,...p.category].join(' / ')+'</p><h2 id="title">'+p.title+'</h2>';
 if(p.status==='Visual reference'){

   const note=document.createElement('p');
   note.textContent=p.description;
   copy.append(note);
 }else{
   copy.insertAdjacentHTML('beforeend','<h3>Objective</h3><p>'+p.objective+'</p><h3>Creative direction</h3><p>'+p.description+'</p><h3>Deliverables</h3><p>'+p.deliverables+'</p>');
 }
 if(p.id==='growth')copy.insertAdjacentHTML('beforeend','<h3>Illustrative data · demo only</h3><p>1,200 search visits · 48 enquiries · 4% enquiry rate</p>');
 const cta=document.createElement('a');cta.href=url;cta.textContent='Request a similar project ↗';copy.append(cta);
 article.append(copy);
 const images=document.createElement('div');images.className='images';
 const alternates=p.images||[{image:p.image||p.poster,alt:p.alt+' — detail'}];
 for(const item of alternates)if(item.image)images.append(artwork({...p,...item,id:'detail',mediaType:'image'},'large'));
 if(images.children.length)article.append(images);
 const related=document.createElement('section');related.className='related';
 related.innerHTML='<h3>Related projects</h3>';related.append(...p.related.map(find).filter(Boolean).map(card));article.append(related);
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;modal.querySelector('button').focus({preventScroll:true});
 if(p.mediaType==='video' && !reduced.matches){media.preload='auto';modal.getAnimations().forEach(animation=>animation.finish());media.play().catch(()=>{})}
}
function syncRoute(){
 const p=catalog.find(p=>p.slug===new URLSearchParams(location.search).get('project'));
 if(p)return show(p);
 document.title='Studio — Vorellia';
 modal.close();clearMedia($('article'));
}
function closeProject(){
 const exit=()=>{if(history.state?.studio)history.back();else{history.replaceState(null,'',location.pathname);syncRoute()}};
 if(reduced.matches)return exit();
 modal.animate([{opacity:1},{opacity:0}],{duration:140}).finished.then(exit);
}
modal.oncancel=e=>{e.preventDefault();closeProject()};
modal.onclick=e=>{if(e.target===modal||e.target.closest('.close'))closeProject()};
window.onpopstate=syncRoute;syncRoute();

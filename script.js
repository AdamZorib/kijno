'use strict';
const one=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const modal=one('#modal'),inside=one('#inner'),menu=one('#menu'),toggle=one('#toggle');
function showMenu(open){toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open)}
toggle.onclick=()=>showMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}});
one('.print').onclick=()=>window.print();
function show(title,html,wide=false){
 one('#modalTitle').textContent=title;
 inside.innerHTML=html;modal.classList.toggle('wide',wide);
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
one('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
one('#credit').onclick=()=>show('Ilustracja na okładce','<img src="assets/krajobraz.webp" style="width:100%;height:auto" alt="Kobieta z rowerem przy bramie folwarku"><p>Współczesna ilustracja AI. Widok jest swobodnym wyobrażeniem dawnego folwarku. Postać, układ budynków i ich wygląd są fikcyjne.</p><a href="#doc-mapa">Zobacz podwórze na mapie z 1935 roku →</a>',true);
const filters=all('[data-filter]'),sources=all('#zrodla li');
const refsearch=one('#refsearch'),matches=one('#matches');
let category='ALL';
function filter(by,clear=false){
 category=by;
 if(clear) refsearch.value='';
 const term=norm(refsearch.value);
 let n=0;
 sources.forEach(li=>{
  const num=Number(one('label',li).textContent.split('/')[0]);
  const exact=/^#?\d{1,3}$/.test(term);
  li.hidden=(by!=='ALL'&&li.dataset.type!==by&&li.dataset.check!==by)||(exact?num!==Number(term.replace('#','')):!norm(li.textContent).includes(term));
  if(!li.hidden)n++;
 });
 matches.textContent=n?'Widoczne '+n+' z '+sources.length:'Brak wyników';
 filters.forEach(b=>b.setAttribute('aria-pressed',String(by===b.dataset.filter)));
}
refsearch.addEventListener('input',()=>filter(category));
filters.forEach(b=>b.onclick=()=>filter(b.dataset.filter));
const figures=all('figure');
let docIndex=0;
function documentView(i){
 docIndex=(i+figures.length)%figures.length;
 const f=figures[docIndex],key=one('[data-ref]',f).dataset.ref,link=one('#ref-'+key+' a');
 show(one('strong',f).innerText,'<div class="zoomed"><img alt="Materiał z czytelni" src="'+one('img',f).getAttribute('src')+'"></div><div class="dtools"><button id="enlarge">Powiększ</button><button id="prev">Poprzedni</button><button id="next">Następny</button></div><p>'+one('figcaption',f).innerHTML.replace(/<strong>.*?<\/strong>/,'')+'</p><a href="'+link.getAttribute('href')+'" target="_blank" rel="noopener noreferrer">Przejdź do źródła</a>',true);
 const z=one('.zoomed'),b=one('#enlarge'),img=one('img',z); img.alt=one('strong',f).innerText;
 img.alt=one('img',f).alt;
 z.setAttribute('tabindex','0');
 z.setAttribute('role','region');
 z.setAttribute('aria-label','Dokument. Użyj klawiszy strzałek do przesuwania obrazu.');
 const focusAreas={
 'doc-s168':[.912,.406,.32,.396], 'doc-lex':[.43,.09,.019,.34], 'doc-s167':[.639,.125,.02,.4],
 'doc-l62':[.68,.112,.027,.576], 'doc-l63':[.68,.053,.001,.63], 'doc-klasa':[.864,.063,.029,.42],
 'doc-jacob212':[.466,.2,.04,.62], 'doc-jacob213':[.47,.112,.002,.56]

 }; const pos=focusAreas[f.id];
 const targetAreas={"doc-mapa": [0.34, 0.4], "doc-geo16": [0.5044, 0.2019], "doc-geo38": [0.4983, 0.5381], "doc-str42": [0.501, 0.7848], "doc-geo42": [0.5057, 0.609], "doc-p113": [0.4818, 0.4746], "doc-p193": [0.4717, 0.6969], "doc-pobor": [0.4763, 0.1923], "doc-jacob212": [0.5379, 0.4674], "doc-jacob213": [0.4531, 0.4748], "doc-s167": [0.5078, 0.6373], "doc-s168": [0.4971, 0.6325], "doc-mh": [0.5006, 0.4219], "doc-falk": [0.4991, 0.4176], "doc-l62": [0.5084, 0.6805], "doc-l63": [0.4873, 0.6803], "doc-pom132": [0.5169, 0.4181], "doc-klasa": [0.3258, 0.8545], "doc-lex": [0.4683, 0.4313], "doc-seel49": [0.3046, 0.5117], "doc-marian": [0.5075, 0.175], "doc-nazwa3": [0.7541, 0.1895], "doc-wyk17": [0.497, 0.3926], "doc-kij14": [0.2574, 0.1202], "doc-gr3": [0.2562, 0.8183], "doc-str32": [0.5, 0.3562], "doc-plan34": [0.5077, 0.7783], "doc-plan44": [0.4721, 0.7019], "doc-drog": [0.502, 0.8681], "doc-drog2": [0.5003, 0.2048], "doc-mp109": [0.5256, 0.6948], "doc-str10": [0.3407, 0.2638], "doc-gmina14": [0.4826, 0.567], "doc-gmina149": [0.5091, 0.7183], "doc-bud8": [0.4956, 0.6271]};
 const target=targetAreas[f.id];
 if(pos){
   z.classList.add('original');
   const extra=document.createElement('button');
   extra.textContent=f.id==='doc-s168'?'Pokaż całą gminę':'Pokaż liczby';
   one('.dtools').append(extra);
   let second=false;
   {
     z.classList.add('tabulated');
     const sheet=document.createElement('div');sheet.className='pageframe';
     z.append(sheet);sheet.append(img);
     sheet.style.setProperty('--readingY',(pos[0]*100)+'%');
   }
   const move=()=>{
     if(!z.classList.contains('big')){z.scrollTo(0,0);return}
     const line=(second && f.id==='doc-s168') ? .637 : pos[0];
     one('.pageframe',z).style.setProperty('--readingY',(line*100)+'%');
     z.scrollTop=z.scrollHeight*line-z.clientHeight*.46;
     if(f.id==='doc-s168'){
       if(z.clientWidth<350)one('.pageframe',z).style.width='1410px';
       z.scrollTop=z.scrollHeight*line-z.clientHeight*.46;
       const x=second ? .464 : .422;
       z.scrollLeft=z.scrollWidth*x-z.clientWidth/2;
       return;
     }
     const center=second?pos[3]:pos[1];
     z.scrollLeft=Math.max(0,Math.min(z.scrollWidth*pos[2]+Math.max(0,z.scrollWidth*(center-pos[2])-z.clientWidth*.68),z.scrollWidth*center-z.clientWidth/2));
     if(second)z.scrollLeft=z.scrollWidth*center-z.clientWidth/2;
   };
   const first=extra.textContent;
   extra.onclick=()=>{second=!second;z.classList.add('big');b.textContent='Pomniejsz';extra.textContent=second?(f.id==='doc-s168'?'Wróć do Kijna':'Wróć do początku'):first;move()};
   img.onclick=b.onclick=()=>{second=false;extra.textContent=first;b.textContent=z.classList.toggle('big')?'Pomniejsz':'Powiększ';move()};
   z.classList.add('big'); b.textContent='Pomniejsz'; img.onload=move;if(img.complete)move();
   const full=document.createElement('a');full.href=img.getAttribute('src');full.textContent='Otwórz całą stronę ↗';full.target='_blank';full.rel='noopener';one('.dtools').append(full);
 }else{
   img.onclick=b.onclick=()=>{b.textContent=z.classList.toggle('big')?'Pomniejsz':'Powiększ';if(target && z.classList.contains('big'))z.scrollTo(z.scrollWidth*target[0]-z.clientWidth/2,z.scrollHeight*target[1]-z.clientHeight/2);else z.scrollTo(0,0)};
 }
 one('#prev').onclick=()=>{documentView(docIndex-1);one('#prev').focus()};
 one('#next').onclick=()=>{documentView(docIndex+1);one('#next').focus()};
}
modal.addEventListener('keydown',e=>{if(!e.target.closest('.zoomed')&&modal.classList.contains('wide')&&['ArrowRight','ArrowLeft'].includes(e.key))documentView(docIndex+(e.key==='ArrowRight'?1:-1))});
all('[data-doc]').forEach(b=>b.onclick=()=>documentView(figures.findIndex(f=>f.id==='doc-'+b.dataset.doc)));
function setPlace(i){all('.pin').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));all('.place').forEach((d,j)=>d.hidden=i!==j)}
setPlace(0);all('.pin').forEach((b,i)=>b.onclick=()=>{setPlace(i);history.replaceState(null,'','#place'+i)});
one('#lang').onclick=e=>{const b=e.currentTarget,de=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(de));b.innerText=de?'Nazwy polskie':'Nazwy niemieckie';all('.pin span').forEach(n=>n.textContent=n.dataset[de?'de':'pl'])};
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(a.dataset.ref){e.preventDefault();const li=one('#ref-'+a.dataset.ref);show('Źródło '+one('label',li).textContent,one('div',li).innerHTML+'<br><a href="#'+li.id+'">Pokaż w bibliografii</a>');return}
 if(a.hash&&a.getAttribute('href').startsWith('#')){
  if(modal.open)modal.close();if(a.hash.startsWith('#ref-'))filter('ALL',true);
  if(a.hash.startsWith('#punkt-'))point(Number(a.hash.slice(7))-1);
  if(a.hash.startsWith('#place'))setPlace(Number(a.hash.slice(6)));
  if(a.hash==='#zrodla')filter('ALL',true);
 }
});
const norm=s=>s.toLowerCase().replace(/ł/g,'l').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const index=all('.prose>p,.prose>h2,.prose>h3,.prose>aside,figcaption,.prose>blockquote,.place,#zrodla li,.prose>.table,.prose>.stat,.cal>div,.people>a,.families li,.idx>p,.idx tr,.stop').map((el,i)=>{
 if(!el.id)el.id='tekst-'+i;
 const text=(el.matches('tr,.cal>div,.people>a')?Array.from(el.children,n=>n.textContent).join(' '):el.textContent).replace(/\[\d+\]/g,'').replace(/\s+/g,' ').trim();
 return {text,el,key:norm(text),title:el.closest('article')?.dataset.label||el.closest('section')?.querySelector('h2')?.textContent||(el.classList.contains('place')?'Mapa okolicy':'Źródła')};
});
// Odmiana słów i kilka słów naraz: „szkole 1927” znajdzie też „szkoła … 1927”.
function searchWords(q){
 const small=new Set('w we z ze i a o u na do od po za nad pod przy dla'.split(' ')),all=q.split(/[\s,;.?!„”"()]+/).filter(Boolean),main=all.filter(t=>!small.has(t));
 return (main.length?main:all).map(t=>{
  if(t.length<5||/[^a-z]/.test(t))return {t};
  const m=t.match(/^(.{3,}r)ze$|^(.{4,}?)(?:owie|ami|ach|ego|emu|ych|ich|om|ow|em|ie|iu|ej|ym|im|ia|y|i|a|e|u|o)$/);
  return {t,rule:new RegExp('(^|[^a-z])'+(/^kosci[eo]l/.test(t)?'kosci(?:o|e)l':m?(m[1]||m[2]):t))};
 });
}
function searchAt(key,q,words){
 let at=key.indexOf(q);if(at>=0)return at;
 for(const w of words){let j=key.indexOf(w.t);if(j<0&&w.rule){const m=w.rule.exec(key);j=m?m.index+m[1].length:-1}if(j<0)return -1;if(at<0||j<at)at=j}
 return at;
}
function search(){
 show('Szukaj w kronice','<input type="search" aria-label="Wpisz nazwę, datę lub nazwisko" placeholder="Np. Stachowiak, szkoła, Marienhof…" autocomplete="off"><div id="results" aria-live="polite"></div>');
 const input=one('input',inside),out=one('#results');input.focus();
 input.oninput=()=>{
  const q=norm(input.value);out.replaceChildren();
  if(!q){out.textContent='Wpisz miejscowość, nazwisko lub rok. Polskie znaki są opcjonalne.';return}
  const words=searchWords(q),hits=index.map(r=>({...r,at:searchAt(r.key,q,words)})).filter(r=>r.at>=0).sort((a,b)=>b.key.includes(q)-a.key.includes(q));
  out.textContent=hits.length?'Liczba wyników: '+hits.length:'Brak wyników. Spróbuj krótszej frazy albo innej pisowni.';
  hits.forEach(r=>{let pos=r.at,start=Math.max(0,pos-44),a=document.createElement('a'),s=document.createElement('span');a.href='#'+r.el.id;a.textContent=r.title;s.textContent=(start?'…':'')+r.text.slice(start,pos+90)+(r.text.length>pos+90?'…':'');a.append(s);out.append(a)});
 };input.oninput();
}
one('#search').onclick=search;
const stops=all('.stop'), spots=all('.spot');
function point(i,remember=false){
 if(!stops[i])return;
 stops.forEach((s,j)=>{s.open=i===j;spots[j].setAttribute('aria-pressed',String(i===j));});
 if(remember)history.replaceState(null,'','#punkt-'+(i+1));
}
function syncSpot(){
 const m=location.hash.match(/^#punkt-([1-4])$/);
 if(m)point(Number(m[1])-1);
}
spots.forEach((spot,i)=>{
 spot.onclick=()=>{point(i,true);if(innerWidth<=850)stops[i].scrollIntoView({block:'nearest'});};
 one('summary',stops[i]).onclick=e=>{
  e.preventDefault();
  if(stops[i].open){stops[i].open=false;spot.setAttribute('aria-pressed','false');history.replaceState(null,'','#trakt');}
  else point(i,true);
 };
});
one('.sheet').classList.add('enhanced');
point(0);syncSpot();filter('ALL');
window.addEventListener('hashchange',syncSpot);
window.addEventListener('beforeprint',()=>{stops.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>{point(0);syncSpot()});
const items=all('nav a'),sections=['kronika','kalendarium','indeks','mapa','czytelnia','deutsch','zrodla'].map(id=>document.getElementById(id));
function active(){let j=sections.reduce((j,n,i)=>n.getBoundingClientRect().top<=120?i:j,-1);items.forEach((a,i)=>a.classList.toggle('active',i===j))}
window.addEventListener('scroll',active,{passive:true});active();
function hashChanged(){let h=location.hash;if(h.startsWith('#ref-'))filter('ALL',true);if(/^#place[0-6]$/.test(h))setPlace(Number(h.slice(6)))}
window.addEventListener('hashchange',hashChanged);hashChanged();
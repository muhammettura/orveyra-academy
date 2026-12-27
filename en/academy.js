'use strict';
const $ = s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const {modules,lessons,final}=course;
const num=i=>String(i).padStart(2,'0');
const key='web-academy.2026.v1';
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let state={},drafts={},timer;
try {state=JSON.parse(localStorage.getItem(key))||{}} catch {$('#memory').hidden=false}
if(!state || typeof state!=='object' || Array.isArray(state))state={};
if(!Array.isArray(state.done))state.done=[];
state.done=[...new Set(state.done.filter(x=>Number.isInteger(x)&&x>=1&&x<=16))];
if(!state.scores||typeof state.scores!=='object') state.scores={};
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('#memory').hidden=false}}
function tone(dark){
  document.documentElement.dataset.tone=dark?'dark':'light';
  $('#theme').setAttribute('aria-pressed',String(dark));
  $('#theme').title=dark?'Light mode':'Dark mode';
  $('#theme svg').innerHTML=dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>':'<path d="M20.5 14A9 9 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"/>';
}
tone(state.dark??matchMedia('(prefers-color-scheme:dark)').matches);
$('#theme').onclick=()=>{state.dark=document.documentElement.dataset.tone!=='dark';tone(state.dark);save()};
const {chapters,quick,trailer,icons}=library;
const groups=['Planning','Work and projects','Learning','Personal life','Insights and settings'];
const ranges=[[1,6],[7,10],[11,15],[16,21],[22,24]];
const docs={'Quick-Start':'Quick start','User-Guide':'User guide',Planner:'Planner',Finance:'Finance',Languages:'Languages','Import-Export':'Import and export','AI-Import-Kit':'AI plan import',Backup:'Backup',Recovery:'Recovery','Install-macOS':'Install on macOS','Install-Windows':'Install on Windows'};
const pdfFor={quick:'Quick-Start',2:'AI-Import-Kit',4:'Planner',5:'Planner',6:'Planner',13:'Languages',15:'Import-Export',17:'Finance',23:'Import-Export',24:'Backup'};
state.watched=[...new Set((Array.isArray(state.watched)?state.watched:[]).filter(n=>chapters[n-1]&&Number.isInteger(n)))];
const subset=i=>chapters.slice(ranges[i][0]-1,ranges[i][1]);
const complete=n=>state.watched.includes(n);
const resume=()=>chapters.find(g=>g.n===state.guide&&!complete(g.n))||chapters.find(g=>!complete(g.n));
const bar=(n,max,label)=>`<div class="progress"><progress aria-label="${label}" max="${max}" value="${n}"></progress><span>${n} of ${max}</span></div>`;
const route=(title,desc,meta,icon,n,max,href,action,idx)=>`<article class="path">
<div class="between"><div class="stamp">${icons[icon]}</div><span class="kicker">${meta}</span></div>
<h3><a href="#${href}">${title}</a></h3><p>${desc}</p>
<div class="between base">${bar(n,max,'Progress · '+title)}<a class="text" href="#${idx}">${action} ${icons.arrow}</a></div></article>`;
const shortcut=(href,icon,title,sub)=>`<a class="shortcut" href="#${href}">${icons[icon]}<div>${title}<small>${sub}</small></div>${icons.right}</a>`;
function home(){
 const t=last(),g=resume(),started=state.last||state.done.length,learning=state.guide||state.watched.length;
 return `<section class="scenic"><div class="wrap"><div class="eyebrow">Learning centre</div>
 <h1>ORVEYRA Academy</h1><p>Study web design with ORVEYRA <br>or learn to use the app.</p>
 <a class="play" href="#trailer"><span>${icons.play}</span>Watch the trailer <small>1:18</small></a></div></section>
 <div class="wrap landing"><div class="sectitle"><h2>Learning paths</h2><a class="text" href="#pdf">${icons.library} PDF guides</a></div>
 <div class="pair">
 ${route('Web design and frontend','Go from audience research to presenting your website. Test each decision in the code editor.','4 modules · 16 lectures','creative-academy',state.done.length,16,'course',started?(t?'Continue':'Final quiz'):'View course',started?(t?'lesson-'+t.n:'final'):'course')}
 ${route('How to use ORVEYRA','Go from your first task to a finished report. Each lesson includes an English video, captions and an exercise.','24 videos · EN','overview',state.watched.length,24,'guide',learning&&g?'Continue':'All lessons',learning&&g?'guide-'+g.n:'guide')}
 </div><div class="strips">${shortcut('quick','play','Quick start','Video · EN · 2:24')+shortcut('lab','projects','Code editor','HTML, CSS and JavaScript')+shortcut('final','check','Final quiz','8 web design questions')}</div></div>`;
}
const productCrumb=s=>`<div class="wrap crumb"><a href="#guide">← All lessons</a> / ${s}</div>`;
const chapterLink=c=>`<a class="lessonLink" href="#guide-${c.n}"><span class="number">${c.id}</span>${icons[c.icon]}<span>${esc(c.name)}</span><span class="duration">${complete(c.n)?'✓':'0:40'}</span></a>`;
function directory(){
 const t=resume();
 return `<div class="wrap directory"><div class="crumb"><a href="#home">← Learning paths</a> / Product</div>
 <div class="intro"><div class="eyebrow">ORVEYRA v0.11.3</div><h1>How to use ORVEYRA</h1><p>Start with the demo workspace. Each lesson includes a screenshot and instructions you can follow at your own pace.</p>
 <div class="chips"><a class="btn" href="#${t&&(state.guide||state.watched.length)?'guide-'+t.n:'quick'}">${icons.play} ${t&&(state.guide||state.watched.length)?'Resume course':'Quick start'}</a><a class="text" href="#pdf">All guides ${icons.arrow}</a></div></div>
 <div class="sectitle"><h2>Video tutorials</h2>${bar(state.watched.length,24,'Sections completed')}</div>
 <p class="muted">English audio · Captions RU / EN · 16 min</p>
 <div class="modules catalog">${groups.map((name,i)=>`<details open><summary><h3>${name}</h3><span class="go">+</span></summary>${subset(i).map(chapterLink).join('')}</details>`).join('')}
 <div class="extras">${shortcut('trailer','play','Official trailer','Trailer · RU · 1:18')+shortcut('quick','overview','Quick start','Video · EN · 2:24')+shortcut('pdf','library','Guides','11 topics · RU / EN')}</div>
 </div></div>`;
}
const pdfLinks=id=>`<div class="docrow"><span>${docs[id]}</span>${['ru','en'].map(l=>`<a target="_blank" rel="noopener" aria-label="${docs[id]} · PDF ${l}" href="../guides/${l}/${id}.pdf">${l.toUpperCase()} ↗</a>`).join('')}</div>`;
function bookshelf(){
 return productCrumb('PDF')+`<div class="wrap solo"><h1>Guides ORVEYRA</h1><p class="lead">Open a PDF in Russian or English. The documents work offline in an extracted copy of the site.</p>${Object.keys(docs).map(pdfLinks).join('')}</div>`;
}
function watch(c){
 const n=c.n,full=!!n,teaser=c===trailer,group=ranges.findIndex(([a,b])=>n>=a&&n<=b),poster=teaser?'../art/mist-1440.webp':'../shots/'+c.id+'.png';
 const doc=pdfFor[n||c.id]||'User-Guide';
 if(full){state.guide=n;save()}
 return productCrumb(full?groups[group]:c.name)+`<div class="wrap read film"><article class="article">
 <div class="kicker">${full?'Lesson '+c.id+' of 24':'ORVEYRA'}</div><h1>${c.name}</h1>
 <p class="mission">${teaser?'How your annual goal, daily tasks and studies fit together in ORVEYRA.':full?esc(c.task):'Open a workspace with fictional data. Go from choosing a language to saving a backup.'}</p>
 <div class="between meta"><span>${teaser?'1:18 · Russian audio':(full?'0:40':'2:24')+' · English audio'}</span>
 <label>Captions <select id="captions"><option>RU</option><option>EN</option><option>Off</option></select></label></div>
 <video aria-label="${esc(c.name)}" controls playsinline preload="none" poster="${poster}" src="../media/${c.id}.mp4"></video>
 <div class="between below"><a class="text" href="../media/${c.id}.mp4" target="_blank" rel="noopener">Open MP4 ↗</a>${teaser?'':`<a class="text" href="${poster}" target="_blank" rel="noopener">View screenshot ↗</a>`}</div>
 <div class="steps"><h2>${teaser?'About the trailer':'Step by step'}</h2>
 ${teaser?'':`<p class="muted">Choose a timestamp to jump to that action in the video.</p>`}
 ${teaser?`<p>${esc(c.tracks.EN.map(x=>x[2]).join(' '))}</p>`:c.steps.map(([title,text],i)=>`<div class="step"><button data-seek="${i*8}" aria-label="Jump to step ${i+1}">${Math.floor(i*8/60)}:${num(i*8%60)}</button><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></div>`).join('')}
 </div>
 ${pdfLinks(doc)}
 <div class="lessonend">${full?'<button id="review" class="btn"></button>':'<a class="text" href="#guide">All lessons</a>'}
 <a class="text" href="#${teaser?'quick':n===24?'guide':'guide-'+((n||0)+1)}">${teaser?'Quick start':n===24?'Back to sections':chapters[n||0].name} →</a></div>
 </article><aside class="rail"><div class="kicker">${full?groups[group]:'Introduction'}</div>
 ${full?subset(group).map(x=>`<a class="${x===c?'here':''}" href="#guide-${x.n}">${x.id}　${x.name}</a>`).join(''):'<a href="#trailer">Official trailer</a><a href="#quick">Quick start</a>'}
 <a href="#guide">All 24 sections ↗</a><a href="#pdf">PDF guides ↗</a>
 ${full?lessons.filter(l=>l.ref===n).map(l=>`<a href="#lesson-${l.n}">Web design · ${l.name} ↗</a>`).join(''):''}</aside></div>`;
}
function bindVideo(c){
 const v=$('video'),s=$('#captions');
 const added=[];
 if(typeof VTTCue!=='undefined'){
 for(const lang of ['RU','EN']){
 const t=v.addTextTrack('subtitles',lang==='RU'?'Russian':'English',lang.toLowerCase());
 t.mode='hidden';
 for(const [a,b,txt] of c.tracks[lang]) t.addCue(new VTTCue(a,b,txt));
 added.push(t);
 }
 s.value=state.cc==='\u0412\u044b\u043a\u043b.'?'Off':['RU','EN','Off'].includes(state.cc)?state.cc:'EN';
 const apply=()=>Array.from(v.textTracks).forEach(t=>{t.mode=added[s.selectedIndex]===t?'showing':'disabled'});
 apply();v.onloadedmetadata=apply;
 s.onchange=()=>{state.cc=s.selectedIndex===2?"\u0412\u044b\u043a\u043b.":s.value;save();apply()};
 v.textTracks.onchange=()=>{if(v.readyState){const i=added.findIndex(t=>t.mode==='showing');s.selectedIndex=i<0?2:i}};
 }else{s.parentNode.textContent='Transcript below'}
 for(const el of $$('[data-seek]'))el.onclick=()=>{
 v.currentTime=+el.dataset.seek;v.scrollIntoView({block:'center'});v.play().catch(()=>v.focus())};
 const b=$('#review');if(!b)return;
 const sync=()=>{b.setAttribute('aria-pressed',String(complete(c.n)));b.textContent=complete(c.n)?'✓ Completed · undo':'Mark as complete'};
 b.onclick=()=>{state.watched=complete(c.n)?state.watched.filter(n=>n!==c.n):[...state.watched,c.n];save();sync()};sync();
}

const section=i=>lessons.filter(l=>l.m===i);
const last=()=>lessons.find(l=>l.n===state.last&&!state.done.includes(l.n))||lessons.find(l=>!state.done.includes(l.n));
const next='<span aria-hidden="true">→</span>';
function overview(){
  const target=last();
  return `<div class="wrap directory"><div class="crumb"><a href="#home">← Learning paths</a> / Course notes</div><div class="intro autumn"><div class="eyebrow">Advertising and design · Year 3</div><h1>Web design and frontend</h1><p>16 lectures with exercises based on ORVEYRA. Check your knowledge after each module.</p>
  <div class="chips"><a class="btn" href="#${target?'lesson-'+target.n:'final'}">${!target?'Final quiz':state.last?'Continue':'Start learning'} ${next}</a><a class="text" href="#lab">Code editor ${icons.arrow}</a></div></div>
  <section id="course" class="program"><div class="sectitle"><h2>Course outline</h2><div class="progress"><progress aria-label="Lectures completed" max="16" value="${state.done.length}"></progress>${state.done.length} of 16 lectures</div></div>
  <div class="modules">${modules.map((m,i)=>`<details open id="mod-${i+1}"><summary>
  <div class="tile">${icons[['analytics','mandala','projects','career'][i]]}</div>
  <div><div class="tag">Module ${num(i+1)}　/　${section(i).length} ${i===2?'lectures':'lectures'}</div><h3>${m}</h3></div><span class="go" aria-hidden="true">+</span></summary>
  ${section(i).map(l=>`<a class="lessonLink ${state.done.includes(l.n)?'done':''}" href="#lesson-${l.n}"><span class="number">${num(l.n)}</span>${l.name}<span>${state.done.includes(l.n)?'✓':'↗'}</span></a>`).join('')}
  <a class="lessonLink" href="#test-${i+1}">Module quiz<span>${best('test-'+(i+1),section(i).length)} →</span></a></details>`).join('')}</div>
  <a class="exam" href="#final">Final quiz <small>${best('final',8)||'8 questions'}</small><span class="go">↗</span></a></section></div>`;
}
function best(id,total){return Number.isInteger(state.scores[id])?'Best score '+state.scores[id]+' / '+total:''}
const crumb=s=>`<div class="wrap crumb"><a href="#course">← Course</a> / ${s}</div>`;
const editor=()=>`<div class="lab"><textarea id="code" aria-label="Example code" spellcheck="false" autocapitalize="off"></textarea><div class="mode"><button class="btn" id="run">Run ▶</button><button class="text" id="reset">Reset example</button><span class="mono">HTML · CSS · JS</span></div><iframe sandbox="allow-scripts" title="Code preview" referrerpolicy="no-referrer"></iframe></div><span id="runstate" role="status"></span>`;
function run(){
  const code=$('#code').value, frame=$('.lab iframe');
  frame.srcdoc=`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{padding:10px;font:16px/1.5 system-ui;color:#202A25;overflow-wrap:anywhere}button,input{font:inherit;padding:8px 12px;border:1px solid #718668;border-radius:8px;max-width:100%;box-sizing:border-box}button{cursor:pointer}h1,h2{line-height:1.15}</style><script>addEventListener('error',function(e){const p=document.createElement('p');p.style.color='#941a17';p.textContent=e.message;document.body.append(p)})</script></head><body>${code}</body></html>`;
  $('#runstate').textContent='Preview updated. Drafts last until you reload this page.';
}
function mountEditor(l){
  const area=$('#code');
  area.value=drafts[l.n]??l.code;
  area.oninput=()=>{clearTimeout(timer); drafts[l.n]=area.value; timer=setTimeout(run,520)};
  area.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();clearTimeout(timer);run()}};
  $('#run').onclick=()=>{clearTimeout(timer);run()};
  $('#reset').onclick=()=>{clearTimeout(timer);delete drafts[l.n];area.value=l.code;run()};
  run();
}
function comparison(){
 return `<h2>Comparing approaches</h2><table><thead><tr><th>Criterion</th><th>HTML, CSS, JS</th><th>No-Code</th></tr></thead><tbody>${[
 ['Design','Custom markup and styles','Within editor constraints'],['Time to launch','Time to code the layout','Start with ready-made blocks'],['Maintenance','Developer time','Editor time and subscription'],['SEO and analytics','Custom code and events','Built-in options and integrations'],['Complex logic','Custom code and backend','Depends on platform features']
 ].map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
}
function lecture(l){
  const group=section(l.m), link=group.at(-1)===l?'test-'+(l.m+1):'lesson-'+(l.n+1);
  state.last=l.n;save();
  return crumb('Module '+num(l.m+1))+`<div class="wrap read"><article class="article"><div class="kicker">Lecture ${num(l.n)} of 16</div><h1>${l.title}</h1><p class="lead">${l.lead}</p>
  ${l.parts.map(([h,p])=>`<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join('')}${l.n===14?comparison():''}
  <a class="case" href="#guide-${l.ref}">${icons.play} Product video · ${chapters[l.ref-1].name} ↗</a>
  <section class="box"><h2>Practice</h2><p>${esc(l.task)}</p>${editor()}<details><summary>Check your work</summary><p>${esc(l.check)}</p></details></section>
  <div class="lessonend"><button id="mark" class="btn"></button><a class="text" href="#${link}">${link.startsWith('test')?'Module quiz':'Next lecture'} →</a></div></article>
  <aside class="rail"><div class="kicker">Module ${num(l.m+1)}</div>${group.map(x=>`<a class="${l===x?'here':''}" href="#lesson-${x.n}">${num(x.n)}　${x.name}</a>`).join('')}<a href="#test-${l.m+1}">Module quiz ↗</a></aside></div>`;
}
function mark(n){
  const b=$('#mark');
  function reflect(){let on=state.done.includes(n);b.textContent=on?'✓ Completed · undo':'Mark as complete';b.setAttribute('aria-pressed',String(on))}
  reflect();
  b.onclick=()=>{state.done=state.done.includes(n)?state.done.filter(x=>x!==n):[...state.done,n];save();reflect()};
}
function lab(){
  return crumb('Editor')+`<div class="wrap solo"><div class="kicker">Practice</div><h1>Code editor</h1><p class="lead">Pick an example and change it. Your code runs in a separate frame without access to course progress.</p><div class="labtop"><select id="example" aria-label="Example by lecture">${lessons.map(l=>`<option value="${l.n}">${num(l.n)} · ${l.name}</option>`).join('')}</select><a class="text" id="back">Open lecture →</a></div><p id="task"></p>${editor()}</div>`;
}
function quiz(id,idx){
  const isFinal=id==='final';
  const qs=isFinal?final:section(idx).map(l=>l.quiz);
  const title=isFinal?'Final quiz':'Module quiz '+num(idx+1);
  $('#main').innerHTML=crumb(title)+`<div class="wrap solo"><div class="kicker">Self-assessment</div><h1>${title}</h1><p class="lead">${isFinal?'Two questions from each module':modules[idx]}. Choose one answer per question. You can retry after checking your answers.</p><div id="best">${best(id,qs.length)}</div><form>
  ${qs.map(([question,options],i)=>{
    const order=[[2,0,1],[0,2,1],[1,2,0],[1,0,2],[2,1,0]][(i+(idx+1)*2)%5];
    return `<fieldset class="question"><legend>${num(i+1)}　${esc(question)}</legend>${order.map(j=>`<label><input required type="radio" name="q${i}" value="${j}">${esc(options[j])}</label>`).join('')}<p class="explain"></p></fieldset>`
  }).join('')}
  <div id="score" role="status"></div><button class="btn">Check answers</button></form>
  <div class="lessonend"><a class="text" href="#course">← View course</a>${!isFinal?`<a class="text" href="#${idx===3?'final':'lesson-'+section(idx+1)[0].n}">${idx===3?'Final quiz':'Next module'} →</a>`:''}</div></div>`;
  const form=$('form');
  form.onchange=()=>{$('#score').textContent='';$$('.explain').forEach(p=>p.textContent='')};
  form.onsubmit=e=>{
    e.preventDefault();let score=0;const data=new FormData(form);
    $$('.explain').forEach((el,i)=>{
      const ok=data.get('q'+i)==='0';if(ok)score++;
      el.className='explain '+(ok?'yes':'no');
      el.textContent=(ok?'Correct. ':'Correct answer — “'+qs[i][1][0]+'”. ')+qs[i][2];
    });
    state.scores[id]=Math.max(score,state.scores[id]||0);save();
    $('#best').textContent=best(id,qs.length);
    $('#score').textContent=`You got ${score} of ${qs.length} correct. Explanations appear below each question.`;
    $('#score').scrollIntoView({block:'center'});
  };
}
const dialog=$('#search');
function results(){
  const words=$('#query').value.toLowerCase().trim().split(/\s+/);
  const match=lessons.filter(l=>words.every(w=>[l.title,l.name,l.lead,...l.parts.flat(),l.task,l.code,modules[l.m]].join(' ').toLowerCase().includes(w)));
  const more=chapters.concat(quick,trailer).filter(l=>words.every(w=>[l.name,l.en,l.task,...(l.steps||[]).flat()].join(' ').toLowerCase().includes(w)));
  $('#results').innerHTML=match.map(l=>`<a class="lessonLink" href="#lesson-${l.n}"><span class="number">Web ${num(l.n)}</span>${l.title}</a>`).join('') + more.map(c=>`<a class="lessonLink" href="#${c.n?'guide-'+c.n:c.id}"><span class="number">Video ${c.n?c.id:''}</span>${c.name}</a>`).join('')||'<p>No results. Try “grid” or “HTML”.</p>';
}
$('#find').onclick=()=>{results();dialog.showModal();$('#query').focus();$('#query').select()};
$('#query').oninput=results;
$('#close').onclick=()=>dialog.close();
$('#results').onclick=e=>{if(e.target.closest('a'))dialog.close()};
function render(){
  clearTimeout(timer);
  if(dialog.open)dialog.close();
  const id=location.hash.slice(1),main=$('#main');
  if(id==='main' && main.querySelector('h1')){main.focus();return}
  const l=lessons.find(l=>id==='lesson-'+l.n);
  if($('video'))$('video').pause();
  const clip=chapters.find(c=>id==='guide-'+c.n)||({quick,trailer})[id];
  if(id==='guide')main.innerHTML=directory();
  else if(id==='pdf')main.innerHTML=bookshelf();
  else if(clip&&clip.tracks){main.innerHTML=watch(clip);bindVideo(clip)}
  else if(l){main.innerHTML=lecture(l);mountEditor(l);mark(l.n)}
  else if(id==='lab'){
    main.innerHTML=lab();
    const select=$('#example');
    select.value=String(state.last||11);
    select.onchange=()=>{clearTimeout(timer);const l=lessons[+select.value-1]||lessons[0];$('#back').href='#lesson-'+l.n;$('#task').textContent=l.task;mountEditor(l)};
    select.onchange();
  }
  else if(id==='final'||/^test-[1-4]$/.test(id))quiz(id,id==='final'?-1:Number(id.at(-1))-1);
  else if(id==='course')main.innerHTML=overview();
  else main.innerHTML=home();
  main.dataset.route=id;

  for(const a of $$('nav a'))a.classList.toggle('active',a.hash===location.hash||l&&a.hash==='#course'||(clip||id==='pdf')&&a.hash==='#guide'||id.startsWith('test-')&&a.hash==='#final');
  document.title=main.querySelector('h1').innerText.replaceAll('\n',' ')+(id&&id!=='home'?' · ORVEYRA Academy':'');
  window.scrollTo(0,0);

}
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus()};
window.addEventListener('hashchange',render);
render();
if(location.protocol==='file:' && decodeURI(location.pathname).includes('/02 — ORVEYRA Academy/'))$('#other').href='../../../01 — ORVEYRA Academic Website/orveyra-academic/en/index.html';

const languageLink = $('#switchLanguage');
const languageBase = languageLink.getAttribute('href');
function keepSection(){languageLink.href=languageBase+location.hash}
window.addEventListener('hashchange',keepSection);
keepSection();

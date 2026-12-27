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
  $('#theme').title=dark?'Светлая тема':'Тёмная тема';
  $('#theme svg').innerHTML=dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>':'<path d="M20.5 14A9 9 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"/>';
}
tone(state.dark??matchMedia('(prefers-color-scheme:dark)').matches);
$('#theme').onclick=()=>{state.dark=document.documentElement.dataset.tone!=='dark';tone(state.dark);save()};
const {chapters,quick,trailer,icons}=library;
const groups=['Планирование','Работа и проекты','Обучение','Личные дела','Анализ и настройки'];
const ranges=[[1,6],[7,10],[11,15],[16,21],[22,24]];
const docs={'Quick-Start':'Быстрый старт','User-Guide':'Руководство пользователя',Planner:'Планировщик',Finance:'Финансы',Languages:'Языки','Import-Export':'Импорт и экспорт','AI-Import-Kit':'Импорт планов с помощью ИИ',Backup:'Резервная копия',Recovery:'Восстановление','Install-macOS':'Установка на macOS','Install-Windows':'Установка на Windows'};
const pdfFor={quick:'Quick-Start',2:'AI-Import-Kit',4:'Planner',5:'Planner',6:'Planner',13:'Languages',15:'Import-Export',17:'Finance',23:'Import-Export',24:'Backup'};
state.watched=[...new Set((Array.isArray(state.watched)?state.watched:[]).filter(n=>chapters[n-1]&&Number.isInteger(n)))];
const subset=i=>chapters.slice(ranges[i][0]-1,ranges[i][1]);
const complete=n=>state.watched.includes(n);
const resume=()=>chapters.find(g=>g.n===state.guide&&!complete(g.n))||chapters.find(g=>!complete(g.n));
const bar=(n,max,label)=>`<div class="progress"><progress aria-label="${label}" max="${max}" value="${n}"></progress><span>${n} из ${max}</span></div>`;
const route=(title,desc,meta,icon,n,max,href,action,idx)=>`<article class="path">
<div class="between"><div class="stamp">${icons[icon]}</div><span class="kicker">${meta}</span></div>
<h3><a href="#${href}">${title}</a></h3><p>${desc}</p>
<div class="between base">${bar(n,max,'Прогресс · '+title)}<a class="text" href="#${idx}">${action} ${icons.arrow}</a></div></article>`;
const shortcut=(href,icon,title,sub)=>`<a class="shortcut" href="#${href}">${icons[icon]}<div>${title}<small>${sub}</small></div>${icons.right}</a>`;
function home(){
 const t=last(),g=resume(),started=state.last||state.done.length,learning=state.guide||state.watched.length;
 return `<section class="scenic"><div class="wrap"><div class="eyebrow">Центр обучения</div>
 <h1>ORVEYRA Academy</h1><p>Изучайте веб-дизайн на примере ORVEYRA <br>или осваивайте само приложение.</p>
 <a class="play" href="#trailer"><span>${icons.play}</span>Смотреть презентацию <small>1:18</small></a></div></section>
 <div class="wrap landing"><div class="sectitle"><h2>Направления обучения</h2><a class="text" href="#pdf">${icons.library} Руководства PDF</a></div>
 <div class="pair">
 ${route('Веб-дизайн и фронтенд','Пройдите путь от исследования аудитории до защиты сайта. Проверьте каждое решение в редакторе кода.','4 модуля · 16 лекций','creative-academy',state.done.length,16,'course',started?(t?'Продолжить':'К тесту'):'К программе',started?(t?'lesson-'+t.n:'final'):'course')}
 ${route('Как пользоваться ORVEYRA','Пройдите от первой задачи до отчёта. В каждом уроке есть видео на английском, русские субтитры и задание.','24 видеоурока · EN','overview',state.watched.length,24,'guide',learning&&g?'Продолжить':'Все уроки',learning&&g?'guide-'+g.n:'guide')}
 </div><div class="strips">${shortcut('quick','play','Быстрый старт','Видео · EN · 2:24')+shortcut('lab','projects','Редактор кода','HTML, CSS и JavaScript')+shortcut('final','check','Итоговый тест','8 вопросов по веб-дизайну')}</div></div>`;
}
const productCrumb=s=>`<div class="wrap crumb"><a href="#guide">← Все уроки</a> / ${s}</div>`;
const chapterLink=c=>`<a class="lessonLink" href="#guide-${c.n}"><span class="number">${c.id}</span>${icons[c.icon]}<span>${esc(c.name)}</span><span class="duration">${complete(c.n)?'✓':'0:40'}</span></a>`;
function directory(){
 const t=resume();
 return `<div class="wrap directory"><div class="crumb"><a href="#home">← Направления</a> / Приложение</div>
 <div class="intro"><div class="eyebrow">ORVEYRA v0.11.3</div><h1>Как пользоваться ORVEYRA</h1><p>Начните с демонстрационного пространства. В каждом уроке можно открыть снимок интерфейса и повторить действия по шагам.</p>
 <div class="chips"><a class="btn" href="#${t&&(state.guide||state.watched.length)?'guide-'+t.n:'quick'}">${icons.play} ${t&&(state.guide||state.watched.length)?'Продолжить обучение':'Быстрый старт'}</a><a class="text" href="#pdf">Все руководства ${icons.arrow}</a></div></div>
 <div class="sectitle"><h2>Видеоуроки</h2>${bar(state.watched.length,24,'Пройдено разделов')}</div>
 <p class="muted">Английская озвучка · Субтитры RU / EN · 16 минут</p>
 <div class="modules catalog">${groups.map((name,i)=>`<details open><summary><h3>${name}</h3><span class="go">+</span></summary>${subset(i).map(chapterLink).join('')}</details>`).join('')}
 <div class="extras">${shortcut('trailer','play','Видеопрезентация','Трейлер · RU · 1:18')+shortcut('quick','overview','Быстрый старт','Видео · EN · 2:24')+shortcut('pdf','library','Руководства','11 тем · RU / EN')}</div>
 </div></div>`;
}
const pdfLinks=id=>`<div class="docrow"><span>${docs[id]}</span>${['ru','en'].map(l=>`<a target="_blank" rel="noopener" aria-label="${docs[id]} · PDF ${l}" href="guides/${l}/${id}.pdf">${l.toUpperCase()} ↗</a>`).join('')}</div>`;
function bookshelf(){
 return productCrumb('PDF')+`<div class="wrap solo"><h1>Руководства ORVEYRA</h1><p class="lead">Откройте PDF на русском или английском языке. Документы доступны и без подключения к сети в распакованной копии сайта.</p>${Object.keys(docs).map(pdfLinks).join('')}</div>`;
}
function watch(c){
 const n=c.n,full=!!n,teaser=c===trailer,group=ranges.findIndex(([a,b])=>n>=a&&n<=b),poster=teaser?'art/mist-1440.webp':'shots/'+c.id+'.png';
 const doc=pdfFor[n||c.id]||'User-Guide';
 if(full){state.guide=n;save()}
 return productCrumb(full?groups[group]:c.name)+`<div class="wrap read film"><article class="article">
 <div class="kicker">${full?'Урок '+c.id+' из 24　·　'+c.en:'ORVEYRA'}</div><h1>${c.name}</h1>
 <p class="mission">${teaser?'Как связаны цель года, ежедневные дела и обучение в ORVEYRA.':full?esc(c.task):'Откройте пример с вымышленными данными. Пройдите путь от выбора языка до сохранения резервной копии.'}</p>
 <div class="between meta"><span>${teaser?'1:18 · Русская озвучка':(full?'0:40':'2:24')+' · Английская озвучка'}</span>
 <label>Субтитры <select id="captions"><option>RU</option><option>EN</option><option>Выкл.</option></select></label></div>
 <video aria-label="${esc(c.name)}" controls playsinline preload="none" poster="${poster}" src="media/${c.id}.mp4"></video>
 <div class="between below"><a class="text" href="media/${c.id}.mp4" target="_blank" rel="noopener">Открыть MP4 ↗</a>${teaser?'':`<a class="text" href="${poster}" target="_blank" rel="noopener">Снимок экрана ↗</a>`}</div>
 <div class="steps"><h2>${teaser?'О презентации':'Пошаговая практика'}</h2>
 ${teaser?'':`<p class="muted">Нажмите на время, чтобы перейти к нужному действию в видео.</p>`}
 ${teaser?`<p>${esc(c.tracks.RU.map(x=>x[2]).join(' '))}</p>`:c.steps.map(([title,text],i)=>`<div class="step"><button data-seek="${i*8}" aria-label="Перейти к шагу ${i+1}">${Math.floor(i*8/60)}:${num(i*8%60)}</button><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></div>`).join('')}
 </div>
 ${pdfLinks(doc)}
 <div class="lessonend">${full?'<button id="review" class="btn"></button>':'<a class="text" href="#guide">Все уроки</a>'}
 <a class="text" href="#${teaser?'quick':n===24?'guide':'guide-'+((n||0)+1)}">${teaser?'Быстрый старт':n===24?'Вернуться к разделам':chapters[n||0].name} →</a></div>
 </article><aside class="rail"><div class="kicker">${full?groups[group]:'Знакомство'}</div>
 ${full?subset(group).map(x=>`<a class="${x===c?'here':''}" href="#guide-${x.n}">${x.id}　${x.name}</a>`).join(''):'<a href="#trailer">Видеопрезентация</a><a href="#quick">Быстрый старт</a>'}
 <a href="#guide">Все 24 раздела ↗</a><a href="#pdf">Руководства PDF ↗</a>
 ${full?lessons.filter(l=>l.ref===n).map(l=>`<a href="#lesson-${l.n}">Веб-дизайн · ${l.name} ↗</a>`).join(''):''}</aside></div>`;
}
function bindVideo(c){
 const v=$('video'),s=$('#captions');
 const added=[];
 if(typeof VTTCue!=='undefined'){
 for(const lang of ['RU','EN']){
 const t=v.addTextTrack('subtitles',lang==='RU'?'Русский':'English',lang.toLowerCase());
 t.mode='hidden';
 for(const [a,b,txt] of c.tracks[lang]) t.addCue(new VTTCue(a,b,txt));
 added.push(t);
 }
 s.value=['RU','EN','Выкл.'].includes(state.cc)?state.cc:'RU';
 const apply=()=>Array.from(v.textTracks).forEach(t=>{t.mode=added[s.selectedIndex]===t?'showing':'disabled'});
 apply();v.onloadedmetadata=apply;
 s.onchange=()=>{state.cc=s.value;save();apply()};
 v.textTracks.onchange=()=>{if(v.readyState){const i=added.findIndex(t=>t.mode==='showing');s.selectedIndex=i<0?2:i}};
 }else{s.parentNode.textContent='Текст под видео'}
 for(const el of $$('[data-seek]'))el.onclick=()=>{
 v.currentTime=+el.dataset.seek;v.scrollIntoView({block:'center'});v.play().catch(()=>v.focus())};
 const b=$('#review');if(!b)return;
 const sync=()=>{b.setAttribute('aria-pressed',String(complete(c.n)));b.textContent=complete(c.n)?'✓ Пройдено · отменить':'Отметить пройденным'};
 b.onclick=()=>{state.watched=complete(c.n)?state.watched.filter(n=>n!==c.n):[...state.watched,c.n];save();sync()};sync();
}

const section=i=>lessons.filter(l=>l.m===i);
const last=()=>lessons.find(l=>l.n===state.last&&!state.done.includes(l.n))||lessons.find(l=>!state.done.includes(l.n));
const next='<span aria-hidden="true">→</span>';
function overview(){
  const target=last();
  return `<div class="wrap directory"><div class="crumb"><a href="#home">← Направления</a> / Электронный конспект</div><div class="intro autumn"><div class="eyebrow">Реклама и дизайн · III курс</div><h1>Веб-дизайн и фронтенд</h1><p>16 лекций с практикой на примере ORVEYRA. После каждого модуля можно проверить себя.</p>
  <div class="chips"><a class="btn" href="#${target?'lesson-'+target.n:'final'}">${!target?'Итоговый тест':state.last?'Продолжить':'Начать обучение'} ${next}</a><a class="text" href="#lab">Редактор кода ${icons.arrow}</a></div></div>
  <section id="course" class="program"><div class="sectitle"><h2>Программа курса</h2><div class="progress"><progress aria-label="Пройдено лекций" max="16" value="${state.done.length}"></progress>${state.done.length} из 16 лекций</div></div>
  <div class="modules">${modules.map((m,i)=>`<details open id="mod-${i+1}"><summary>
  <div class="tile">${icons[['analytics','mandala','projects','career'][i]]}</div>
  <div><div class="tag">Модуль ${num(i+1)}　/　${section(i).length} ${i===2?'лекций':'лекции'}</div><h3>${m}</h3></div><span class="go" aria-hidden="true">+</span></summary>
  ${section(i).map(l=>`<a class="lessonLink ${state.done.includes(l.n)?'done':''}" href="#lesson-${l.n}"><span class="number">${num(l.n)}</span>${l.name}<span>${state.done.includes(l.n)?'✓':'↗'}</span></a>`).join('')}
  <a class="lessonLink" href="#test-${i+1}">Тест по модулю<span>${best('test-'+(i+1),section(i).length)} →</span></a></details>`).join('')}</div>
  <a class="exam" href="#final">Итоговый тест <small>${best('final',8)||'8 вопросов'}</small><span class="go">↗</span></a></section></div>`;
}
function best(id,total){return Number.isInteger(state.scores[id])?'Лучший результат '+state.scores[id]+' / '+total:''}
const crumb=s=>`<div class="wrap crumb"><a href="#course">← Программа</a> / ${s}</div>`;
const editor=()=>`<div class="lab"><textarea id="code" aria-label="Код примера" spellcheck="false" autocapitalize="off"></textarea><div class="mode"><button class="btn" id="run">Запустить ▶</button><button class="text" id="reset">Вернуть пример</button><span class="mono">HTML · CSS · JS</span></div><iframe sandbox="allow-scripts" title="Результат выполнения кода" referrerpolicy="no-referrer"></iframe></div><span id="runstate" role="status"></span>`;
function run(){
  const code=$('#code').value, frame=$('.lab iframe');
  frame.srcdoc=`<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{padding:10px;font:16px/1.5 system-ui;color:#202A25;overflow-wrap:anywhere}button,input{font:inherit;padding:8px 12px;border:1px solid #718668;border-radius:8px;max-width:100%;box-sizing:border-box}button{cursor:pointer}h1,h2{line-height:1.15}</style><script>addEventListener('error',function(e){const p=document.createElement('p');p.style.color='#941a17';p.textContent=e.message;document.body.append(p)})</script></head><body>${code}</body></html>`;
  $('#runstate').textContent='Предпросмотр обновлён. Черновики хранятся до перезагрузки страницы.';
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
 return `<h2>Сравнение подходов</h2><table><thead><tr><th>Критерий</th><th>HTML, CSS, JS</th><th>No-Code</th></tr></thead><tbody>${[
 ['Дизайн','Своя разметка и стили','В пределах редактора'],['Срок запуска','Нужно время на вёрстку','Быстрый старт из блоков'],['Поддержка','Время разработчика','Правки редактора и тариф'],['SEO и аналитика','Свой код и события','Встроенные настройки и интеграции'],['Сложная логика','Свой код и сервер по задаче','Зависимость от возможностей платформы']
 ].map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
}
function lecture(l){
  const group=section(l.m), link=group.at(-1)===l?'test-'+(l.m+1):'lesson-'+(l.n+1);
  state.last=l.n;save();
  return crumb('Модуль '+num(l.m+1))+`<div class="wrap read"><article class="article"><div class="kicker">Лекция ${num(l.n)} из 16</div><h1>${l.title}</h1><p class="lead">${l.lead}</p>
  ${l.parts.map(([h,p])=>`<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join('')}${l.n===14?comparison():''}
  <a class="case" href="#guide-${l.ref}">${icons.play} Экран приложения · ${chapters[l.ref-1].name} ↗</a>
  <section class="box"><h2>Практика</h2><p>${esc(l.task)}</p>${editor()}<details><summary>Как проверить себя</summary><p>${esc(l.check)}</p></details></section>
  <div class="lessonend"><button id="mark" class="btn"></button><a class="text" href="#${link}">${link.startsWith('test')?'Тест по модулю':'Следующая лекция'} →</a></div></article>
  <aside class="rail"><div class="kicker">Модуль ${num(l.m+1)}</div>${group.map(x=>`<a class="${l===x?'here':''}" href="#lesson-${x.n}">${num(x.n)}　${x.name}</a>`).join('')}<a href="#test-${l.m+1}">Тест по модулю ↗</a></aside></div>`;
}
function mark(n){
  const b=$('#mark');
  function reflect(){let on=state.done.includes(n);b.textContent=on?'✓ Пройдено · отменить':'Отметить пройденной';b.setAttribute('aria-pressed',String(on))}
  reflect();
  b.onclick=()=>{state.done=state.done.includes(n)?state.done.filter(x=>x!==n):[...state.done,n];save();reflect()};
}
function lab(){
  return crumb('Редактор')+`<div class="wrap solo"><div class="kicker">Практика</div><h1>Редактор кода</h1><p class="lead">Выберите пример и измените его. Код выполняется в отдельной области без доступа к прогрессу курса.</p><div class="labtop"><select id="example" aria-label="Пример лекции">${lessons.map(l=>`<option value="${l.n}">${num(l.n)} · ${l.name}</option>`).join('')}</select><a class="text" id="back">Открыть лекцию →</a></div><p id="task"></p>${editor()}</div>`;
}
function quiz(id,idx){
  const isFinal=id==='final';
  const qs=isFinal?final:section(idx).map(l=>l.quiz);
  const title=isFinal?'Итоговый тест':'Тест по модулю '+num(idx+1);
  $('#main').innerHTML=crumb(title)+`<div class="wrap solo"><div class="kicker">Самопроверка</div><h1>${title}</h1><p class="lead">${isFinal?'По два вопроса из каждого модуля':modules[idx]}. Выберите по одному ответу. После проверки можно повторить попытку.</p><div id="best">${best(id,qs.length)}</div><form>
  ${qs.map(([question,options],i)=>{
    const order=[[2,0,1],[0,2,1],[1,2,0],[1,0,2],[2,1,0]][(i+(idx+1)*2)%5];
    return `<fieldset class="question"><legend>${num(i+1)}　${esc(question)}</legend>${order.map(j=>`<label><input required type="radio" name="q${i}" value="${j}">${esc(options[j])}</label>`).join('')}<p class="explain"></p></fieldset>`
  }).join('')}
  <div id="score" role="status"></div><button class="btn">Проверить ответы</button></form>
  <div class="lessonend"><a class="text" href="#course">← К программе</a>${!isFinal?`<a class="text" href="#${idx===3?'final':'lesson-'+section(idx+1)[0].n}">${idx===3?'Итоговый тест':'Следующий модуль'} →</a>`:''}</div></div>`;
  const form=$('form');
  form.onchange=()=>{$('#score').textContent='';$$('.explain').forEach(p=>p.textContent='')};
  form.onsubmit=e=>{
    e.preventDefault();let score=0;const data=new FormData(form);
    $$('.explain').forEach((el,i)=>{
      const ok=data.get('q'+i)==='0';if(ok)score++;
      el.className='explain '+(ok?'yes':'no');
      el.textContent=(ok?'Верно. ':'Верный ответ — «'+qs[i][1][0]+'». ')+qs[i][2];
    });
    state.scores[id]=Math.max(score,state.scores[id]||0);save();
    $('#best').textContent=best(id,qs.length);
    $('#score').textContent=`Верно ${score} из ${qs.length}. Пояснения даны под каждым вопросом.`;
    $('#score').scrollIntoView({block:'center'});
  };
}
const dialog=$('#search');
function results(){
  const words=$('#query').value.toLowerCase().trim().split(/\s+/);
  const match=lessons.filter(l=>words.every(w=>[l.title,l.name,l.lead,...l.parts.flat(),l.task,l.code,modules[l.m]].join(' ').toLowerCase().includes(w)));
  const more=chapters.concat(quick,trailer).filter(l=>words.every(w=>[l.name,l.en,l.task,...(l.steps||[]).flat()].join(' ').toLowerCase().includes(w)));
  $('#results').innerHTML=match.map(l=>`<a class="lessonLink" href="#lesson-${l.n}"><span class="number">Веб ${num(l.n)}</span>${l.title}</a>`).join('') + more.map(c=>`<a class="lessonLink" href="#${c.n?'guide-'+c.n:c.id}"><span class="number">Видео ${c.n?c.id:''}</span>${c.name}</a>`).join('')||'<p>Ничего не найдено. Попробуйте «сетка» или «HTML».</p>';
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
if(location.protocol==='file:' && decodeURI(location.pathname).includes('/02 — ORVEYRA Academy/'))$('#other').href='../../01 — ORVEYRA Academic Website/orveyra-academic/index.html';

const languageLink = $('#switchLanguage');
const languageBase = languageLink.getAttribute('href');
function keepSection(){languageLink.href=languageBase+location.hash}
window.addEventListener('hashchange',keepSection);
keepSection();

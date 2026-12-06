document.querySelectorAll('.toggle').forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open',!open)}));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{const b=document.querySelector('.toggle');if(b){b.setAttribute('aria-expanded','false');document.querySelector('#nav').classList.remove('open')}}));document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('[data-category]').forEach(c=>c.hidden=b.dataset.filter!=='すべて'&&c.dataset.category!==b.dataset.filter);resizeThumbnails();const carousel=document.querySelector('#demo-cards');if(carousel){carousel.scrollTo({left:0,behavior:'instant'});carousel.dispatchEvent(new Event('scroll'))}}));document.querySelectorAll('form.demo-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.form-result').textContent='試作のため送信されません'}));
const dialog=document.querySelector('.preview-dialog');
if(dialog){
  const frame=dialog.querySelector('iframe');
  const area=dialog.querySelector('.preview-area');
  let activeCard=null;
  function closePreview(){dialog.close()}
  document.querySelectorAll('.card-preview').forEach(button=>button.addEventListener('click',()=>{
    activeCard=button.closest('[data-url]');
    frame.src=activeCard.dataset.url;
    frame.title=activeCard.dataset.name;
    area.classList.remove('mobile');
    dialog.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width==='pc')));
    dialog.showModal();
    document.body.classList.add('preview-open');
  }));
  dialog.querySelectorAll('[data-width]').forEach(button=>button.addEventListener('click',()=>{
    area.classList.toggle('mobile',button.dataset.width==='mobile');
    dialog.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }));
  dialog.querySelector('.preview-close').addEventListener('click',closePreview);
  dialog.addEventListener('close',()=>{frame.removeAttribute('src');document.body.classList.remove('preview-open')});
  dialog.querySelector('.consult').addEventListener('click',()=>{
    location.href='contact.html?'+new URLSearchParams({topic:'web',design:activeCard.dataset.name}).toString();
  });
}
function resizeThumbnails(){document.querySelectorAll('.screen').forEach(screen=>{const base=screen.classList.contains('phone-screen')?390:1280;screen.style.setProperty('--thumb-scale',screen.clientWidth/base);screen.classList.add('scaled')})}
window.addEventListener('resize',resizeThumbnails);
resizeThumbnails();
document.querySelectorAll('.screen iframe').forEach(frame=>{
  frame.addEventListener('error',()=>frame.classList.add('failed'));
  if(frame.src.startsWith('https://')){
    const timer=setTimeout(()=>frame.classList.add('failed'),10000);
    frame.addEventListener('load',()=>{clearTimeout(timer);frame.classList.remove('failed')});
  }
});
const header=document.querySelector('header');
if(document.body.classList.contains('home')){
  const updateHeader=()=>header.classList.toggle('scrolled',window.scrollY>=document.querySelector('.hero').offsetHeight-56);
  window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
  const toggle=header.querySelector('.toggle');
  toggle.addEventListener('click',()=>header.classList.toggle('menu-open',toggle.getAttribute('aria-expanded')==='true'));
  header.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>header.classList.remove('menu-open')));
  const video=document.querySelector('.hero video');
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateMotion(){if(motion.matches)video.pause();else video.play().catch(()=>{});}
  updateMotion();motion.addEventListener('change',updateMotion);
}

const contactForm=document.querySelector('form.demo-form');
if(contactForm){
  const params=new URLSearchParams(location.search);
  const topic=contactForm.elements.topic;
  if([...topic.options].some(option=>option.value===params.get('topic'))) topic.value=params.get('topic');
  if(params.has('design')) contactForm.elements.design.value=params.get('design');
}

// 共通メニューはページのファイルを変更せず表示順を統一する。
if(document.body.classList.contains('home')){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const band=document.querySelector('.analytics-band'), webBand=document.querySelector('.web-band'), body=document.querySelector('#mock-body');
 const names=['フォロワー','視聴数','いいね','保存','投稿数'], totals=[2480,48210,3912,640,36], growth=['12.4','36.8','28.1','41.5','20.0'];
 const waves=[
 [32,34,33,36,38,37,40,42,41,45,47,46,50,52,51,55,57,56,60,63,62,66,68,67,71,74,73,77],
 [920,960,940,1020,1070,1040,1130,1180,1150,1260,1310,1280,1380,1430,1390,1520,1590,1540,1640,1730,1700,1810,1890,1840,1960,2040,2000,2130],
 [62,65,64,70,73,71,77,80,78,84,88,86,93,96,94,101,105,103,110,115,113,120,124,122,130,135,133,140],
 [9,10,9,11,12,11,13,14,13,15,16,15,17,18,17,19,20,19,21,22,21,23,24,23,25,26,25,28],
 [1,1.1,1,1.2,1.3,1.2,1.4,1.5,1.4,1.6,1.7,1.6,1.8,1.9,1.8,2,2.1,2,2.2,2.3,2.2,2.4,2.5,2.4,2.6,2.7,2.6,2.8]];
 const ratios=[.44,.38,.18], sns=['Instagram','TikTok','Threads'];
 const community=[{name:'保存率',formula:'保存 ÷ 視聴数',author:'アカウントA',count:1284},{name:'フォロー率',formula:'フォロー ÷ 視聴数',author:'アカウントC',count:862},{name:'完走率',formula:'最後まで見た数 ÷ 視聴数',author:'アカウントD',count:517}];
 let selected=1, view='home', added=new Set(), activeSNS=-1, visible=false, webVisible=false, hovering=false, interacted=0, timer=0, graphRAF=0, typing=[];
 const clearTyping=()=>{typing.forEach(clearTimeout);typing=[]};
 function scaleFor(series,percent=false){
  const all=series.flat(),low=Math.min(...all),high=Math.max(...all),span=high-low;
  const unit=percent?.1:1,needed=Math.max(span/.7,unit*2),base=10**Math.floor(Math.log10(needed/2));
  const steps=[];for(let power=-1;power<=2;power++)for(const factor of [1,2,2.5,5]){const step=factor*base*10**power;if(step>=unit&&Math.abs(step/unit-Math.round(step/unit))<1e-7)steps.push(step)}
  let best;
  for(const step of steps.sort((a,b)=>a-b)){
   const range=step*2,increment=Math.max(unit,Math.ceil(step/(2*unit)-1e-9)*unit),first=Math.ceil((high-.85*range)/increment-1e-9),last=Math.floor((low-.15*range)/increment+1e-9);
   for(let n=first;n<=last;n++){
    const min=n*increment,score=Math.abs((low+high)/2-(min+step));
    if(!best||range<best.range-1e-9||(Math.abs(range-best.range)<1e-9&&((min>=0&&best.min<0)||((min>=0)===(best.min>=0)&&score<best.score))))best={min,max:min+range,range,score};
   }
  }
  return best;
 }
 function axisLabels(scale,percent=false){return [scale.max,(scale.max+scale.min)/2,scale.min].map(v=>percent?v.toFixed(1)+'%':Math.round(v).toLocaleString('ja-JP'))}
 function graphY(v,scale){return 140-(v-scale.min)/(scale.max-scale.min)*140}
 function points(values,scale){return values.map((v,i)=>`${i*1000/27},${graphY(v,scale)}`).join(' ')}
 const dates='<div class="graph-dates"><span>11/8</span><span>11/12</span><span>11/16</span><span>11/20</span><span>11/24</span><span>11/28</span><span>12/4</span></div>';
 function axisMarkup(labels){return `<div class="graph-axis">${labels.map(x=>`<span>${x}</span>`).join('')}</div>`}
 function graphMarkup(){return `<div class="graph-plot"><div class="mock-graph" tabindex="0" aria-label="グラフ"><svg viewBox="0 0 1000 140" preserveAspectRatio="none"><g stroke="#e8e9eb"><path d="M0 0H1000 M0 70H1000 M0 140H1000"/></g><g class="graph-lines"></g><line class="cross" y1="0" y2="140" stroke="#858d97" visibility="hidden"/><circle class="dot" r="4" fill="#25364d" visibility="hidden"/></svg><span class="graph-tip"></span></div>${axisMarkup(['','',''])}</div>${dates}`}
 function drawGraph(animate=false){const root=body.querySelector('.mock-graph');if(!root)return;const values=waves[selected],lines=root.querySelector('.graph-lines'),previous=lines.querySelector('polyline')?.getAttribute('points');let targets=activeSNS<0?[values]:ratios.map(r=>values.map(v=>v*r));const scale=scaleFor(targets);root.graphScale=scale;lines.innerHTML=targets.map((v,i)=>`<polyline fill="none" stroke="#25364d" stroke-width="${activeSNS===i?3:2}" opacity="${activeSNS<0||activeSNS===i?1:.3}" vector-effect="non-scaling-stroke" points="${points(v,scale)}"/>`).join('')+[...added].map((v,i)=>`<polyline fill="none" stroke="#497665" stroke-width="2" vector-effect="non-scaling-stroke" points="${points(values.map((x,j)=>scale.min+(scale.max-scale.min)*(.2+j*.018+(v+1)*.035)),scale)}"/>`).join('');
 root.parentElement.querySelectorAll('.graph-axis span').forEach((el,i)=>el.textContent=axisLabels(scale)[i]);
 if(animate&&!reduced.matches&&previous&&activeSNS<0){const from=previous.split(' ').map(p=>Number(p.split(',')[1]));const to=values.map(v=>graphY(v,scale)),line=lines.querySelector('polyline'),start=performance.now();cancelAnimationFrame(graphRAF);function frame(now){const t=Math.min(1,(now-start)/500);line.setAttribute('points',to.map((y,i)=>`${i*1000/27},${(from[i]??y)+(y-(from[i]??y))*t}`).join(' '));if(t<1&&visible)graphRAF=requestAnimationFrame(frame)}graphRAF=requestAnimationFrame(frame)}
 }
 function renderHome(){body.innerHTML=`<div class="mock-view"><div class="mock-top"><h3>カフェ こもれび</h3><span>すべての SNS ▾　 28日間 ▾</span></div><div class="mock-cards">${names.map((n,i)=>`<button class="mock-card ${i===selected?'selected':''}" data-metric="${i}"><small>${n}</small><strong>${totals[i].toLocaleString()}</strong><span class="mock-up">↑${growth[i]}%</span></button>`).join('')}</div><div class="mock-panel"><h4>${names[selected]}　<small class="mock-muted">1日ごと</small></h4>${graphMarkup()}</div><div class="mock-halves"><div class="mock-panel"><h4>SNS ごと</h4>${sns.map((n,i)=>`<div class="mock-row sns-row" data-sns="${i}"><span>${n}</span><span>${['21,340','18,420','8,450'][i]}</span></div>`).join('')}</div><div class="mock-panel"><h4>人気の投稿</h4><div class="mock-row">季節のケーキ3種 <b>4,280</b></div><div class="mock-row">朝のモーニングセット <b>3,640</b></div><div class="mock-row">店内の様子 <b>2,980</b></div></div></div></div>`;drawGraph();wireGraph()}
 function chooseMetric(i){if(view!=='home')return;selected=i;body.querySelectorAll('.mock-card').forEach((x,j)=>x.classList.toggle('selected',i===j));body.querySelector('.mock-panel h4').innerHTML=`${names[i]}　<small class="mock-muted">1日ごと</small>`;drawGraph(true)}
 function wireGraph(){const g=body.querySelector('.mock-graph');if(!g)return;g.addEventListener('pointermove',e=>{const rect=g.getBoundingClientRect(),i=Math.max(0,Math.min(27,Math.round((e.clientX-rect.left)/rect.width*27))),x=i*1000/27,y=graphY(activeSNS<0?waves[selected][i]:waves[selected][i]*ratios[activeSNS],g.graphScale);const line=g.querySelector('.cross'),dot=g.querySelector('.dot'),tip=g.querySelector('.graph-tip');line.setAttribute('x1',x);line.setAttribute('x2',x);line.setAttribute('visibility','visible');dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('visibility','visible');tip.style.display='block';tip.style.left=`${Math.min(70,i/27*100)}%`;tip.textContent=`${i<23?'11/'+(i+8):'12/'+(i-22)}　${names[selected]} ${waves[selected][i].toLocaleString()}`});g.addEventListener('pointerleave',()=>{g.querySelector('.cross').setAttribute('visibility','hidden');g.querySelector('.dot').setAttribute('visibility','hidden');g.querySelector('.graph-tip').style.display='none'})}
 function renderChart(){const values=waves[3].map(v=>v/20),scale=scaleFor(values,true);body.innerHTML=`<div class="mock-view"><div class="mock-top"><h3>カフェ こもれび全体</h3><span>28日間</span></div><div class="mock-panel"><div class="formula-field"><b>ƒx 指標</b><span>保存率 = 保存 ÷ 視聴数</span></div><h4>保存率　1.3%</h4><div class="graph-plot"><svg class="rate-chart" viewBox="0 0 1000 140" preserveAspectRatio="none"><path d="M0 0H1000 M0 70H1000 M0 140H1000" stroke="#e8e9eb"/><polyline points="${points(values,scale)}" fill="none" stroke="#497665" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>${axisMarkup(axisLabels(scale,true))}</div>${dates}</div></div>`}
 function renderPost(){body.innerHTML=`<div class="mock-view"><div class="mock-top"><h3>投稿を作成</h3><span>カフェ こもれび</span></div><div class="mock-halves"><div class="mock-panel"><h4>本文</h4><div class="mock-field post-text"></div><h4>画像</h4><div class="mock-placeholder">画像 1枚</div><h4>投稿先の SNS</h4><div class="mock-checks">${sns.map(n=>`<span>☐ ${n}</span>`).join('')}</div><h4>日時を予約</h4><div>2026 / 12 / 05　10 : 00</div><button class="mock-button">予約する</button></div><div class="mock-panel"><h4>予約済みの投稿</h4><div class="mock-row">季節のケーキをご紹介</div><div class="mock-row">朝のモーニングセット</div><div class="mock-row">今週のコーヒー</div></div></div></div>`;const text='今週は季節のケーキをご用意しました。\n香り豊かなコーヒーと一緒に、ほっとひと息。\n皆さまのお越しをお待ちしています。\n\n#カフェ #季節のケーキ', field=body.querySelector('.post-text'), checks=body.querySelectorAll('.mock-checks span');if(reduced.matches){field.textContent=text;checks.forEach((c,i)=>c.textContent='☑ '+sns[i]);return} [...text].forEach((c,i)=>typing.push(setTimeout(()=>{field.textContent+=c},i*40)));checks.forEach((c,i)=>typing.push(setTimeout(()=>{c.textContent='☑ '+sns[i]},text.length*40+i*300)));typing.push(setTimeout(()=>body.querySelector('.mock-button')?.classList.add('selected'),text.length*40+1100))}
 function renderCommunity(){body.innerHTML=`<div class="mock-view"><h3>公開された指標</h3><div class="community-grid">${community.map((c,i)=>`<div class="community-card" tabindex="0" data-community="${i}"><b>${c.name}</b><small>${c.formula}</small><small>${c.author}</small><small>使っている人 ${(c.count+(added.has(i)?1:0)).toLocaleString()}</small><button data-add="${i}">${added.has(i)?'追加済み ✓':'チャートに追加'}</button></div>`).join('')}</div><div class="community-plot"><b class="community-title">保存率（カフェ こもれび）</b><div class="graph-plot"><svg class="community-chart" viewBox="0 0 1000 140" preserveAspectRatio="none"><path d="M0 0H1000 M0 46.667H1000 M0 93.333H1000 M0 140H1000" stroke="#e8e9eb"/><path class="community-line" fill="none" stroke="#497665" stroke-width="2" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/></svg>${axisMarkup(['2.0%','1.5%','1.0%','0.5%'])}</div>${dates}</div><h3>分析ノート</h3><div class="mock-panel community-note" tabindex="0"><div class="community-note-text"><b>朝の投稿で保存率が2倍に</b><span>アカウントB</span><span class="heart">♡ 86</span></div><svg width="160" height="32" viewBox="0 0 100 24"><path d="M0 20 L20 18 L35 19 L50 12 L65 14 L80 6 L100 2" fill="none" stroke="#497665" stroke-width="2"/></svg></div><div class="mock-panel average" tabindex="0"><b class="average-heading">同じ業種の平均</b><div class="average-content"><div class="average-rows"><div><span>カフェ 42店の平均 1.1%</span><div class="average-track"><div class="average-bar average-bar-peer"></div></div></div><div><span>こもれび 1.6%</span><div class="average-track"><div class="average-bar average-bar-own"></div></div></div></div><span class="average-rank">上位30%</span></div></div></div>`;previewCommunity(0,false);communityFocus=-1}
 let communityFocus=-1;function previewCommunity(i,animate=true){communityFocus=i;const line=body.querySelector('.community-line');if(line){const values=waves[i].map(v=>.75+(v-Math.min(...waves[i]))/(Math.max(...waves[i])-Math.min(...waves[i]))),scale={min:.5,max:2};line.setAttribute('d','M'+points(values,scale).replaceAll(' ',' L'));body.querySelector('.community-title').textContent=community[i].name+'（カフェ こもれび）';body.querySelectorAll('.community-plot .graph-axis span').forEach((el,j)=>el.textContent=(scale.max-j*.5).toFixed(1)+'%');if(animate&&!reduced.matches){line.style.opacity='0';requestAnimationFrame(()=>{line.style.transition='opacity .5s';line.style.opacity='1'})}}}
 function changeView(v){if(v===view)return;clearTyping();view=v;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===v));if(v==='home')renderHome();if(v==='chart')renderChart();if(v==='post')renderPost();if(v==='community')renderCommunity()}
 document.querySelectorAll('[data-view]').forEach(b=>{b.addEventListener('click',()=>changeView(b.dataset.view));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')changeView(b.dataset.view)})});
 body.addEventListener('pointerover',e=>{const card=e.target.closest('[data-metric]'),row=e.target.closest('[data-sns]'),communityCard=e.target.closest('[data-community]');if(card&&e.pointerType==='mouse')chooseMetric(+card.dataset.metric);if(row&&e.pointerType==='mouse'){activeSNS=+row.dataset.sns;body.querySelectorAll('.sns-row').forEach((x,i)=>x.style.opacity=i===activeSNS?'1':'.3');drawGraph()}if(communityCard&&e.pointerType==='mouse')previewCommunity(+communityCard.dataset.community)});
 body.addEventListener('pointerout',e=>{const row=e.target.closest('[data-sns]');if(row&&!row.contains(e.relatedTarget)){activeSNS=-1;body.querySelectorAll('.sns-row').forEach(x=>x.style.opacity='1');drawGraph()}});
 body.addEventListener('click',e=>{const metric=e.target.closest('[data-metric]'),add=e.target.closest('[data-add]'),c=e.target.closest('[data-community]');if(metric)chooseMetric(+metric.dataset.metric);if(add){added.add(+add.dataset.add);renderCommunity();previewCommunity(+add.dataset.add)}else if(c){const i=+c.dataset.community;if(communityFocus===i){added.add(i);renderCommunity()}else previewCommunity(i)}});
 band.addEventListener('pointerenter',()=>{hovering=true});band.addEventListener('pointerleave',()=>{hovering=false;interacted=performance.now()});band.addEventListener('pointerdown',()=>{interacted=performance.now()});
 renderHome();
 const demos=[['食堂 こもれび','demos/restaurant/index.html','restaurant'],['みどり台工務店','demos/construction/index.html','construction'],['さくら通り整骨院','demos/seikotsu/index.html','seikotsu'],['ゴルフ練習場','https://kims321.github.io/golf-sample/','golf']];let demo=0, demoHover=false, target=0,pos=0, demoRAF=0;
 const demoWindow=document.querySelector('.demo-window'), demoImage=demoWindow.querySelector('img'),phoneImage=document.querySelector('.demo-phone img');
 function changeDemo(i){demo=i;document.querySelectorAll('[data-demo]').forEach((b,j)=>b.classList.toggle('selected',i===j));demoImage.style.opacity=phoneImage.style.opacity='0';setTimeout(()=>{demoImage.src=phoneImage.src=`images/demo-full-${demos[i][2]}.jpg`;demoImage.style.opacity=phoneImage.style.opacity='1'},200)}
 document.querySelectorAll('[data-demo]').forEach(b=>{b.addEventListener('click',()=>changeDemo(+b.dataset.demo));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')changeDemo(+b.dataset.demo)})});
 demoWindow.parentElement.parentElement.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;demoHover=true;const r=demoWindow.getBoundingClientRect();target=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))});document.querySelector('.demo-display').addEventListener('pointerleave',()=>{demoHover=false});
 function animateDemo(){if(!webVisible||reduced.matches)return;if(!demoHover){const rect=webBand.getBoundingClientRect();target=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)))}pos+=(target-pos)*.12;demoImage.style.transform=`translateY(${-pos*Math.max(0,demoImage.offsetHeight-demoWindow.clientHeight)}px)`;demoRAF=requestAnimationFrame(animateDemo)}
 function openDemo(){const d=document.querySelector('.preview-dialog'),area=d.querySelector('.preview-area'),frame=d.querySelector('iframe');frame.src=demos[demo][1];frame.title=demos[demo][0];area.classList.remove('mobile');d.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width==='pc')));d.showModal();document.body.classList.add('preview-open')}
 document.querySelectorAll('.open-demo,.demo-display').forEach(b=>b.addEventListener('click',openDemo));
 // 既存プレビューの相談ボタンに選択中のデザインを渡す。
 const consult=document.querySelector('.preview-dialog .consult');consult.replaceWith(consult.cloneNode(true));document.querySelector('.preview-dialog .consult').addEventListener('click',()=>{location.href='contact.html?'+new URLSearchParams({topic:'web',design:demos[demo][0]})});
 const canvas=document.querySelector('.home-contact canvas'),ctx=canvas.getContext('2d');let contactVisible=false,contactRAF=0,mouse={x:-1000,y:-1000},at={x:-1000,y:-1000};
 canvas.parentElement.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});canvas.parentElement.addEventListener('pointerleave',()=>{mouse={x:-1000,y:-1000}});
 function drawContact(now){if(!contactVisible||reduced.matches)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}at.x+=(mouse.x-at.x)*.12;at.y+=(mouse.y-at.y)*.12;ctx.clearRect(0,0,w,h);for(let n=0;n<14;n++){ctx.beginPath();ctx.strokeStyle=`rgba(255,255,255,${.15+n/70})`;for(let x=0;x<=w;x+=8){let y=h*(.15+n*.055)+Math.sin(x/110+now/3000+n)*7;const distance=Math.hypot(x-at.x,y-at.y);y+=(at.y-y)*Math.max(0,1-distance/180)*.35;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}contactRAF=requestAnimationFrame(drawContact)}
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('visible',e.isIntersecting);if(e.target===band){visible=e.isIntersecting;if(visible){interacted=performance.now();if(!reduced.matches){body.querySelectorAll('.graph-lines polyline').forEach(line=>{line.classList.remove('line-enter');void line.getBoundingClientRect();line.classList.add('line-enter')});body.querySelectorAll('.mock-card strong').forEach((el,i)=>{const start=performance.now();function count(now){if(!visible)return;const t=Math.min(1,(now-start)/800);el.textContent=Math.round(t*totals[i]).toLocaleString();if(t<1)requestAnimationFrame(count)}requestAnimationFrame(count)})}}}if(e.target===canvas.parentElement){contactVisible=e.isIntersecting;cancelAnimationFrame(contactRAF);if(contactVisible&&!reduced.matches)contactRAF=requestAnimationFrame(drawContact)}}),{threshold:.15});[band,canvas.parentElement].forEach(x=>observer.observe(x));
 const webObserver=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('visible',e.isIntersecting);webVisible=e.isIntersecting;cancelAnimationFrame(demoRAF);if(webVisible&&!reduced.matches)demoRAF=requestAnimationFrame(animateDemo)}));webObserver.observe(webBand);
 reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(demoRAF);cancelAnimationFrame(contactRAF);clearTyping();if(view==='post')renderPost();demoImage.style.transform='';ctx.clearRect(0,0,canvas.width,canvas.height)}else{if(webVisible)demoRAF=requestAnimationFrame(animateDemo);if(contactVisible)contactRAF=requestAnimationFrame(drawContact)}});
 timer=setInterval(()=>{if(visible&&!reduced.matches&&!hovering&&view==='home'&&performance.now()-interacted>=4000){chooseMetric((selected+1)%5);interacted=performance.now()+1000}},1000);
}

// The demo carousel keeps native scrolling for touch and trackpads.
(()=>{const track=document.querySelector('#demo-cards');if(!track)return;const prev=document.querySelector('.carousel-prev'),next=document.querySelector('.carousel-next');const update=()=>{prev.disabled=track.scrollLeft<=1;next.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-1};const move=direction=>{const cards=[...track.querySelectorAll('.card:not([hidden])')];if(!cards.length)return;const x=track.scrollLeft;const target=direction>0?cards.find(c=>c.offsetLeft-track.offsetLeft>x+2):cards.slice().reverse().find(c=>c.offsetLeft-track.offsetLeft<x-2);track.scrollTo({left:target?target.offsetLeft-track.offsetLeft:(direction>0?track.scrollWidth:0),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));track.addEventListener('scroll',update,{passive:true});new ResizeObserver(update).observe(track);let startX,startScroll,dragging=false;track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;startX=e.clientX;startScroll=track.scrollLeft;dragging=false});track.addEventListener('pointermove',e=>{if(startX===undefined)return;if(Math.abs(e.clientX-startX)>5){dragging=true;track.classList.add('dragging');track.setPointerCapture(e.pointerId);track.scrollLeft=startScroll-(e.clientX-startX)}});const end=()=>{startX=undefined;track.classList.remove('dragging')};track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);track.addEventListener('click',e=>{if(dragging){e.preventDefault();e.stopPropagation();dragging=false}},true);update()})();

(() => {
  const root = document.querySelector('#feature-demo');
  if (!root) return;
  const choices = [...document.querySelectorAll('.feature-choice')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let cleanup = () => {};
  const photos = ['work-house.png','work-kitchen.png','work-deck.png','living.png','kitchen.png','deck.png'];
  const button = (text, attrs = '') => `<button type="button" ${attrs}>${text}</button>`;
  function show(index) {
    cleanup(); cleanup = () => {};
    choices.forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)));
    root.scrollTop = 0;
    if (index === 0) calendar();
    if (index === 1) form();
    if (index === 2) language();
    if (index === 3) calculator();
    if (index === 4) filter();
    if (index === 5) scrollDemo();
    if (index === 6) house();
    if (index === 7) member();
    if (index === 8) chat();
  }
  function calendar() {
    const now = new Date(), year = now.getFullYear(), month = now.getMonth();
    const start = new Date(year, month, 1).getDay(), days = new Date(year, month + 1, 0).getDate();
    root.innerHTML = `<div class="fd-inner"><h3>予約カレンダー</h3><h4>${year}年 ${month + 1}月</h4><div class="fd-calendar">${['日','月','火','水','木','金','土'].map(x => `<b>${x}</b>`).join('')}${'<span></span>'.repeat(start)}${Array.from({length: days}, (_, i) => button(i + 1, `data-day="${i + 1}" ${((i + 1) % 5 === 0 || new Date(year, month, i + 1).setHours(23,59,59,999) < now.getTime()) ? 'disabled' : ''}`)).join('')}</div><div class="fd-times"></div><p class="fd-result" aria-live="polite"></p></div>`;
    root.querySelectorAll('[data-day]').forEach(el => el.onclick = () => {
      root.querySelectorAll('[data-day]').forEach(b => b.classList.remove('active')); el.classList.add('active');
      root.querySelector('.fd-result').textContent = '';
      const times = root.querySelector('.fd-times'); times.innerHTML = `<p>${month + 1}月${el.dataset.day}日</p><div class="fd-pills">${Array.from({length:8}, (_, i) => button(`${i + 10}:00`, `data-time="${i + 10}:00"`)).join('')}</div>`;
      times.querySelectorAll('button').forEach(b => b.onclick = () => { times.querySelectorAll('button').forEach(x => x.classList.remove('active')); b.classList.add('active'); root.querySelector('.fd-result').textContent = `${month + 1}月${el.dataset.day}日 ${b.dataset.time} で予約を受け付けました`; });
    });
  }
  function form() {
    root.innerHTML = `<div class="fd-inner"><h3>お問い合わせフォーム</h3><form class="fd-form" novalidate><label>お名前<input name="name" autocomplete="off"><small></small></label><label>メール<input name="email" type="email" autocomplete="off"><small></small></label><label>内容<textarea name="message" rows="3"></textarea><small></small></label><button>送信</button><p class="fd-result" aria-live="polite"></p></form></div>`;
    const f = root.querySelector('form');
    function validate(input) { const error = !input.value.trim() ? '入力してください。' : input.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) ? 'メールの形を確認してください。' : ''; input.nextElementSibling.textContent = error; input.setAttribute('aria-invalid', String(!!error)); return !error; }
    f.querySelectorAll('input, textarea').forEach(el => el.addEventListener('blur', () => validate(el)));
    f.onsubmit = e => { e.preventDefault(); const valid = [...f.querySelectorAll('input, textarea')].map(validate).every(Boolean); f.querySelector('.fd-result').textContent = valid ? '送信しました（見本のため実際には送られません）' : ''; };
  }
  function language() {
    const langs = [['日本語','食堂 こもれび','旬の食材を使った、ほっとするごはん。','メニューを見る'],['English','Komorebi Dining','Comforting meals made with seasonal ingredients.','View menu'],['中文','木漏日食堂','使用时令食材制作的暖心饭菜。','查看菜单'],['한국어','코모레비 식당','제철 재료로 만든 따뜻한 식사.','메뉴 보기']];
    root.innerHTML = `<div class="fd-inner fd-language"><div class="fd-pills">${langs.map((l,i) => button(l[0], `data-lang="${i}"`)).join('')}</div><div class="fd-language-content"></div></div>`;
    const render = i => { const l = langs[i]; root.querySelector('.fd-language-content').innerHTML = `<h3>${l[1]}</h3><p>${l[2]}</p><button type="button">${l[3]}</button>`; root.querySelectorAll('[data-lang]').forEach((b,j) => b.classList.toggle('active', i === j)); };
    root.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => render(+b.dataset.lang)); render(0);
  }
  function calculator() {
    root.innerHTML = `<div class="fd-inner"><h3>料金シミュレーター</h3><label>ページ数 <strong id="fd-pages">5</strong><input type="range" min="1" max="20" value="5"></label><div class="fd-checks"><label><input type="checkbox" value="30000"> 予約</label><label><input type="checkbox" value="25000"> 多言語</label><label><input type="checkbox" value="20000"> ブログ</label></div><div class="fd-total"><small>例</small><strong></strong></div></div>`;
    const update = () => { const pages = +root.querySelector('[type=range]').value; root.querySelector('#fd-pages').textContent = pages; const total = 40000 + pages * 10000 + [...root.querySelectorAll(':checked')].reduce((a,b) => a + +b.value, 0); root.querySelector('.fd-total strong').textContent = `${total.toLocaleString()}円`; }; root.oninput = update; cleanup = () => { root.oninput = null; }; update();
  }
  function filter() {
    const cats = ['新築','リフォーム','外構','新築','リフォーム','外構'];
    root.innerHTML = `<div class="fd-inner"><h3>施工例</h3><div class="fd-pills">${['すべて','新築','リフォーム','外構'].map(x => button(x, `data-cat="${x}"`)).join('')}</div><div class="fd-cards">${photos.map((p,i) => `<article data-category="${cats[i]}"><img src="demos/construction/images/${p}" alt=""><span>${cats[i]}</span></article>`).join('')}</div></div>`;
    root.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { root.querySelectorAll('[data-cat]').forEach(x => x.classList.toggle('active', x === b)); root.querySelectorAll('.fd-cards article').forEach(card => { card.hidden = b.dataset.cat !== 'すべて' && b.dataset.cat !== card.dataset.category; if (!card.hidden && card.animate && !reduced.matches) card.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:300}); }); }); root.querySelector('[data-cat]').click();
  }
  function scrollDemo() {
    root.innerHTML = `<div class="fd-scroll" tabindex="0" aria-label="スクロールで動く演出"><div class="fd-scroll-intro"><h3>スクロールで動く演出</h3><span>↓</span></div><div class="fd-scroll-photo"><img src="demos/construction/images/work-house.png" alt=""></div><div class="fd-reveal"><h3>暮らしを、つくる。</h3><p>みどり台工務店</p></div></div>`;
    const box = root.querySelector('.fd-scroll'), img = box.querySelector('img'), text = box.querySelector('.fd-reveal');
    const update = () => { if (reduced.matches) return; img.style.transform = `translateY(${Math.min(box.scrollTop * .15, 70)}px) scale(1.2)`; const visible = text.getBoundingClientRect().top < box.getBoundingClientRect().bottom - 20; text.classList.toggle('visible', visible); }; box.addEventListener('scroll', update); update();
  }
  function house() {
    root.innerHTML = `<div class="fd-house-scene" aria-label="ドラッグで回せる家の模型"><div class="fd-house" role="img" aria-label="家の模型"><div class="fd-wall front"><i></i></div><div class="fd-wall back"></div><div class="fd-wall left"></div><div class="fd-wall right"></div><div class="fd-roof roof-a"></div><div class="fd-roof roof-b"></div></div></div>`;
    const scene = root.querySelector('.fd-house-scene'), model = root.querySelector('.fd-house'); let angle = 25, down = false, last = 0, frame, prev = 0;
    const draw = () => { model.style.transform = `rotateX(-15deg) rotateY(${angle}deg)`; }; draw();
    const tick = t => { if (!down && !reduced.matches && prev) { angle += (t - prev) * .012; draw(); } prev = t; frame = requestAnimationFrame(tick); }; frame = requestAnimationFrame(tick);
    scene.onpointerdown = e => { down = true; last = e.clientX; scene.setPointerCapture(e.pointerId); }; scene.onpointermove = e => { if (down) { angle += (e.clientX - last) * .6; last = e.clientX; draw(); } }; scene.onpointerup = scene.onpointercancel = () => { down = false; }; cleanup = () => cancelAnimationFrame(frame);
  }
  function member() {
    root.innerHTML = `<div class="fd-inner"><h3>会員ページ</h3><form class="fd-form"><label>お名前<input name="name" required autocomplete="off"></label><label>パスワード<input type="password" required autocomplete="off"></label><button>ログイン</button></form></div>`;
    root.querySelector('form').onsubmit = e => { e.preventDefault(); const name = e.currentTarget.elements.name.value; root.innerHTML = '<div class="fd-inner"><h3></h3><h4>予約の履歴</h4><p>12月18日 14:00</p><p>11月12日 10:00</p><h4>お知らせ</h4><p>年末年始の営業時間について</p><button type="button">ログアウト</button></div>'; root.querySelector('h3').textContent = `${name}さんのマイページ`; root.querySelector('button').onclick = member; };
  }
  function chat() {
    const qa = [['営業時間は？','営業時間は10:00〜17:00です。'],['駐車場はある？','駐車場をご用意しています。'],['予約の変更は？','予約の変更はお問い合わせからご連絡ください。']];
    root.innerHTML = `<div class="fd-inner fd-chat"><h3>AIチャット</h3><div class="fd-messages" aria-live="polite"></div><div class="fd-pills">${qa.map((q,i) => button(q[0], `data-question="${i}"`)).join('')}</div><form><input aria-label="質問" placeholder="質問を入力" required autocomplete="off"><button>送信</button></form></div>`;
    let timer; const messages = root.querySelector('.fd-messages');
    function ask(q, idx) { clearInterval(timer); const user = document.createElement('p'); user.className = 'fd-user'; user.textContent = q; messages.append(user); const answer = document.createElement('p'); messages.append(answer); const response = qa[idx]?.[1] || 'お問い合わせからご質問ください。'; if (reduced.matches) answer.textContent = response; else { let i = 0; timer = setInterval(() => { answer.textContent = response.slice(0, ++i); messages.scrollTop = messages.scrollHeight; if (i >= response.length) clearInterval(timer); }, 35); } messages.scrollTop = messages.scrollHeight; }
    root.querySelectorAll('[data-question]').forEach(b => b.onclick = () => ask(b.textContent, +b.dataset.question)); root.querySelector('form').onsubmit = e => { e.preventDefault(); const input = e.currentTarget.querySelector('input'), q = input.value.trim(); if (!q) return; const idx = /営業時間|何時|営業/.test(q) ? 0 : /駐車|車/.test(q) ? 1 : /予約|変更|キャンセル/.test(q) ? 2 : -1; ask(q, idx); input.value = ''; }; cleanup = () => clearInterval(timer);
  }
  choices.forEach((el,i) => { el.addEventListener('click', () => show(i)); el.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches && el.getAttribute('aria-pressed') !== 'true') show(i); }); });
  show(0);
})();

(function(){
'use strict';
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app = $('#app');

/* ---------- Datos guardados en el dispositivo ---------- */
const KEY = 'english-stars-v1';
const blankUser = (name, level, avatar) => ({name, level, avatar, done:{}, drafts:{}, writings:[], days:[]});
const defaults = () => ({v:2, users:[blankUser('Moira','ALL','🦊'), blankUser('Alejandra','B1+','🐼')], current:null, apiKey:'', pack:1, packs:[], generated:{}});
const LEVELS = ['B1','B1+','B2'];
let db;
try {
  const old = JSON.parse(localStorage.getItem(KEY));
  db = Object.assign(defaults(), old);
  if (old && old.v !== 2) { // datos de la primera versión: se conserva el progreso
    db.v = 2;
    const d = defaults().users;
    db.users.forEach((u,i) => { if (/^Hermana /.test(u.name)) u.name = d[i].name; u.level = d[i].level; });
  }
} catch (_) { db = defaults(); }
db.users.forEach(u => delete u.course);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (_) { toast('No se ha podido guardar. Revisa que no estés en navegación privada.'); } };
const user = () => db.users[db.current];

const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function streak(u){
  let n = 0; const d = new Date();
  if (!u.days.includes(today(d))) d.setDate(d.getDate() - 1);
  while (u.days.includes(today(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function record(u, id, pct){
  const prev = u.done[id];
  u.done[id] = {best:Math.max(pct, prev ? prev.best : 0), times:(prev ? prev.times : 0) + 1};
  if (!u.days.includes(today())) u.days.push(today());
  save();
}
const starsFor = (pct) => pct >= 85 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
const totalStars = (u) => Object.values(u.done).reduce((a, d) => a + starsFor(d.best), 0);
const starRow = (pct) => '★★★'.slice(0, starsFor(pct)) + '☆☆☆'.slice(0, 3 - starsFor(pct));

/* ---------- Utilidades de interfaz ---------- */
let player = null, timer = null;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3500);
}
const go = (hash) => { location.hash = hash; };
const SKILLS = {
  listening:{icon:'🎧', title:'Listening', es:'Escucha y responde', cls:'c-listen'},
  reading:{icon:'📖', title:'Reading', es:'Lee y comprende', cls:'c-read'},
  writing:{icon:'✍️', title:'Writing', es:'Escribe y mejora', cls:'c-write'}
};
const levelName = (l) => l === 'ALL' ? 'B1 · B1+ · B2' : l;
const matches = (item, level) => level === 'ALL' || item.level === level;
/* Ejercicios de la tanda activa y búsqueda en todas */
const base = (skill) => ({listening:window.LISTENING, reading:window.READING, writing:window.WRITING})[skill];
const items = (skill) => { const p = db.packs.find(p => p.n === db.pack); return p ? p[skill] : base(skill).slice().sort((a,b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level)); };
const findItem = (skill, id) => [base(skill), ...db.packs.map(p => p[skill])].flat().find(x => x.id === id);
const header = (title, back, cls='') => `<header class="bar ${cls}"><a class="back" href="#${back}" aria-label="Volver">‹</a><h1>${esc(title)}</h1>
  <a class="who" href="#perfiles" aria-label="Cambiar de perfil">${user() ? user().avatar : '👤'}</a></header>`;

/* ---------- Pantallas ---------- */
function profiles(){
  app.innerHTML = `<section class="welcome">
    <div class="logo">⭐</div><h1>English Stars</h1><p>¿Quién va a practicar hoy?</p>
    <div class="profiles">${db.users.map((u,i) => `<button class="profile p${i}" data-i="${i}">
      <span class="avatar">${u.avatar}</span><b>${esc(u.name)}</b><small>Nivel ${levelName(u.level)}</small>
      <small>⭐ ${totalStars(u)} · 🔥 ${streak(u)}</small></button>`).join('')}</div>
    <a class="link" href="#padres">⚙️ Zona de padres</a></section>`;
  $$('.profile').forEach(b => b.onclick = () => { db.current = +b.dataset.i; save(); go('inicio'); });
}

function home(){
  const u = user();
  const pending = ['listening','reading','writing'].map(s => ({s, it:items(s).find(x => matches(x, u.level) && !u.done[x.id])})).filter(x => x.it);
  const count = ['listening','reading','writing'].map(s => u.done ? Object.keys(u.done).filter(k => k[0] === s[0]).length : 0);
  const pick = pending.sort((a,b) => count['lrw'.indexOf(a.s[0])] - count['lrw'.indexOf(b.s[0])])[0];
  const week = [...Array(7)].map((_,i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i);
    return `<span class="day ${u.days.includes(today(d)) ? 'on' : ''}">${'DLMXJVS'[d.getDay()]}</span>`; }).join('');
  app.innerHTML = `${header('English Stars','perfiles')}<main>
    <section class="hero"><div><h2>Hi, ${esc(u.name)}! 👋</h2><p>Nivel ${levelName(u.level)}${db.pack > 1 ? ' · tanda ' + db.pack : ''}</p>
      <div class="week">${week}</div></div>
      <div class="stats"><div><b>⭐ ${totalStars(u)}</b><small>estrellas</small></div><div><b>🔥 ${streak(u)}</b><small>días seguidos</small></div></div></section>
    ${pick ? `<a class="challenge" href="#${pick.s}/${pick.it.id}"><span>🎯</span><div><small>Reto de hoy</small><b>${SKILLS[pick.s].title}: ${esc(pick.it.title)}</b></div><i>›</i></a>` : ''}
    <div class="grid">${Object.entries(SKILLS).map(([k,s]) => {
      const mine = items(k).filter(x => matches(x, u.level)), done = mine.filter(x => u.done[x.id]).length;
      return `<a class="card ${s.cls}" href="#${k}"><span class="big">${s.icon}</span><h3>${s.title}</h3><p>${s.es}</p>
        <div class="progress"><i style="width:${done / mine.length * 100}%"></i></div><small>${done} de ${mine.length} hechos</small></a>`; }).join('')}</div>
    <div class="grid two">
      <a class="card c-off" href="#oficiales"><span class="big">🏛️</span><h3>Audios y textos oficiales</h3><p>British Council y Cambridge</p></a>
      <a class="card c-tips" href="#trucos"><span class="big">💡</span><h3>Trucos de examen</h3><p>Para sacar más nota</p></a>
    </div></main>`;
}

function list(skill){
  const s = SKILLS[skill], u = user();
  let level = sessionStorage.getItem('lvl-' + db.current) || u.level;
  const draw = () => {
    const shown = items(skill).filter(x => matches(x, level));
    app.innerHTML = `${header(s.title,'inicio',s.cls)}<main>
      ${db.packs.length ? `<select id="pack" aria-label="Tanda de ejercicios">${[1, ...db.packs.map(p => p.n)].map(n => `<option value="${n}" ${n === db.pack ? 'selected' : ''}>Tanda ${n}</option>`).join('')}</select>` : ''}
      <div class="tabs">${['ALL', ...LEVELS].map(l => `<button data-l="${l}" class="${l === level ? 'on' : ''}">${l === 'ALL' ? 'Todos' : l}</button>`).join('')}</div>
      <p class="hint">${shown.filter(x => u.done[x.id]).length} de ${shown.length} hechos</p>
      <div class="items">${shown.map(x => { const g = db.generated[x.id]; return `<a class="item" href="#${skill}/${x.id}">
        <span class="ico">${x.icon}</span><div><b>${esc(g ? g.title : x.title)}</b><small>${x.level} · ${esc(g ? g.es : x.es)}${x.type ? ' · ' + x.type : ''}</small></div>
        <em class="${u.done[x.id] ? 'done' : ''}">${u.done[x.id] ? starRow(u.done[x.id].best) : 'Nuevo'}</em></a>`; }).join('')}</div>
      ${skill === 'writing' && u.writings.length ? `<h2 class="sec">📂 Mis redacciones corregidas</h2><div class="items">${u.writings.slice().reverse().map(w => `<details class="history">
        <summary>${esc(w.title)} <small>${esc(w.date)}${w.score != null ? ' · ' + w.score + '/20' : ''}</small></summary><p class="pre">${esc(w.text)}</p>
        ${w.corrected ? `<h4>Versión corregida</h4><p class="pre ok-box">${esc(w.corrected)}</p>` : ''}</details>`).join('')}</div>` : ''}</main>`;
    $$('.tabs button').forEach(b => b.onclick = () => { level = b.dataset.l; sessionStorage.setItem('lvl-' + db.current, level); draw(); });
    if ($('#pack')) $('#pack').onchange = (e) => { db.pack = +e.target.value; save(); draw(); };
  };
  draw();
}

/* ---------- Preguntas (listening y reading) ---------- */
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

function questions(el, skill, item, onChecked){
  let mode = 'open';
  const answers = {};
  const options = item.mc.map(q => shuffle([q[1], q[2], q[3]]));
  const source = item.lines ? item.lines.map(l => `${l[0]}: ${l[1]}`).join('\n') : item.text.join('\n');

  function draw(){
    el.innerHTML = `<div class="tabs"><button data-m="open" class="${mode === 'open' ? 'on' : ''}">✏️ Escribir respuestas</button>
      <button data-m="mc" class="${mode === 'mc' ? 'on' : ''}">🔘 Tipo test</button></div>
      <form autocomplete="off">${mode === 'open'
        ? `<p class="hint">Responde en inglés con frases completas.</p>` + item.open.map((q,i) => `<div class="q" data-i="${i}"><label for="o${i}"><span>${i+1}</span>${esc(q[0])}</label>
            <textarea id="o${i}" rows="2" lang="en" spellcheck="false" autocorrect="off" placeholder="Write your answer…">${esc(answers[i] || '')}</textarea><div class="fb"></div></div>`).join('')
        : item.mc.map((q,i) => `<fieldset class="q" data-i="${i}"><legend><span>${i+1}</span>${esc(q[0])}</legend>
            ${options[i].map(o => `<label class="opt"><input type="radio" name="m${i}" value="${esc(o)}"><i>${esc(o)}</i></label>`).join('')}<div class="fb"></div></fieldset>`).join('')}
        <button class="btn primary" type="submit">Corregir ✅</button></form><div class="result" aria-live="polite"></div>`;
    $$('.tabs button', el).forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    $$('textarea', el).forEach((t,i) => t.oninput = () => answers[i] = t.value);
    $('form', el).onsubmit = (e) => { e.preventDefault(); mode === 'mc' ? checkTest() : checkOpen(); };
  }

  let previousBest = 0;
  function finish(pct, label){
    previousBest = user().done[item.id] ? user().done[item.id].best : 0;
    record(user(), item.id, pct);
    const msg = pct >= 85 ? 'Excellent! 🎉' : pct >= 60 ? 'Good job! 👏' : pct >= 30 ? 'Keep going! 💪' : 'Try again, you can do it! 🌱';
    $('.result', el).innerHTML = `<div class="score"><div class="stars">${starRow(pct)}</div><h3>${msg}</h3><p>${label}</p>
      <button class="btn" data-again>Repetir</button> <a class="btn primary" href="#${skill}">Otro ejercicio</a></div>`;
    $('[data-again]', el).onclick = () => { for (const k in answers) delete answers[k]; draw(); el.scrollIntoView({behavior:'smooth'}); };
    onChecked();
  }

  function checkTest(){
    const picked = item.mc.map((q,i) => $(`input[name="m${i}"]:checked`, el));
    if (picked.some(p => !p)) return toast('Contesta todas las preguntas antes de corregir.');
    let ok = 0;
    item.mc.forEach((q,i) => {
      const right = picked[i].value === q[1]; if (right) ok++;
      const box = $(`.q[data-i="${i}"]`, el);
      $$('input', box).forEach(inp => { inp.disabled = true;
        if (inp.value === q[1]) inp.parentElement.classList.add('right');
        else if (inp.checked) inp.parentElement.classList.add('bad'); });
      $('.fb', box).innerHTML = `<div class="note ${right ? 'correct' : 'wrong'}">${right ? '✅ ¡Correcto!' : '❌ Casi.'} ${esc(q[4])}</div>`;
    });
    $('button[type=submit]', el).remove();
    finish(Math.round(ok / item.mc.length * 100), `${ok} de ${item.mc.length} aciertos`);
  }

  async function checkOpen(){
    const given = item.open.map((q,i) => (answers[i] || '').trim());
    if (given.every(a => !a)) return toast('Escribe al menos una respuesta.');
    const btn = $('button[type=submit]', el); btn.disabled = true;
    let results = null, byAI = false;
    if (db.apiKey) {
      btn.textContent = '🤖 Corrigiendo…';
      try {
        const r = await Correct.aiAnswers(db.apiKey, item, source, item.open.map((q,i) => ({q:q[0], model:q[1], answer:given[i]})));
        results = item.open.map((q,i) => r.answers.find(a => a.number === i + 1));
        if (results.some(x => !x)) results = null; else byAI = true;
      } catch (e) { toast(e.message); }
    }
    if (!el.isConnected) return;
    if (!results) results = item.open.map((q,i) => ({verdict:Correct.localAnswer(given[i], q[2])}));
    const points = {correct:1, partial:.5, wrong:0};
    const label = {correct:'✅ Correcta', partial:'🟡 Casi completa', wrong:'🔎 Revísala'};
    const verdicts = results.map(r => r.verdict);
    const pctNow = () => Math.round(verdicts.reduce((a,v) => a + points[v], 0) / verdicts.length * 100);
    results.forEach((r,i) => {
      const box = $(`.q[data-i="${i}"]`, el);
      $('textarea', box).readOnly = true;
      $('.fb', box).innerHTML = `<div class="note ${r.verdict}"><b>${label[r.verdict]}</b>${r.feedback ? `<p>${esc(r.feedback)}</p>` : ''}
        <p><b>Respuesta modelo:</b> ${esc(item.open[i][1])}</p>${r.better_answer ? `<p><b>Tu respuesta mejorada:</b> ${esc(r.better_answer)}</p>` : ''}
        ${byAI ? '' : `<div class="self">¿Cómo ha sido de verdad? ${Object.entries({correct:'Bien',partial:'A medias',wrong:'Mal'}).map(([v,t]) =>
          `<button type="button" data-v="${v}" class="${v === r.verdict ? 'on' : ''}">${t}</button>`).join('')}</div>`}</div>`;
      $$('.self button', box).forEach(b => b.onclick = () => {
        verdicts[i] = b.dataset.v;
        $$('.self button', box).forEach(x => x.classList.toggle('on', x === b));
        const n = $('.note', box); n.className = 'note ' + b.dataset.v; $('b', n).textContent = label[b.dataset.v];
        const u = user(); u.done[item.id].best = Math.max(previousBest, pctNow()); save();
        $('.score .stars', el).textContent = starRow(pctNow());
      });
    });
    btn.remove();
    finish(pctNow(), byAI ? 'Corregido por tu profe de IA' : 'Corrección orientativa: compara con la respuesta modelo y marca cómo te ha salido.');
  }
  draw();
}

function listening(item){
  app.innerHTML = `${header(item.title,'listening','c-listen')}<main class="split">
    <div class="side"><section class="panel player"><div class="face">${item.icon}</div><p>${esc(item.intro)}</p>
      <div class="progress"><i id="bar"></i></div>
      <div class="controls"><button data-a="restart" aria-label="Empezar de nuevo">⏮</button><button data-a="back" aria-label="Frase anterior">⏪</button>
        <button data-a="toggle" class="play" aria-label="Reproducir o pausar">▶</button><button data-a="next" aria-label="Frase siguiente">⏩</button></div>
      <div class="tabs small"><button data-r="0.7">🐢 Despacio</button><button data-r="0.9" class="on">Normal</button><button data-r="1.05">🐇 Rápido</button></div>
      <small id="plays">Consejo: lee las preguntas antes de escuchar. En el examen se escucha 2 veces.</small></section>
      <section class="panel" id="script"><h3>📝 Transcripción</h3><p class="hint">Se desbloquea cuando corrijas tus respuestas.</p></section></div>
    <section class="panel" id="qs"></section></main>`;
  player = Player(item, (s) => {
    if (!$('#bar')) return;
    $('#bar').style.width = (s.index / s.total * 100) + '%';
    $('.play').textContent = s.playing ? '⏸' : '▶';
    if (s.plays) $('#plays').textContent = `Lo has escuchado completo ${s.plays} ${s.plays === 1 ? 'vez' : 'veces'}.`;
    if (!s.supported) $('#plays').textContent = 'Este navegador no puede reproducir voz. Ábrelo en Safari.';
  });
  const act = {toggle:() => player.toggle(), restart:() => player.restart(), back:() => player.skip(-1), next:() => player.skip(1)};
  $$('.controls button').forEach(b => b.onclick = () => act[b.dataset.a]());
  $$('[data-r]').forEach(b => b.onclick = () => { $$('[data-r]').forEach(x => x.classList.toggle('on', x === b)); player.setRate(+b.dataset.r); });
  questions($('#qs'), 'listening', item, () => {
    $('#script').innerHTML = `<h3>📝 Transcripción</h3><p class="hint">Escúchalo otra vez leyendo el texto.</p>` +
      item.lines.map(([w,t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join('');
  });
}

function reading(item){
  app.innerHTML = `${header(item.title,'reading','c-read')}<main class="split">
    <article class="panel text" lang="en"><div class="face">${item.icon}</div><h2>${esc(item.title)}</h2>${item.text.map(p => `<p>${esc(p)}</p>`).join('')}</article>
    <section class="panel" id="qs"></section></main>`;
  questions($('#qs'), 'reading', item, () => {});
}

function writing(task){
  const u = user();
  app.innerHTML = `${header(task.title,'writing','c-write')}<main class="split">
    <div class="side"><section class="panel"><div class="face">${task.icon}</div><span class="chip">${task.type} · ${task.min}-${task.max} palabras</span>
      <h2>Your task</h2><p lang="en">${esc(task.task)}</p><ul lang="en">${task.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></section>
      <section class="panel"><h3>🧰 Frases útiles <small>(toca para añadir)</small></h3><div class="phrases">${task.phrases.map(p => `<button type="button">${esc(p)}</button>`).join('')}</div></section></div>
    <div><section class="panel"><div class="meta"><span id="count"></span><button type="button" class="btn small" id="clock">⏱ Cronómetro</button></div>
      <textarea id="essay" rows="14" lang="en" spellcheck="false" autocorrect="off" autocapitalize="sentences" placeholder="Start writing here…">${esc(u.drafts[task.id] || '')}</textarea>
      <p class="hint">Se guarda solo. El corrector del teclado está desactivado a propósito: ¡practica tú!</p>
      <div class="actions"><button class="btn primary" id="check">${db.apiKey ? '🤖 Corregir con mi profe IA' : '✅ Corregir'}</button>
      <button class="btn" id="gemini">✨ Copiar para Gemini</button>
      <button class="btn" id="share">📤 Enviar a un adulto</button></div><div id="gem" hidden class="note partial"><p><b>Texto copiado.</b> Abre Gemini, mantén pulsado el cuadro de escribir, elige “Pegar” y envíalo.</p>
      <a class="btn primary" target="_blank" rel="noopener" href="https://gemini.google.com/app">Abrir Gemini ↗</a></div></section><div id="fix" aria-live="polite"></div></div></main>`;
  const ta = $('#essay'), count = () => { const n = Correct.words(ta.value);
    $('#count').innerHTML = `<b class="${n >= task.min && n <= task.max + 15 ? 'good' : ''}">${n}</b> / ${task.min}-${task.max} palabras`; };
  const keep = () => { u.drafts[task.id] = ta.value; save(); count(); };
  ta.oninput = keep; count();
  $$('.phrases button').forEach(b => b.onclick = () => {
    const s = ta.selectionStart, pre = ta.value.slice(0, s), add = (pre && !/\s$/.test(pre) ? ' ' : '') + b.textContent.replace(/…/g,'') + ' ';
    ta.setRangeText(add, s, ta.selectionEnd, 'end'); ta.focus(); keep(); });
  $('#clock').onclick = () => {
    if (timer) { clearInterval(timer); timer = null; $('#clock').textContent = '⏱ Cronómetro'; return; }
    const t0 = Date.now(); const tick = () => { const s = (Date.now() - t0) / 1000 | 0; $('#clock').textContent = `⏱ ${s / 60 | 0}:${String(s % 60).padStart(2,'0')} · parar`; };
    tick(); timer = setInterval(tick, 1000); };
  $('#gemini').onclick = async () => {
    if (Correct.words(ta.value) < 5) return toast('Primero escribe tu texto.');
    try { await navigator.clipboard.writeText(Correct.shareText(task, ta.value)); $('#gem').hidden = false; $('#gem').scrollIntoView({behavior:'smooth', block:'nearest'}); }
    catch (_) { toast('No se ha podido copiar. Usa “Enviar a un adulto”.'); }
  };
  $('#share').onclick = async () => {
    if (Correct.words(ta.value) < 5) return toast('Primero escribe tu texto.');
    const text = Correct.shareText(task, ta.value);
    try {
      if (navigator.share) await navigator.share({title:'Writing: ' + task.title, text});
      else { await navigator.clipboard.writeText(text); toast('Copiado. Pégalo en un mensaje.'); }
    } catch (e) { if (e.name !== 'AbortError') toast('No se ha podido compartir.'); }
  };
  $('#check').onclick = async () => {
    const text = ta.value.trim(), n = Correct.words(text);
    if (n < 20) return toast('Escribe al menos 20 palabras antes de corregir.');
    const btn = $('#check'), out = $('#fix'), label = btn.textContent;
    btn.disabled = true; btn.textContent = '⏳ Corrigiendo… (puede tardar un poco)';
    const entry = {id:task.id, title:task.title, date:new Date().toLocaleDateString('es-ES'), text, score:null, corrected:''};
    let aiError = '';
    try {
      if (db.apiKey) {
        try {
          const r = await Correct.aiWriting(db.apiKey, task, text);
          entry.score = Object.values(r.scores).reduce((a,b) => a + b, 0); entry.corrected = r.corrected_text;
          u.writings.push(entry); u.writings = u.writings.slice(-30); record(u, task.id, entry.score * 5);
          if (out.isConnected) showAI(out, r, entry.score);
          return;
        } catch (e) { aiError = e.message; }
      }
      const checks = Correct.analyse(task, text);
      let matches = null, ltError = '';
      try { matches = await Correct.languageTool(text); } catch (e) { ltError = e.message; }
      const passed = checks.filter(c => c.ok).length / checks.length;
      // Sin el corrector gramatical no se dan más de 2 estrellas.
      const pct = Math.round(matches ? passed * 50 + Math.max(0, 1 - matches.length / Math.max(n / 10, 1)) * 50 : passed * 70);
      u.writings.push(entry); u.writings = u.writings.slice(-30); record(u, task.id, pct);
      if (out.isConnected) showBasic(out, text, checks, matches, aiError, ltError, pct);
    } finally {
      if (btn.isConnected) { btn.disabled = false; btn.textContent = label; if (out.firstElementChild) out.scrollIntoView({behavior:'smooth'}); }
    }
  };
}

const ul = (a) => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
function showAI(out, r, total){
  const names = {content:'Contenido', communication:'Comunicación', organisation:'Organización', language:'Lenguaje'};
  out.innerHTML = `<section class="panel score"><div class="stars">${starRow(total * 5)}</div><h3>${total} / 20</h3>
    <div class="marks">${Object.entries(names).map(([k,n]) => `<div><span>${n}</span><div class="progress"><i style="width:${r.scores[k] * 20}%"></i></div><b>${r.scores[k]}/5</b></div>`).join('')}</div>
    <p>${esc(r.summary)}</p></section>
    <section class="panel"><h3>🌟 Lo que haces bien</h3>${ul(r.strengths)}</section>
    <section class="panel"><h3>🔧 Errores a corregir (${r.mistakes.length})</h3>${r.mistakes.map(m => `<div class="note partial"><p><del>${esc(m.original)}</del> ➜ <ins>${esc(m.correction)}</ins></p><p>${esc(m.explanation)}</p></div>`).join('') || '<p>¡No he encontrado errores! 🎉</p>'}</section>
    ${r.missing_points.length ? `<section class="panel"><h3>❗ Te ha faltado</h3>${ul(r.missing_points)}</section>` : ''}
    <section class="panel"><h3>✨ Tu texto corregido</h3><p class="pre ok-box">${esc(r.corrected_text)}</p></section>
    <section class="panel"><h3>🚀 Para la próxima</h3>${ul(r.next_steps)}</section>`;
}
function showBasic(out, text, checks, matches, aiError, ltError, pct){
  let marked = '', pos = 0;
  (matches || []).slice().sort((a,b) => a.offset - b.offset).forEach((m,i) => {
    if (m.offset < pos) return;
    marked += esc(text.slice(pos, m.offset)) + `<mark>${esc(text.slice(m.offset, m.offset + m.length))}<sup>${i+1}</sup></mark>`; pos = m.offset + m.length; });
  marked += esc(text.slice(pos));
  out.innerHTML = `${aiError ? `<section class="panel note wrong">${esc(aiError)} Te muestro la corrección básica.</section>` : ''}
    <section class="panel score"><div class="stars">${starRow(pct)}</div><p>Revisión automática (no es una nota de examen: no juzga tus ideas).</p></section>
    <section class="panel"><h3>📋 Lista de comprobación</h3><ul class="checks">${checks.map(c => `<li class="${c.ok ? 'ok' : 'no'}">${c.ok ? '✅' : '⚠️'} ${esc(c.text)}</li>`).join('')}</ul></section>
    <section class="panel"><h3>🔎 Ortografía y gramática</h3>${ltError ? `<p>${esc(ltError)}</p>` : matches.length ? `<p class="pre marked">${marked}</p>` +
      matches.slice().sort((a,b) => a.offset - b.offset).map((m,i) => `<div class="note partial"><p><b>${i+1}. ${esc(m.category)}:</b> <del>${esc(text.slice(m.offset, m.offset + m.length))}</del>${m.suggestions.length ? ` ➜ <ins>${m.suggestions.map(esc).join(' / ')}</ins>` : ''}</p><p lang="en">${esc(m.message)}</p></div>`).join('')
      : '<p>No se han detectado errores. ¡Genial! 🎉 Aun así, repásalo: el corrector automático no lo ve todo.</p>'}
    <p class="hint">Corrige los fallos en tu texto y vuelve a pulsar “Corregir”. Para una corrección completa, usa “Enviar a un adulto”.</p></section>`;
}

function official(){
  const u = user(); let level = u.level === 'B2' ? 'B2' : 'B1';
  const draw = () => {
    app.innerHTML = `${header('Material oficial','inicio','c-off')}<main>
      <section class="panel"><p>Ejercicios de <b>British Council – LearnEnglish Teens</b> y <b>Cambridge</b>, con sus audios originales. Se abren en su web (necesitas internet). Al volver, anota abajo lo que has entendido.</p>
      <a class="btn primary" target="_blank" rel="noopener" href="${window.CAMBRIDGE_URL}">🎓 Preparación oficial Cambridge B1 for Schools</a></section>
      <div class="tabs">${['B1','B2'].map(l => `<button data-l="${l}" class="${l === level ? 'on' : ''}">${l}</button>`).join('')}</div>
      ${['listening','reading','writing'].filter(s => window.OFFICIAL.some(o => o.skill === s && o.level === level)).map(s => `<h2 class="sec">${SKILLS[s].icon} ${SKILLS[s].title}</h2><div class="items">${window.OFFICIAL.filter(o => o.skill === s && o.level === level).map(o =>
        `<a class="item" target="_blank" rel="noopener" href="${o.url}"><span class="ico">${SKILLS[s].icon}</span><div><b>${esc(o.title)}</b><small>British Council · ${o.level}</small></div><em>Abrir ↗</em></a>`).join('')}</div>`).join('')}
      <section class="panel"><h3>🗒️ Mi cuaderno de escucha</h3><p class="hint">What was it about? Write 3 things you understood and 3 new words.</p>
      <textarea id="notes" rows="7" lang="en">${esc(u.drafts.notes || '')}</textarea></section></main>`;
    $$('.tabs button').forEach(b => b.onclick = () => { level = b.dataset.l; draw(); });
    $('#notes').oninput = (e) => { u.drafts.notes = e.target.value; save(); };
  };
  draw();
}

function tips(){
  app.innerHTML = `${header('Trucos de examen','inicio','c-tips')}<main><div class="grid two">${window.TIPS.map(t =>
    `<section class="panel"><div class="face">${t.icon}</div><h3>${t.title}</h3><ul>${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div></main>`;
}

function parents(){
  // Una suma sencilla-difícil para que no entren sin querer.
  if (!sessionStorage.getItem('adult')) {
    const a = 12 + (Math.random() * 8 | 0), b = 13 + (Math.random() * 7 | 0);
    app.innerHTML = `${header('Zona de padres','perfiles')}<main><form class="panel"><p>Para entrar, ¿cuánto es <b>${a} × ${b}</b>?</p><input inputmode="numeric" id="gate"><button class="btn primary">Entrar</button></form></main>`;
    $('form').onsubmit = (e) => { e.preventDefault(); if (+$('#gate').value === a * b) { sessionStorage.setItem('adult','1'); parents(); } else toast('Respuesta incorrecta.'); };
    return;
  }
  app.innerHTML = `${header('Zona de padres','perfiles')}<main>
    <section class="panel"><h3>👧 Perfiles</h3>${db.users.map((u,i) => `<div class="row"><select data-av="${i}">${['🦊','🐼','🦄','🐯','🐨','🐙','🦋','🌸'].map(a => `<option ${a === u.avatar ? 'selected' : ''}>${a}</option>`).join('')}</select>
      <input data-name="${i}" value="${esc(u.name)}" maxlength="20" aria-label="Nombre"><select data-lvl="${i}" aria-label="Nivel">${['ALL', ...LEVELS].map(l => `<option value="${l}" ${u.level === l ? 'selected' : ''}>${l === 'ALL' ? 'Todos' : l}</option>`).join('')}</select></div>`).join('')}</section>
    <section class="panel"><h3>🔄 Ejercicios nuevos</h3><p>Ahora está la <b>tanda ${db.pack}</b>. Cada tanda nueva trae 51 listening, 51 reading y 51 writing con otros temas. Las anteriores se conservan.</p>
      <p class="hint">Los writing son gratis. Los listening y reading nuevos los escribe la IA al abrir cada uno: necesitan la clave de abajo y cuestan unos céntimos cada uno. La tanda se crea solo en este dispositivo.</p>
      <button class="btn primary" id="newpack">Crear tanda nueva</button></section>
    <section class="panel"><h3>📊 Progreso en este dispositivo</h3>${db.users.map(u => {
      const row = (k) => { const v = Object.entries(u.done).filter(([id]) => id[0] === k).map(([,d]) => d.best); return v.length ? `${v.length} hechos, media ${Math.round(v.reduce((a,b) => a + b, 0) / v.length)}%` : 'sin empezar'; };
      return `<p><b>${esc(u.name)}</b> · 🔥 ${streak(u)} días<br>🎧 ${row('l')} · 📖 ${row('r')} · ✍️ ${row('w')}</p>`; }).join('')}</section>
    <section class="panel"><h3>🤖 Profe de IA (opcional)</h3>
      <p>Con una clave de la API de Claude, los writing y las respuestas escritas se corrigen con explicaciones completas en español. Es un servicio <b>de pago por uso</b> (aparte de la suscripción a Claude). Crea la clave en <b>platform.claude.com</b>, ponle un límite de gasto bajo y pégala aquí.</p>
      <p class="hint">La clave se guarda solo en este dispositivo. Quien use el dispositivo podría llegar a verla. Los textos se envían a Anthropic para corregirlos.</p>
      <input type="password" id="key" placeholder="sk-ant-…" value="${esc(db.apiKey)}" autocomplete="off">
      <div class="actions"><button class="btn primary" id="savekey">Guardar</button><button class="btn" id="delkey">Quitar clave</button></div></section>
    <section class="panel"><h3>🔒 Privacidad</h3><p>No hay registro ni publicidad. El progreso se guarda en el dispositivo. Sin clave de IA, los writing se envían a <b>languagetool.org</b> para revisar la gramática: que no escriban apellidos, direcciones ni teléfonos.</p>
      <button class="btn danger" id="reset">Borrar todo el progreso</button></section></main>`;
  $('#newpack').onclick = () => {
    if (!confirm(db.apiKey ? '¿Crear otros 51 ejercicios de cada tipo?' : 'Sin clave de IA solo podrán hacer los writing nuevos; los listening y reading nuevos no se abrirán hasta que la pongas. ¿Crear la tanda?')) return;
    const n = Math.max(1, ...db.packs.map(p => p.n)) + 1;
    db.packs.push(createPack(n)); db.pack = n; save(); parents(); toast('¡Tanda ' + n + ' creada!');
  };
  $$('[data-name]').forEach(i => i.onchange = () => { db.users[i.dataset.name].name = i.value.trim() || 'Alumna'; save(); });
  $$('[data-av]').forEach(i => i.onchange = () => { db.users[i.dataset.av].avatar = i.value; save(); });
  $$('[data-lvl]').forEach(i => i.onchange = () => { db.users[i.dataset.lvl].level = i.value; save(); });
  $('#savekey').onclick = () => { db.apiKey = $('#key').value.trim(); save(); toast(db.apiKey ? 'Clave guardada.' : 'No hay clave.'); };
  $('#delkey').onclick = () => { db.apiKey = ''; $('#key').value = ''; save(); toast('Clave eliminada.'); };
  $('#reset').onclick = () => { if (confirm('¿Borrar estrellas, redacciones y borradores de las dos?')) { db.users.forEach(u => Object.assign(u, {done:{}, drafts:{}, writings:[], days:[]})); save(); parents(); } };
}

/* ---------- Ejercicio nuevo escrito por la IA ---------- */
const pending = {};
function create(skill, stub){
  app.innerHTML = `${header(stub.title, skill, SKILLS[skill].cls)}<main><section class="panel score"><div class="face">✨</div>
    <h3 id="msg">Creando tu ejercicio…</h3><p id="why">Puede tardar un minuto.</p><button class="btn primary" id="retry" hidden>Reintentar</button></section></main>`;
  const msg = $('#msg'), why = $('#why'), retry = $('#retry');
  const fail = (title, text, again) => { msg.textContent = title; why.textContent = text; retry.hidden = !again; };
  if (!db.apiKey) return fail('Falta la clave de la IA', 'Pide a un adulto que la ponga en la Zona de padres, o elige otra tanda.', false);
  retry.onclick = route;
  // Si se sale y se vuelve a entrar, se reutiliza la misma petición para no pagar dos veces.
  pending[stub.id] = pending[stub.id] || Correct.aiExercise(db.apiKey, skill, stub.level, stub.topic)
    .then(r => { db.generated[stub.id] = Object.assign({}, stub, r); save(); })
    .finally(() => delete pending[stub.id]);
  pending[stub.id].then(() => { if (msg.isConnected) route(); }, e => { if (msg.isConnected) fail('No se ha podido crear', e.message, true); });
}

/* ---------- Navegación ---------- */
function route(){
  if (player) { player.stop(); player = null; }
  if (timer) { clearInterval(timer); timer = null; }
  const [page, id] = location.hash.slice(1).split('/');
  window.scrollTo(0, 0);
  if (page === 'padres') return parents();
  if (page !== 'perfiles' && !user()) return profiles();
  if (SKILLS[page]) {
    const item = id && (db.generated[id] || findItem(page, id));
    if (item && item.gen && !db.generated[id]) return create(page, item);
    return item ? ({listening, reading, writing})[page](item) : list(page);
  }
  if (page === 'inicio') return home();
  if (page === 'oficiales') return official();
  if (page === 'trucos') return tips();
  profiles();
}
window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => { if (document.hidden && player) { player.stop(); player.state(); } });
route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();

/* Cursor (o V da logo) e movimento das imagens. Carregar depois de app.js.
   Opcional no HTML: data-mira="livre" (nao enquadra), data-mira="nativo" (cursor normal). */
(() => {
'use strict';
const raiz = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)'), fino = matchMedia('(hover:hover) and (pointer:fine)');
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const FILMES = new Set((window.PROJETOS || []).filter(p => p.filme).map(p => p.id));
const TXT = { ver: ['Ver', 'View'], abrir: ['Abrir', 'Open'], tocar: ['Tocar', 'Play'], arraste: ['Arraste', 'Drag'], editar: ['Editar', 'Scrub'] };

/* ---------- galeria: chega em sequencia (qualquer aparelho) ---------- */
const chegou = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const b = e.target; chegou.unobserve(b); b.classList.add('chega'); b.classList.remove('espera');
  setTimeout(() => b.classList.remove('chega'), 1500);
}), { threshold: .04 });
const prepara = () => { if (!calmo.matches) $$('#proj .gal button:not([data-mv])').forEach(b => { b.dataset.mv = ''; b.classList.add('espera'); chegou.observe(b); }); };
const proj = $('#proj'); if (proj) { new MutationObserver(prepara).observe(proj, { childList: true, subtree: true }); prepara(); }

/* ---------- estado ---------- */
let ligado = false, rodando = false, ate = 0, tAnt = 0, tVe = 0;
let mx = -100, my = -100, dentro = false, aperta = false, alvo = null, modo = 'livre', rotulo = '', relogio = 0;
const fita = { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 };   /* etiqueta: segue o V com atraso */
const molas = new Map();            /* elemento -> {x,y,vx,vy,ax,ay}: inclinacao, ima */
const mural = $('#mural'), itens = $$('.item'), vistos = new Set(), pecas = new Set();
const mur = { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 };

/* ---------- desenho do cursor: o V da logo, com a ponta no lugar exato do clique ---------- */
const V = 'M0 0H10.5L15 19.5L19.5 0H30L17.2 36H12.8Z';
const versao = (n, dentro) => `<g class="v v${n}"><path class="papel" d="${V}"/><path class="az" d="${V}"/><path class="am" d="${V}"/><path class="tinta" d="${V}"/>${dentro || ''}</g>`;
const c = document.createElement('div'); c.className = 'mira-c'; c.setAttribute('aria-hidden', 'true');
c.innerHTML = `<div class="mira-r"></div><div class="mira-p"><svg width="60" height="60" viewBox="-30 -30 60 60"><defs><clipPath id="mvV"><path d="${V}"/></clipPath></defs><g class="gira"><g class="bate"><g transform="rotate(146) translate(-15 -36)">${versao(0)}${versao(1, '<g clip-path="url(#mvV)" stroke="#2bff3a" stroke-width="1.6"><path d="M0 6h30M0 11h30M0 16h30M0 21h30M0 26h30M0 31h30"/></g>')}${versao(2, '<g clip-path="url(#mvV)" stroke-width="3.2"><path stroke="#2f6bff" d="M5 -2L14 38"/><path stroke="#23d18b" d="M9 -2L16 38"/><path stroke="#ff8a1f" d="M25 -2L16 38"/></g>')}</g></g></g></svg></div>`;
const ponto = $('.mira-p', c), rot = $('.mira-r', c), svg = $('svg', c), gira = $('.gira', c);
/* cartoes da etiqueta: papel e tinta tirados da logo */
const PAPEIS = [['#f4f1ea', '#e8328f'], ['#0b0b0c', '#38f23c'], ['#a9b516', '#0b0b0c'], ['#fde3c0', '#0b0b0c'], ['#f5122f', '#fff'], ['#f6e51d', '#0b0b0c'], ['#1a5c92', '#fff']];
let rotW = 70, tPose = 0, pose = 0, vers = 0, giro = 0, xAnt = 0, yAnt = 0;
const passa = n => { vers = n % 3; svg.dataset.v = vers; };
passa(0);
function escreve(s) {
  const k0 = Math.random() * PAPEIS.length | 0; rot.dataset.s = s;
  rot.replaceChildren(...[...s.toUpperCase()].map((l, i) => { const e = document.createElement('b'), [f, t] = PAPEIS[(k0 + i * 3) % PAPEIS.length]; e.textContent = l; e.style.cssText = `background:${f};color:${t};--g:${((i * 37 + k0 * 11) % 13 - 6)}deg;--y:${((i * 23 + k0 * 7) % 7 - 3)}px;--i:${i}`; return e; }));
  rotW = rot.offsetWidth || 70;
}
/* clique: tres recortes da logo saltam da ponta */
let tSolta = 0;
function solta(x, y) { const t = performance.now(); if (t - tSolta < 220 || !window.VisionLogo || !VisionLogo.solta) return; tSolta = t; VisionLogo.solta(c, x, y); }

/* ---------- o que esta embaixo do ponteiro ---------- */
function le(e) {
  if (!e || !e.closest) return [null, 'livre', ''];
  const d = e.closest('[data-mira]'); if (d) { if (d.dataset.mira === 'nativo') return [d, 'nativo', '']; if (d.dataset.mira === 'livre') return [d, 'livre', '']; }
  let a;
  if (e.closest('video[controls],input:not(#faixa),textarea,select')) return [e, 'nativo', ''];
  if ((a = e.closest('#compara'))) return [a, 'largo', 'arraste'];
  if ((a = e.closest('.item'))) return [$('.q', a) || a, 'quadro', FILMES.has(a.dataset.abrir) ? 'tocar' : 'abrir'];
  if ((a = e.closest('.col button,.gal button'))) return [a, 'quadro', 'ver'];
  if ((a = e.closest('.prox'))) return [a, 'largo', 'abrir'];
  if ((a = e.closest('a,button,[role=button],[role=radio],[role=switch]'))) return [a, 'quadro', ''];
  if ((a = e.closest('#palco'))) return [a, 'largo', 'editar'];
  return [null, 'livre', ''];
}
function mira(e) {
  const [a, m, r] = le(e); if (a === alvo && m === modo && r === rotulo) return;
  alvo = a; modo = m; rotulo = r; clearTimeout(relogio);
  c.classList.toggle('on', dentro && m !== 'nativo');
  if (r) { const s = TXT[r][raiz.lang.startsWith('en') ? 1 : 0]; if (!c.classList.contains('fala') || rot.dataset.s !== s) escreve(s); }
  c.classList.toggle('mao', !!a && m === 'quadro'); if (a && m === 'quadro') passa(vers + 1);
  c.classList.toggle('fala', !!r);
  if (m === 'largo') relogio = setTimeout(() => c.classList.remove('fala'), 2600);   /* ensina e sai da frente */
}
function poePonto() { ponto.style.transform = `translate3d(${mx}px,${my}px,0)`; }

/* ---------- molas ---------- */
function mola(o, p, v, a, k, z, dt) { o[v] += ((a - o[p]) * k - o[v] * z) * dt; o[p] += o[v] * dt; }
const parada = (o, p, v, a, e) => Math.abs(a - o[p]) < e && Math.abs(o[v]) < e * 8;
const pega = n => { let m = molas.get(n); if (!m) molas.set(n, m = { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 }); return m; };
let quente = null, ima = null;

/* ---------- quadro ---------- */
function acorda(ms = 300) { ate = Math.max(ate, performance.now() + ms); if (!rodando && ligado) { rodando = true; tAnt = performance.now(); requestAnimationFrame(quadro); } }
function quadro(agora) {
  if (!ligado) { rodando = false; return; }
  try {
    const dt = lim((agora - tAnt) / 1000, .001, .034), n = Math.ceil(dt / .009), s = dt / n; tAnt = agora; let vivo = agora < ate;
    if (dentro && !aperta && agora - tVe > 90) { tVe = agora; mira(document.elementFromPoint(mx, my)); }

    /* leituras */
    const preso = document.body.classList.contains('preso'), H = innerHeight;
    const rs = []; if (!preso) vistos.forEach(i => { const q = i._q, r = q.parentNode.getBoundingClientRect(); rs.push([i, r.top + r.width / i._r / 2]); });

    /* etiqueta: mola atras do V, balanca com a velocidade */
    const ex = mx + 42 + rotW > innerWidth - 8 ? mx - 16 - rotW : mx + 42, ey = my + 80 > H ? my - 46 : my + 32, er = lim(fita.vx / 90, -14, 14);
    for (let i = 0; i < n; i++) { mola(fita, 'x', 'vx', ex, 300, 24, s); mola(fita, 'y', 'vy', ey, 300, 24, s); mola(fita, 'r', 'vr', er, 220, 18, s); }
    if (!(parada(fita, 'x', 'vx', ex, .1) && parada(fita, 'y', 'vy', ey, .1) && parada(fita, 'r', 'vr', 0, .1))) vivo = true;
    rot.style.transform = `translate3d(${fita.x.toFixed(1)}px,${fita.y.toFixed(1)}px,0) rotate(${fita.r.toFixed(2)}deg)`;
    /* V: inclina para onde vai, em quadros de stop motion como na logo; parado, descansa */
    const an = Math.hypot(mx - xAnt, my - yAnt);
    if (agora - tPose > 110) { tPose = agora; const novo = an > 3 ? lim((mx - xAnt) * .16, -11, 11) + (pose = pose > 0 ? -3.5 : 3.5) : 0; xAnt = mx; yAnt = my; if (novo !== giro) { giro = novo; gira.style.transform = `rotate(${novo.toFixed(1)}deg)`; } }
    if (giro) vivo = true;

    /* inclinacao dos cartoes e ima dos botoes */
    molas.forEach((m, e) => {
      for (let i = 0; i < n; i++) { mola(m, 'x', 'vx', m.ax, 170, 20, s); mola(m, 'y', 'vy', m.ay, 170, 20, s); }
      const fim = parada(m, 'x', 'vx', m.ax, .002) && parada(m, 'y', 'vy', m.ay, .002); if (!fim) vivo = true;
      const zero = fim && !m.ax && !m.ay; if (zero) molas.delete(e);
      if (e._q) { e._m = zero ? null : m; e._q.style.transform = zero ? '' : `perspective(1100px) rotateX(${(-m.y * 3.2).toFixed(2)}deg) rotateY(${(m.x * 3.8).toFixed(2)}deg)`; }
      else e.style.translate = zero ? '' : `${(m.x * 9).toFixed(1)}px ${(m.y * 6).toFixed(1)}px`;
    });
    /* janela: a imagem anda dentro do quadro, com a rolagem e contra o mouse */
    rs.forEach(([i, meio]) => {
      const p = lim((meio - H / 2) / H, -.8, .8) * 3.1, m = i._m, t = `${(m ? -m.x * 1.7 : 0).toFixed(2)}% ${(p - (m ? m.y * 1.5 : 0)).toFixed(2)}%`;
      const n = i._q.childElementCount; if (t !== i._t || n !== i._n) { i._t = t; i._n = n; for (const x of i._q.children) x.style.translate = t; }
    });
    /* mural: colunas em profundidades diferentes */
    if (!preso && pecas.size) {
      for (let i = 0; i < n; i++) { mola(mur, 'x', 'vx', mur.ax, 60, 14, s); mola(mur, 'y', 'vy', mur.ay, 60, 14, s); }
      if (!(parada(mur, 'x', 'vx', mur.ax, .002) && parada(mur, 'y', 'vy', mur.ay, .002))) { vivo = true; pecas.forEach(b => { const d = 1.4 + b._c % 3 * .8; b._i.style.translate = `${(-mur.x * d).toFixed(2)}% ${(-mur.y * d * .8).toFixed(2)}%`; }); }
    }
    if (vivo) requestAnimationFrame(quadro); else rodando = false;
  } catch (e) { rodando = false; desliga(); console.error('movimento.js', e); }
}

/* ---------- eventos ---------- */
function move(e) {
  if (e.pointerType === 'touch') return some();
  try {
    mx = e.clientX; my = e.clientY;
    if (!dentro) { dentro = true; fita.x = mx + 42; fita.y = my + 32; xAnt = mx; yAnt = my; c.classList.add('on'); raiz.classList.add('mira'); }
    poePonto(); if (!aperta) mira(e.target);
    const preso = document.body.classList.contains('preso');
    const it = !preso && e.target.closest ? e.target.closest('.item') : null;
    if (quente && quente !== it) { const m = pega(quente); m.ax = m.ay = 0; } quente = it && it._q ? it : null;
    if (quente) { const r = it.getBoundingClientRect(), m = pega(it); m.ax = lim((mx - r.left) / r.width * 2 - 1, -1, 1); m.ay = lim((my - r.top) / (r.width / it._r) * 2 - 1, -1, 1); }
    const bt = e.target.closest ? e.target.closest('.bt') : null;
    if (ima && ima !== bt) { const m = pega(ima); m.ax = m.ay = 0; } ima = bt;
    if (bt) { const r = bt.getBoundingClientRect(), m = pega(bt); m.ax = lim((mx - m.x * 9 - r.left) / r.width * 2 - 1, -1, 1); m.ay = lim((my - m.y * 6 - r.top) / r.height * 2 - 1, -1, 1); }
    if (pecas.size && !preso) { mur.ax = mx / innerWidth * 2 - 1; mur.ay = my / innerHeight * 2 - 1; }
    acorda();
  } catch (x) { desliga(); console.error('movimento.js', x); }
}
function some() { if (!dentro) return; dentro = false; c.classList.remove('on'); raiz.classList.remove('mira'); [quente, ima].forEach(x => { if (x) { const m = pega(x); m.ax = m.ay = 0; } }); quente = ima = null; acorda(); }
const desce = e => { if (e.pointerType === 'touch' || e.button) return; aperta = true; c.classList.add('aperta'); if (modo !== 'nativo' && modo !== 'largo') solta(e.clientX, e.clientY); acorda(); };
const sobe = () => { if (!aperta) return; aperta = false; c.classList.remove('aperta'); acorda(1600); };   /* cobre a troca de tela */
const rolou = () => acorda(200), saiu = e => { if (!e.relatedTarget) some(); };
const OUVE = [[document, 'pointermove', move], [document, 'pointerdown', desce], [window, 'pointerup', sobe], [window, 'pointercancel', sobe], [window, 'dragend', sobe], [document, 'mouseout', saiu], [window, 'scroll', rolou], [window, 'resize', rolou], [document, 'keyup', () => acorda(900)]];
const olhaItem = new IntersectionObserver(es => { es.forEach(e => { e.target.classList.toggle('perto', e.isIntersecting); e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target); }); acorda(); }, { rootMargin: '12% 0px' });
const olhaPeca = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? pecas.add(e.target) : pecas.delete(e.target)); mural.classList.toggle('perto', pecas.size > 0); acorda(); }, { rootMargin: '6% 0px' });
itens.forEach(i => { i._q = $('.q', i); const m = $('img', i); i._r = m && +m.getAttribute('width') / +m.getAttribute('height') || 1; });

function liga() {
  if (ligado) return; ligado = true; document.body.append(c); raiz.classList.add('mov');
  OUVE.forEach(([o, n, f]) => o.addEventListener(n, f, { passive: true, capture: n === 'scroll' }));
  itens.forEach(i => olhaItem.observe(i)); if (mural) $$('.col', mural).forEach((k, j) => $$('button', k).forEach(b => { b._c = j; b._i = $('img', b); olhaPeca.observe(b); }));
  acorda();
}
function desliga() {
  if (!ligado) return; ligado = false; dentro = aperta = false; clearTimeout(relogio); raiz.classList.remove('mira', 'mov'); c.classList.remove('on', 'fala', 'aperta'); c.remove();
  OUVE.forEach(([o, n, f]) => o.removeEventListener(n, f, { capture: n === 'scroll' })); olhaItem.disconnect(); olhaPeca.disconnect(); vistos.clear(); pecas.clear();
  molas.forEach((m, e) => { if (!e._q) e.style.translate = ''; }); molas.clear(); quente = ima = alvo = null; modo = 'livre'; rotulo = '';
  itens.forEach(i => { i._q.style.transform = ''; i._m = i._t = null; $$('img,video', i._q).forEach(x => x.style.translate = ''); }); if (mural) $$('img', mural).forEach(x => x.style.translate = '');
}
const decide = () => { if (fino.matches && !calmo.matches) liga(); else desliga(); if (calmo.matches) $$('.gal .espera').forEach(b => b.classList.remove('espera')); };
[calmo, fino].forEach(q => q.addEventListener('change', decide)); decide();
})();

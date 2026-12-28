(() => {
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const P = window.PROJETOS, calmo = matchMedia('(prefers-reduced-motion: reduce)'), fino = matchMedia('(hover:hover) and (pointer:fine)'), estreito = matchMedia('(max-width:860px)'), celular = matchMedia('(max-width:560px)');
const lim = (v, a, b) => Math.min(b, Math.max(a, v)), pad = n => String(n).padStart(3, '0');
const guarda = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

/* ---------- textos ---------- */
const T = {
  pt: { pular: 'Pular para o conteúdo', nIA: 'IA', nTrab: 'Trabalhos', nCor: 'Cor', nEst: 'Estúdio', nCon: 'Contato',
    papel: 'Especialista em IA generativa.<br>Campanhas, vídeos e curtas.',
    manifesto: 'A ideia vem primeiro. A tecnologia entra onde ela torna a imagem mais forte.',
    manifestoP: 'Da pesquisa visual à finalização, cada projeto é tratado como um sistema único de lente, luz, movimento, ritmo e cor.',
    iaT: 'Mundos criados com IA', iaP: 'Campanhas, vídeos e curtas com IA generativa. Personagens, produtos e cenários dirigidos do início ao fim.', iaB: 'Ver o arquivo completo',
    trT: 'Filme, foto e cor', coT: 'A cor conta metade da história', coP: 'Arraste para ver a mesma imagem antes e depois do color grading.', antes: 'Antes', depois: 'Depois',
    esT: 'Alexandre Machado, especialista em IA generativa', esP: 'A vision.movv é o meu estúdio. Crio campanhas, vídeos e curtas com IA generativa, e também filmo, fotografo, edito e faço color grading para marcas e artistas.',
    disp: 'Disponível para projetos selecionados e colaborações remotas.', ctP: 'Tem uma ideia em movimento?', ctT: 'Vamos criar algo que ainda não tem forma', ctB: 'Chamar no Instagram', voltar: 'Voltar ao topo',
    retrato: 'Alexandre Machado segurando uma câmera, com um halo verde ao fundo',
    f: { tudo: 'Tudo', filme: 'Filme', foto: 'Foto', cor: 'Cor' }, s: { tudo: 'Tudo', retratos: 'Retratos', produtos: 'Produtos', narrativas: 'Narrativas', atmosferas: 'Atmosferas', cafe: 'Café', paineis: 'Painéis' },
    cap: ['Campanhas e vídeos com IA', 'Filmmaking', 'Fotografia', 'Edição e motion', 'Color grading'],
    somL: 'Ligar som', somD: 'Desligar som', fechar: 'Fechar', prox: 'Próximo projeto', abrir: 'Abrir projeto', mostra: n => n + ' trabalhos', ampliar: 'Ampliar imagem', fotos: n => `Ver as ${n} imagens`, ant: 'Imagem anterior', seg: 'Próxima imagem', pausa: 'Pausar montagem', toca: 'Tocar montagem', menuA: 'Abrir menu', menuF: 'Fechar menu', tClaro: 'Claro', tEscuro: 'Escuro', cena: { onda: 'Onda', cowboy: 'Cowboy', fuji: 'Monte Fuji', motocross: 'Motocross', fogo: 'Fogo', planicie: 'Planície', estrada: 'Estrada', trilha: 'Trilha' } },
  en: { pular: 'Skip to content', nIA: 'AI', nTrab: 'Work', nCor: 'Color', nEst: 'Studio', nCon: 'Contact',
    papel: 'Generative AI specialist.<br>Campaigns, videos and short films.',
    manifesto: 'The idea comes first. Technology enters where it makes the image stronger.',
    manifestoP: 'From visual research to finishing, every project is treated as a unique system of lens, light, movement, rhythm and color.',
    iaT: 'Worlds made with AI', iaP: 'Campaigns, videos and short films made with generative AI. Characters, products and sets directed from start to finish.', iaB: 'See the full archive',
    trT: 'Film, photo and color', coT: 'Color tells half the story', coP: 'Drag to see the same image before and after color grading.', antes: 'Before', depois: 'After',
    esT: 'Alexandre Machado, generative AI specialist', esP: 'vision.movv is my studio. I create campaigns, videos and short films with generative AI, and I also film, photograph, edit and color grade for brands and artists.',
    disp: 'Available for selected projects and remote collaborations.', ctP: 'Have an idea in motion?', ctT: 'Let’s create something that has no shape yet', ctB: 'Message on Instagram', voltar: 'Back to top',
    retrato: 'Alexandre Machado holding a camera with a green halo behind',
    f: { tudo: 'All', filme: 'Film', foto: 'Photo', cor: 'Color' }, s: { tudo: 'All', retratos: 'Portraits', produtos: 'Products', narrativas: 'Narratives', atmosferas: 'Atmospheres', cafe: 'Coffee', paineis: 'Boards' },
    cap: ['AI campaigns and videos', 'Filmmaking', 'Photography', 'Editing and motion', 'Color grading'],
    somL: 'Sound on', somD: 'Sound off', fechar: 'Close', prox: 'Next project', abrir: 'Open project', mostra: n => n + ' projects', ampliar: 'Enlarge image', fotos: n => `See all ${n} images`, ant: 'Previous image', seg: 'Next image', pausa: 'Pause montage', toca: 'Play montage', menuA: 'Open menu', menuF: 'Close menu', tClaro: 'Light', tEscuro: 'Dark', cena: { onda: 'Wave', cowboy: 'Cowboy', fuji: 'Mount Fuji', motocross: 'Motocross', fogo: 'Fire', planicie: 'Plains', estrada: 'Road', trilha: 'Trail' } }
};
let L = guarda('vision-language') === 'en' ? 'en' : 'pt';
const t = k => T[L][k];
/* "DIREÇÃO COM IA" -> "Direção com IA" */
const frase = s => { s = s.toLowerCase(); return (s[0].toUpperCase() + s.slice(1)).replace(/\bia\b/g, 'IA').replace(/\bai\b/gi, 'AI'); };

/* ---------- rolagem macia ---------- */
let lenis = null;
if (window.Lenis && !calmo.matches && fino.matches) lenis = new Lenis({ lerp: .11, wheelMultiplier: 1, anchors: false });
const rola = alvo => { if (lenis) lenis.scrollTo(alvo, { duration: 1.2, easing: x => 1 - Math.pow(1 - x, 4) }); else alvo.scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth' }); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const alvo = $(a.getAttribute('href')); if (!alvo) return;
  e.preventDefault(); menu(false); rola(alvo);
  if (a.classList.contains('pular')) { alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
});

/* ---------- observadores ---------- */
const vis = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); vis.unobserve(e.target); } }), { threshold: .08, rootMargin: '0px 0px -6% 0px' });

/* quebra um titulo nas linhas reais para revelar uma a uma */
function linhas(h) {
  const txt = h.dataset.txt, ws = txt.split(' ');
  h.innerHTML = ws.map(w => `<span style="display:inline-block">${w}</span>`).join(' ');
  const ls = []; let y = null;
  $$('span', h).forEach((s, i) => { if (y === null || Math.abs(s.offsetTop - y) > 4) { ls.push([]); y = s.offsetTop; } ls[ls.length - 1].push(ws[i]); });
  h.setAttribute('aria-label', txt); h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2');
  h.innerHTML = ls.map((l, i) => `<span class="linha" aria-hidden="true" style="--i:${i}"><span>${l.join(' ')}</span></span>`).join('');
}
const titulos = $$('[data-linhas]');
const refazLinhas = () => titulos.forEach(linhas);

/* ---------- abertura: montagem que se edita com o mouse ---------- */
const N = 12, palco = $('#palco'), quadros = $('#quadros'), tira = $('#tira'), agulha = $('#agulha');
const qs = [$('img', quadros)], mini = [];
for (let i = 1; i <= N; i++) { const m = new Image(); m.src = `midia/abertura/${String(i).padStart(2, '0')}-s.webp`; m.alt = ''; m.draggable = false; tira.append(m); mini.push(m); }
mini[0].classList.add('on');
let q = 0, posA = 0, alvoA = 0, tocando = !calmo.matches, ultimo = 0, mexeu = -1e9, prontos = 1, naTela = true;
const HOLD = 1500;
function carregaQuadros() {
  let i = 1;
  const um = async () => {
    if (i >= N) return; const k = i++, im = new Image(); im.alt = ''; im.src = `midia/abertura/${String(k + 1).padStart(2, '0')}.webp`;
    try { await im.decode(); } catch (e) {}
    qs[k] = im; quadros.append(im); prontos++; um();
  }; um(); um();
}
function mostra(i, solto) {
  if (!qs[i]) return;
  if (i !== q) { qs[q].classList.remove('on'); mini[q].classList.remove('on'); q = i; qs[q].classList.add('on'); mini[q].classList.add('on'); tira.setAttribute('aria-valuenow', q + 1); }
  quadros.classList.toggle('solto', solto && tocando);
}
function corre(x, w) { const f = lim(x / w, 0, .9999); alvoA = f; mexeu = performance.now(); mostra(Math.floor(f * N), false); }
palco.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' && !pegaTira) return;
  if (e.target.closest('#btnPlay')) return;
  const r = (pegaTira || e.target.closest('#tira') ? tira : palco).getBoundingClientRect(); corre(e.clientX - r.left, r.width);
});
let pegaTira = false;
tira.addEventListener('pointerdown', e => { pegaTira = true; tira.setPointerCapture(e.pointerId); const r = tira.getBoundingClientRect(); corre(e.clientX - r.left, r.width); });
['pointerup', 'pointercancel'].forEach(n => tira.addEventListener(n, () => pegaTira = false));
tira.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return;
  e.preventDefault(); toca(false); const i = (q + d + N) % N; mostra(i, false); alvoA = posA = (i + .5) / N;
});
function toca(v) { tocando = v; $('.ilha').classList.toggle('parado', !v); h1.toggleAttribute('data-parado', !v); $('#btnPlay').setAttribute('aria-label', t(v ? 'pausa' : 'toca')); ultimo = performance.now(); if (!v) quadros.classList.remove('solto'); }
$('#btnPlay').addEventListener('click', () => toca(!tocando));
new IntersectionObserver(([e]) => naTela = e.isIntersecting).observe(palco);

/* ---------- mural de IA ---------- */
const IA = P.find(p => p.id === 'ia-generativa'), mural = $('#mural');
const MURAL = [[17, 25, 71, 63, 44, 64], [13, 8, 49, 42, 4], [5, 33, 84, 20, 66, 41], [23, 18, 62, 80, 6], [3, 47, 52, 58, 15, 28]];
const dim = Object.fromEntries(IA.m.map(m => [m[0], m]));
MURAL.forEach(ns => {
  const c = el('div', 'col');
  ns.forEach(n => {
    const m = dim[n], b = el('button'); b.type = 'button'; b.style.aspectRatio = m[1] + '/' + m[2]; b.dataset.n = n;
    b.innerHTML = `<img src="midia/ia-generativa/${pad(n)}-s.webp" width="${m[1]}" height="${m[2]}" alt="" loading="lazy" decoding="async">`;
    b.onclick = () => abreLuz(ordemMural.map(k => ['ia-generativa', dim[k]]), ordemMural.indexOf(n), b); c.append(b);
  }); mural.append(c);
});
const ordemMural = MURAL.flat(), cols = $$('.col', mural);

/* ---------- filas justificadas ---------- */
/* distribui em filas de altura parecida, sem recortar nada (programacao dinamica) */
function filas(rs, ideal) {
  const n = rs.length, c = [0], de = [];
  for (let j = 1; j <= n; j++) { c[j] = Infinity; let s = 0; for (let i = j - 1; i >= 0; i--) { s += rs[i]; const k = c[i] + ((s - ideal) / (s < ideal ? s : ideal)) ** 2; if (k < c[j]) { c[j] = k; de[j] = i; } if (s > ideal * 3) break; } }
  const f = []; for (let j = n; j > 0; j = de[j]) f.unshift([de[j], j]); return f;
}
/* no celular: fotos em pe andam em pares, deitadas ocupam a linha */
function pares(itens, r) {
  const f = [], resto = itens.slice();
  while (resto.length) { const a = resto.shift(); if (r(a) >= 1) { f.push([a]); continue; } const k = resto.findIndex(b => r(b) < 1); f.push(k < 0 ? [a] : [a, resto.splice(k, 1)[0]]); }
  return f;
}
function monta(cont, itens, r, no, ideal) {
  if (estreito.matches) ideal *= .72; /* tablet: menos fotos por linha */
  const g = celular.matches ? pares(itens, r) : filas(itens.map(r), ideal).map(([a, b]) => itens.slice(a, b));
  cont.replaceChildren(...g.map(fila => {
    const d = el('div', 'fila'), s = fila.reduce((x, i) => x + r(i), 0), falta = celular.matches ? 0 : ideal * .74 - s;
    fila.forEach((i, k) => { const n = no(i); n.style.setProperty('--r', r(i)); n.style.setProperty('--i', k); d.append(n); });
    if (falta > .05) { const v = el('i'); v.style.flex = falta * 10 + ' 1 0'; d.append(v); }
    return d;
  }));
}

/* ---------- trabalhos ---------- */
const grade = $('#grade'), obras = P.filter(p => p.id !== 'ia-generativa'), cartoes = {};
const raz = p => p.capa[1] / p.capa[2];
obras.forEach(p => {
  const b = el('button', 'item'); b.type = 'button'; b.dataset.abrir = p.id;
  b.innerHTML = `<span class="q"><img src="midia/${p.id}/${p.capa[0]}-s.webp" srcset="midia/${p.id}/${p.capa[0]}-s.webp ${Math.min(p.filme ? 800 : 640, p.capa[1])}w, midia/${p.id}/${p.capa[0]}.webp ${p.capa[1]}w" sizes="(max-width:860px) ${raz(p) >= 1 ? 100 : 50}vw, ${Math.min(100, Math.round(raz(p) / 2.9 * 100))}vw" width="${p.capa[1]}" height="${p.capa[2]}" alt="" loading="lazy" decoding="async"></span><span class="leg"><b></b><span></span></span>`;
  $('b', b).textContent = p.t; cartoes[p.id] = b;
  if (p.filme) {
    b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && previa(b, p, true));
    b.addEventListener('pointerleave', e => e.pointerType === 'mouse' && previa(b, p, false));
    b.addEventListener('focus', () => b.matches(':focus-visible') && previa(b, p, true)); b.addEventListener('blur', () => previa(b, p, false));
  }
});
function previa(b, p, liga) {
  if (calmo.matches) return; let v = $('video', b);
  if (liga) {
    if (!v) { v = el('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.src = `midia/${p.id}/previa.mp4`; v.addEventListener('playing', () => b._on && b.classList.add('toca')); $('.q', b).append(v); }
    b._on = true; v.play().catch(() => {}); if (!v.paused && v.readyState > 2) b.classList.add('toca');
  } else if (v) { b._on = false; b.classList.remove('toca'); v.pause(); }
}
/* no toque, o filme que estiver no meio da tela toca sozinho */
const meio = new IntersectionObserver(es => es.forEach(e => previa(e.target, P.find(p => p.id === e.target.dataset.abrir), e.isIntersecting)), { rootMargin: '-32% 0px -32% 0px' });
if (!fino.matches) obras.forEach(p => p.filme && meio.observe(cartoes[p.id]));

let filtro = 'tudo';
const doFiltro = f => obras.filter(p => f === 'tudo' || p.area.split(' ').includes(f));
const montaGrade = () => monta(grade, doFiltro(filtro), raz, p => cartoes[p.id], 2.9);
montaGrade(); /* as fotos comecam a abrir um pouco antes de entrar na tela: ninguem ve o vazio */
const visFoto = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); visFoto.unobserve(e.target); } }), { rootMargin: '0px 0px 22% 0px' });
obras.forEach(p => visFoto.observe(cartoes[p.id]));
function anima(fn, depois) { if (!document.startViewTransition || calmo.matches) { fn(); depois && depois(); return; } const vt = document.startViewTransition(fn); vt.finished.catch(() => {}).then(() => depois && depois()); }
function botoesFiltro() {
  $('#filtros').replaceChildren(...['tudo', 'filme', 'foto', 'cor'].map(f => {
    const b = el('button', '', `${t('f')[f]}<small>${doFiltro(f).length}</small>`); b.type = 'button'; b.dataset.f = f; b.setAttribute('aria-pressed', f === filtro);
    b.onclick = () => {
      if (f === filtro) return; filtro = f; $$('#filtros button').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === f)); $('#aviso').textContent = t('mostra')(doFiltro(f).length);
      const perto = obras.filter(p => { const r = cartoes[p.id].getBoundingClientRect(); return r.width && r.bottom > -200 && r.top < innerHeight + 200; });
      perto.forEach(p => cartoes[p.id].style.viewTransitionName = 'o-' + p.id);
      anima(() => { montaGrade(); obras.forEach(p => { const c = cartoes[p.id]; if (!c.isConnected) { c.style.viewTransitionName = ''; return; } c.classList.add('vis'); const r = c.getBoundingClientRect(); c.style.viewTransitionName = r.top < innerHeight + 200 && r.bottom > -200 ? 'o-' + p.id : ''; }); lenis && lenis.resize(); }, () => obras.forEach(p => cartoes[p.id].style.viewTransitionName = ''));
    }; return b;
  }));
}

/* ---------- cor: antes e depois ---------- */
const CENAS = { onda: '#42747d', cowboy: '#70553a', fuji: '#1f465c', motocross: '#524435', fogo: '#795837', planicie: '#294f60', estrada: '#7c7550', trilha: '#5f3f1c' };
const imCor = (k, l) => { const w = ['fuji', 'estrada', 'trilha'].includes(k) ? 1804 : 2560; return `<img src="midia/cor/${k}-${l}.webp" srcset="midia/cor/${k}-${l}-m.webp 1200w, midia/cor/${k}-${l}.webp ${w}w" sizes="(max-width:860px) 190vw, 100vw" alt="" loading="lazy" decoding="async" draggable="false">`; };
const compara = $('#compara'), faixa = $('#faixa'), secCor = $('#process'); let x = 50, xAlvo = 50, pegaCor = false, jaVarreu = false;
Object.keys(CENAS).forEach((k, i) => {
  const c = el('div', 'cena' + (i ? '' : ' on'), imCor(k, 'antes') + imCor(k, 'depois')); c.dataset.k = k; $('#cenas').append(c);
  const b = el('button', '', `<img src="midia/cor/${k}-depois-s.webp" alt="" loading="lazy" decoding="async">`); b.type = 'button'; b.dataset.k = k; b.setAttribute('aria-pressed', !i);
  b.onclick = () => { $$('.cena').forEach(y => y.classList.toggle('on', y.dataset.k === k)); $$('#amostras button').forEach(y => y.setAttribute('aria-pressed', y === b)); secCor.style.setProperty('--cena', CENAS[k]); }; $('#amostras').append(b);
});
const poeX = v => { x = v; compara.style.setProperty('--x', v.toFixed(2) + '%'); };
const doPonteiro = e => { const r = compara.getBoundingClientRect(); xAlvo = lim((e.clientX - r.left) / r.width * 100, 0, 100); faixa.value = xAlvo; };
compara.addEventListener('pointerdown', e => { if (e.button) return; pegaCor = jaVarreu = true; compara.classList.add('pega'); compara.setPointerCapture(e.pointerId); doPonteiro(e); });
compara.addEventListener('pointermove', e => pegaCor && doPonteiro(e));
['pointerup', 'pointercancel'].forEach(n => compara.addEventListener(n, () => { pegaCor = false; compara.classList.remove('pega'); }));
faixa.addEventListener('input', () => { jaVarreu = true; xAlvo = +faixa.value; });
if (!calmo.matches) { poeX(100); xAlvo = 100; new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); if (!jaVarreu) { xAlvo = 50; } } }, { threshold: .45 }).observe(compara); }

/* ---------- quadro a quadro: so transform e opacity ---------- */
const h1 = $('.abertura h1'), mani = $('#manifesto'), retr = $('.retrato img'), topo = $('#topo'); let palavras = [], yAnt = 0, vel = 0, tAnt = performance.now();
function quadro(agora) {
  if (lenis) lenis.raf(agora);
  const dt = Math.min(50, agora - tAnt); tAnt = agora; const k = 1 - Math.pow(.0018, dt / 1000), y = scrollY, H = innerHeight;
  if (!document.body.classList.contains('preso')) {
    if (naTela) {
      const livre = agora - mexeu > 1400 && !pegaTira;
      if (tocando && livre) { if (ultimo < mexeu) ultimo = agora; if (agora - ultimo > HOLD) { ultimo = agora; let p = (q + 1) % N; if (!qs[p]) p = 0; mostra(p, true); } alvoA = (q + Math.min(1, (agora - ultimo) / HOLD)) / N; }
      posA += (alvoA - posA) * (alvoA < posA - .5 ? 1 : Math.min(1, k * 2.4)); agulha.style.transform = `translateX(${(posA * tira.clientWidth).toFixed(1)}px)`;
      if (!calmo.matches) { const p = lim(y / H, 0, 1.3), esc = 1 + p * .5; h1.style.transform = `translate3d(0,${(-p * H * .22).toFixed(1)}px,0) scale(${esc.toFixed(4)})`; h1.style.opacity = lim(1.5 - p * 1.7, 0, 1).toFixed(3); quadros.style.transform = `scale(${1 + p * .1})`; }
    }
    if (!calmo.matches) {
      const rm = mani.getBoundingClientRect();
      if (rm.top < H && rm.bottom > 0) { const p = lim((H * .86 - rm.top) / (rm.height + H * .28), 0, 1) * (palavras.length + 3); palavras.forEach((w, i) => w.style.setProperty('--o', lim((p - i) / 3, .16, 1).toFixed(3))); }
      const v = (y - yAnt) / Math.max(1, dt) * 16; vel += (v - vel) * k;
      const ru = mural.getBoundingClientRect();
      if (ru.top < H && ru.bottom > 0) { const p = lim((H - ru.top) / (H + ru.height), 0, 1); cols.forEach((c, i) => { const sobra = Math.max(0, c._h - ru.height), f = i % 2 ? 1 - p : p; c.style.transform = `translate3d(0,${lim(-sobra * f + lim(vel, -40, 40) * (i % 2 ? .5 : -.5), -sobra, 0).toFixed(1)}px,0)`; }); }
      const re = retr.parentNode.getBoundingClientRect(); if (re.top < H && re.bottom > 0) retr.style.transform = `translate3d(0,${(((re.top + re.height / 2) - H / 2) / H * -5).toFixed(2)}%,0)`;
    }
    if (Math.abs(xAlvo - x) > .03) poeX(x + (xAlvo - x) * Math.min(1, pegaCor ? k * 4 : k * .75));
    if (Math.abs(y - yAnt) > 1) { if (Math.abs(y - yAnt) > 3) topo.classList.toggle('some', y > yAnt && y > H * .6); }
  }
  yAnt = y; requestAnimationFrame(quadro);
}
/* o mural nunca passa da coluna mais curta: sem buraco embaixo em tela nenhuma */
const mede = () => { mural.style.height = ''; cols.forEach(c => c._h = c.offsetHeight); const menor = Math.min(...cols.map(c => c._h).filter(Boolean)); if (menor < mural.offsetHeight) mural.style.height = menor + 'px'; };

/* secao atual no menu */
const secs = new IntersectionObserver(es => es.forEach(e => { const a = $(`.menu a[href="#${e.target.id}"]`); if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), { rootMargin: '-49% 0px -50% 0px' });
$$('main section[id]').forEach(s => secs.observe(s));

/* ---------- projeto ---------- */
const proj = $('#proj'), fundo = [$('main'), $('.topo'), $('.pe'), $('.pular')]; let aberto = null, volta = null, fechaPor = false;
const prende = v => { document.body.classList.toggle('preso', v); fundo.forEach(f => f.inert = v); if (lenis) v ? lenis.stop() : lenis.start(); };
const midias = p => p.m.map(m => [p.id, m]);
/* luz de fundo: a capa em miniatura borrada; com filme tocando, acompanha as cores da cena */
function luzDe(p, cab) {
  const d = el('div', 'proj-luz'), cv = el('canvas'), v = $('video', cab), x = cv.getContext('2d'), im = new Image(); d.setAttribute('aria-hidden', 'true'); cv.width = 48; cv.height = 27; d.append(cv);
  const poe = (o, w, h, a) => { const k = Math.max(48 / w, 27 / h); x.globalAlpha = a; x.drawImage(o, (48 - w * k) / 2, (27 - h * k) / 2, w * k, h * k); };
  im.onload = () => poe(im, im.naturalWidth, im.naturalHeight, 1); im.src = `midia/${p.id}/${p.capa[0]}.webp`;
  if (v && !calmo.matches) { let tl = 0; const f = n => { if (!cv.isConnected) return; if (n - tl > 80 && !v.paused && v.readyState > 1 && proj.scrollTop < innerHeight) { tl = n; poe(v, v.videoWidth, v.videoHeight, .14); } requestAnimationFrame(f); }; v.addEventListener('play', () => requestAnimationFrame(f), { once: true }); }
  return d;
}
function desenha(p) {
  const r = p.filme ? p.filme[0] / p.filme[1] : raz(p), larga = r > 1, pasta = `midia/${p.id}/`;
  proj.replaceChildren();
  const fe = el('button', 'fecha', t('fechar')); fe.type = 'button'; fe.onclick = () => history.state && history.state.v ? history.back() : fecha();
  const cab = el('div', 'proj-topo ' + (larga ? 'larga' : 'alta') + (p.som ? ' com-som' : '')), nf = p.m.length; cab.style.cssText = `--r:${r};--w:${p.filme ? p.filme[0] : p.capa[1]}`;
  cab.innerHTML = `<div class="proj-t"><p class="cat">${frase(p.cat[L])}</p><h2 id="projT"></h2></div><div class="proj-i"><p class="intro">${p.intro[L]}</p><div class="proj-x"><ul>${p.serv[L].map(s => `<li>${frase(s)}</li>`).join('')}</ul>${nf > 1 ? `<button type="button" class="desce">${t('fotos')(nf)}</button>` : ''}</div></div><div class="proj-m">${p.filme ? `<video src="${pasta}filme.mp4${p.ini ? '#t=' + p.ini : ''}" poster="${pasta}capa.webp" width="${p.filme[0]}" height="${p.filme[1]}" controls playsinline muted loop preload="metadata" aria-label="${p.alt[L]}"></video>` : `<img src="${pasta}${p.capa[0]}.webp" width="${p.capa[1]}" height="${p.capa[2]}" alt="${p.alt[L]}">`}</div>`;
  $('h2', cab).textContent = p.t; proj.append(fe);
  if (p.som) {
    const v = $('video', cab), so = el('button', 'fecha som', `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path class="ondas" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span></span>`), txt = () => { $('span', so).textContent = t(v.muted ? 'somL' : 'somD'); so.classList.toggle('on', !v.muted); };
    so.type = 'button'; so.onclick = () => { v.muted = !v.muted; if (!v.muted) { if (!v.volume) v.volume = 1; v.play().catch(() => {}); } txt(); }; v.addEventListener('volumechange', txt); txt(); proj.append(so);
  }
  cab.prepend(luzDe(p, cab)); proj.append(cab);
  const lista = midias(p);
  if (lista.length > 1) {
    const g = el('div', 'gal'); let serie = 'tudo';
    const poe = () => { const it = lista.filter(i => serie === 'tudo' || i[1][3] === serie); monta(g, it, i => i[1][1] / i[1][2], i => { const b = el('button', '', `<img src="${pasta}${pad(i[1][0])}-s.webp" width="${i[1][1]}" height="${i[1][2]}" alt="${p.alt[L]}" loading="lazy" decoding="async">`); b.type = 'button'; b.setAttribute('aria-label', t('ampliar')); b.onclick = () => abreLuz(it, it.indexOf(i), b); return b; }, 3.4); };
    if (p.id === 'ia-generativa') {
      const s = el('div', 'filtros series'); s.setAttribute('role', 'group');
      Object.keys(t('s')).forEach(k => { const b = el('button', '', `${t('s')[k]}<small>${lista.filter(i => k === 'tudo' || i[1][3] === k).length}</small>`); b.type = 'button'; b.setAttribute('aria-pressed', k === serie); b.onclick = () => { serie = k; $$('button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); anima(poe); }; s.append(b); });
      proj.append(s);
    }
    poe(); $('.desce', cab).onclick = () => (g.previousElementSibling.matches('.series') ? g.previousElementSibling : g).scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth' }); proj.append(g); proj._refaz = poe;
  } else proj._refaz = null;
  const n = P[(P.indexOf(p) + 1) % P.length], px = el('button', 'prox', `<span>${t('prox')}</span><b></b>`); px.type = 'button'; $('b', px).textContent = n.t;
  px.onclick = () => { history.replaceState({ v: 1 }, '', '#project/' + n.id); anima(() => { desenha(n); aberto = n; proj.scrollTop = 0; }, toca1); }; proj.append(px);
}
function toca1() { const v = $('.proj-m video', proj); if (v && !calmo.matches) v.play().catch(() => {}); const f = $('.fecha', proj); f && f.focus({ preventScroll: true }); }
function abre(id, origem) {
  const p = P.find(o => o.id === id); if (!p) return; volta = origem || cartoes[id] || $('[data-abrir="ia-generativa"]'); aberto = p;
  const cq = origem && $('.q', origem); if (cq) cq.style.viewTransitionName = 'foco';
  anima(() => { if (cq) cq.style.viewTransitionName = ''; desenha(p); proj.hidden = false; proj.scrollTop = 0; prende(true); const m = $('.proj-m', proj); if (cq) m.firstElementChild.style.viewTransitionName = 'foco'; }, () => { const m = $('.proj-m', proj); if (m) m.firstElementChild.style.viewTransitionName = ''; toca1(); });
}
function fecha() {
  if (!aberto) return; const id = aberto.id, c = cartoes[id], m = $('.proj-m', proj).firstElementChild; aberto = null;
  if (location.hash.startsWith('#project/')) history.replaceState(null, '', location.pathname + location.search);
  const cq = c && c.isConnected && c.getBoundingClientRect().bottom > 0 && c.getBoundingClientRect().top < innerHeight && proj.scrollTop < innerHeight * .6 ? $('.q', c) : null; if (cq) m.style.viewTransitionName = 'foco';
  anima(() => { m.style.viewTransitionName = ''; proj.hidden = true; proj.replaceChildren(); prende(false); if (cq) cq.style.viewTransitionName = 'foco'; volta && volta.focus({ preventScroll: true }); }, () => { if (cq) cq.style.viewTransitionName = ''; });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-abrir]'); if (!b) return; previaOff(b); history.pushState({ v: 1 }, '', '#project/' + b.dataset.abrir); abre(b.dataset.abrir, b); });
const previaOff = b => { const v = $('video', b); if (v) { b._on = false; v.pause(); b.classList.remove('toca'); } };
const rota = () => { const m = location.hash.match(/^#project\/(.+)/); if (!luz.hidden) fechaLuz(); if (m) { if (!aberto) abre(m[1]); else if (aberto.id !== m[1]) { const p = P.find(o => o.id === m[1]); if (p) { aberto = p; desenha(p); proj.scrollTop = 0; } } } else if (aberto) fecha(); };
addEventListener('popstate', rota);

/* ---------- imagem ampliada ---------- */
const luz = $('#luz'); let fila = [], iL = 0, voltaL = null;
luz.innerHTML = `<button type="button" class="ico x"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><figure></figure><div class="luz-b"><button type="button" class="ico a"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="n" aria-live="polite"></span><button type="button" class="ico s"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
const fig = $('figure', luz);
function poeLuz(i, dir, tecla) {
  iL = (i + fila.length) % fila.length; const [id, m] = fila[iL], im = new Image(); im.width = m[1]; im.height = m[2]; im.draggable = false; im.alt = P.find(p => p.id === id).alt[L];
  im.style.background = `center/100% 100% url(midia/${id}/${pad(m[0])}-s.webp)`; im.src = `midia/${id}/${pad(m[0])}.webp`; fig.replaceChildren(im);
  if (dir && !tecla && !calmo.matches) im.animate([{ transform: `translateX(${dir * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' });
  $('.n', luz).textContent = `${iL + 1} / ${fila.length}`; [1, -1].forEach(d => { const [a, b] = fila[(iL + d + fila.length) % fila.length]; new Image().src = `midia/${a}/${pad(b[0])}.webp`; });
}
function abreLuz(f, i, de) {
  fila = f; voltaL = de; const mi = $('img', de); mi.style.viewTransitionName = 'foco';
  anima(() => { mi.style.viewTransitionName = ''; poeLuz(i); luz.hidden = false; proj.inert = true; if (!aberto) prende(true); $('img', fig).style.viewTransitionName = 'foco'; }, () => { const n = $('img', fig); if (n) n.style.viewTransitionName = ''; $('.x', luz).focus({ preventScroll: true }); });
}
function fechaLuz() { if (luz.hidden) return; anima(() => { luz.hidden = true; proj.inert = false; if (!aberto) prende(false); fig.replaceChildren(); voltaL && voltaL.focus({ preventScroll: true }); }); }
$('.x', luz).onclick = fechaLuz; $('.a', luz).onclick = () => poeLuz(iL - 1, -1); $('.s', luz).onclick = () => poeLuz(iL + 1, 1);
let px0 = null, tp = 0;
luz.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; px0 = [e.clientX, e.clientY]; tp = e.timeStamp; luz.setPointerCapture(e.pointerId); });
luz.addEventListener('pointermove', e => { const im = $('img', fig); if (px0 && im) im.style.transform = `translateX(${e.clientX - px0[0]}px)`; });
luz.addEventListener('pointercancel', () => { px0 = null; const im = $('img', fig); if (im) im.style.transform = ''; });
luz.addEventListener('pointerup', e => {
  if (!px0) return; const dx = e.clientX - px0[0], dy = e.clientY - px0[1], v = Math.abs(dx) / Math.max(1, e.timeStamp - tp); px0 = null; const im = $('img', fig), r = im.getBoundingClientRect();
  if (Math.abs(dx) > 90 || (v > .3 && Math.abs(dx) > 24)) return poeLuz(iL + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  im.style.transform = ''; if (Math.abs(dx) < 6 && Math.abs(dy) < 6 && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) fechaLuz(); else if (dx) im.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.16,1,.3,1)' });
});
addEventListener('keydown', e => {
  if (!luz.hidden) { if (e.key === 'Escape') fechaLuz(); if (e.key === 'ArrowRight') poeLuz(iL + 1, 1, true); if (e.key === 'ArrowLeft') poeLuz(iL - 1, -1, true); return; }
  if (e.key === 'Escape') { if (aberto) history.state && history.state.v ? history.back() : fecha(); else menu(false); }
});

/* ---------- menu, tema, idioma ---------- */
function menu(v) { if (topo.classList.contains('aberto') === v) return; topo.classList.toggle('aberto', v); $('#btnMenu').setAttribute('aria-expanded', v); $('#btnMenu').setAttribute('aria-label', t(v ? 'menuF' : 'menuA')); document.body.style.overflow = v ? 'hidden' : ''; [$('main'), $('.pe')].forEach(n => n.inert = v); }
$('#btnMenu').onclick = () => menu(!topo.classList.contains('aberto'));
const avisa = (n, detail) => document.dispatchEvent(new CustomEvent('vision:' + n, { detail }));
const temaAtual = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
const marcaPrefs = () => { $$('[data-tema]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tema === temaAtual())); $$('[data-idioma]').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === L)); };
const mudaTema = n => { if (n === temaAtual()) return; document.documentElement.dataset.theme = n; const c = $('meta[name=theme-color]'); if (c) c.content = n === 'light' ? '#e8ebec' : '#070a0c'; guarda('vision-theme', n); marcaPrefs(); avisa('tema', n); };
const mudaIdioma = n => { if (n === L) return; L = n; guarda('vision-language', L); idioma(); avisa('idioma', L); };
window.Vision = { tema: { atual: temaAtual, muda: mudaTema }, idioma: { atual: () => L, muda: mudaIdioma }, menu };
function idioma() {
  document.documentElement.lang = L === 'pt' ? 'pt-BR' : 'en';
  $$('[data-t]').forEach(e => { const v = t(e.dataset.t); if (e.hasAttribute('data-linhas')) e.dataset.txt = v; else e.innerHTML = v; }); $$('[data-t-alt]').forEach(e => e.alt = t(e.dataset.tAlt));
  mani.setAttribute('aria-label', t('manifesto')); mani.innerHTML = t('manifesto').split(' ').map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' '); palavras = $$('.w', mani);
  obras.forEach(p => { $('.leg span', cartoes[p.id]).textContent = frase(p.cat[L]); cartoes[p.id].setAttribute('aria-label', `${t('abrir')}: ${p.t}`); });
  $$('.col button').forEach(b => b.setAttribute('aria-label', t('ampliar'))); $$('#amostras button').forEach(b => b.setAttribute('aria-label', t('cena')[b.dataset.k]));
  const alvos = ['ia', 'projects:filme', 'projects:foto', 'projects:filme', 'process'];
  $('#cap').replaceChildren(...t('cap').map((c, i) => { const li = el('li', '', `<button type="button"><span>${c}</span><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`); $('button', li).onclick = () => { const [s, f] = alvos[i].split(':'); if (f) $(`#filtros [data-f=${f}]`).click(); rola($('#' + s)); }; return li; }));
  $('.x', luz).setAttribute('aria-label', t('fechar')); $('.a', luz).setAttribute('aria-label', t('ant')); $('.s', luz).setAttribute('aria-label', t('seg'));
  $('#btnPlay').setAttribute('aria-label', t(tocando ? 'pausa' : 'toca')); marcaPrefs(); botoesFiltro(); refazLinhas();
}

/* ---------- partida ---------- */
idioma(); if (calmo.matches) toca(false); titulos.forEach(h => vis.observe(h)); mede();
let larg = innerWidth, tr;
addEventListener('resize', () => { clearTimeout(tr); tr = setTimeout(() => { if (innerWidth === larg) return mede(); larg = innerWidth; montaGrade(); refazLinhas(); proj._refaz && aberto && proj._refaz(); mede(); }, 160); });
document.fonts && document.fonts.ready.then(() => { refazLinhas(); mede(); });
if (document.readyState === 'complete') carregaQuadros(); else addEventListener('load', carregaQuadros);
ultimo = performance.now(); requestAnimationFrame(quadro); if (location.hash.startsWith('#project/')) rota();

/* ---------- botao de vidro: brilho segue o mouse; no Chromium a borda dobra a imagem de tras ---------- */
$$('.bt.vidro').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--gx', (e.clientX - r.left).toFixed(0) + 'px'); b.style.setProperty('--gy', (e.clientY - r.top).toFixed(0) + 'px'); }, { passive: true });
  if (!(navigator.userAgentData && navigator.userAgentData.brands.some(m => m.brand === 'Chromium')) || matchMedia('(prefers-reduced-transparency:reduce)').matches) return;
  const s = el('div', 'sr'); s.setAttribute('aria-hidden', 'true'); document.body.append(s);
  new ResizeObserver(() => {
    const w = b.offsetWidth, h = b.offsetHeight; if (!w) return; const r = h / 2, q = h * .2;
    const mapa = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="a"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="d"><feGaussianBlur stdDeviation="${q * .55}"/></filter></defs><rect width="${w}" height="${h}"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#a)"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#b)" style="mix-blend-mode:screen"/><rect x="${q}" y="${q}" width="${w - 2 * q}" height="${h - 2 * q}" rx="${r - q}" fill="#800080" filter="url(#d)"/></svg>`;
    s.innerHTML = `<svg width="0" height="0"><filter id="lente" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="data:image/svg+xml,${encodeURIComponent(mapa)}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="-70" xChannelSelector="R" yChannelSelector="B"/></filter></svg>`;
    b.style.backdropFilter = 'url(#lente) blur(2px) saturate(1.8) brightness(1.25)';
  }).observe(b);
});
})();

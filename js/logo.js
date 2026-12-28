/* Logo de recortes da VISION.MOVV. Uso: <span data-logo="abertura|mini|rodape">VISION.MOVV</span> */
(() => {
'use strict';
const PASTA = ((document.currentScript && document.currentScript.src) || 'js/logo.js').replace(/js\/logo\.js.*$/, '') + 'midia/logo/';
/* recortes no sprite: nome -> [x, y, largura, altura] em px do GIF original */
const [G, P] = [{"w":1875,"h":1401,"p":{"S4":[2.5,2.5,153.8,388.8],"O7":[161.2,2.5,250.0,375.0],"N1":[416.2,2.5,280.0,372.5],"M5":[701.2,2.5,327.5,337.5],"V1":[1033.8,2.5,262.5,333.8],"I2":[1301.2,2.5,176.2,330.0],"I4":[1482.5,2.5,118.8,307.5],"S2":[1606.2,2.5,177.5,297.5],"O8":[2.5,396.2,142.5,297.5],"M4":[150.0,396.2,198.8,292.5],"O5":[353.8,396.2,326.2,283.8],"O2":[685.0,396.2,170.0,265.0],"N3":[860.0,396.2,162.5,262.5],"N4":[1027.5,396.2,241.2,262.5],"V2":[1273.8,396.2,132.5,261.2],"I1":[1411.2,396.2,98.8,261.2],"I7":[1515.0,396.2,155.0,255.0],"S6":[2.5,698.8,218.8,252.5],"O1":[226.2,698.8,270.0,252.5],"I3":[501.2,698.8,105.0,241.2],"O6":[611.2,698.8,257.5,238.8],"N2":[873.8,698.8,196.2,238.8],"V3":[1075.0,698.8,170.0,237.5],"I6":[1250.0,698.8,121.2,235.0],"I9":[1376.2,698.8,121.2,235.0],"N6":[1502.5,698.8,191.2,233.8],"I8":[1698.8,698.8,133.8,232.5],"N5":[2.5,956.2,141.2,232.5],"O4":[148.8,956.2,258.8,230.0],"I5":[412.5,956.2,92.5,226.2],"M2":[510.0,956.2,217.5,225.0],"O3":[732.5,956.2,148.8,222.5],"M1":[886.2,956.2,290.0,222.5],"S3":[1181.2,956.2,263.8,217.5],"M3":[1450.0,956.2,296.2,216.2],"S5":[2.5,1193.8,166.2,205.0],"S1":[173.8,1193.8,186.2,202.5],"P4":[365.0,1193.8,80.0,52.5],"P2":[450.0,1193.8,62.5,47.5],"P3":[517.5,1193.8,71.2,46.2],"P6":[593.8,1193.8,62.5,46.2],"P1":[661.2,1193.8,70.0,45.0],"P5":[736.2,1193.8,72.5,41.2]}},{"w":1917,"h":1454,"p":{"S4":[8.3,8.3,154.2,387.5],"O7":[179.2,8.3,250.0,375.0],"N1":[445.8,8.3,279.2,370.8],"M5":[741.7,8.3,329.2,337.5],"V1":[1087.5,8.3,262.5,333.3],"I2":[1366.7,8.3,175.0,329.2],"I4":[1558.3,8.3,120.8,308.3],"O8":[1695.8,8.3,141.7,300.0],"S2":[8.3,412.5,175.0,295.8],"M4":[200.0,412.5,200.0,291.7],"O5":[416.7,412.5,325.0,283.3],"O2":[758.3,412.5,170.8,266.7],"V2":[945.8,412.5,133.3,262.5],"I1":[1095.8,412.5,100.0,262.5],"N3":[1212.5,412.5,162.5,262.5],"N4":[1391.7,412.5,241.7,262.5],"I7":[1650.0,412.5,154.2,254.2],"S6":[8.3,725.0,220.8,250.0],"O1":[245.8,725.0,270.8,250.0],"I3":[533.3,725.0,104.2,241.7],"V3":[654.2,725.0,170.8,237.5],"O6":[841.7,725.0,258.3,237.5],"N2":[1116.7,725.0,195.8,237.5],"I6":[1329.2,725.0,120.8,233.3],"I8":[1466.7,725.0,133.3,233.3],"I9":[1616.7,725.0,120.8,233.3],"N5":[1754.2,725.0,141.7,233.3],"N6":[8.3,991.7,191.7,233.3],"O4":[216.7,991.7,258.3,229.2],"I5":[491.7,991.7,91.7,225.0],"M1":[600.0,991.7,291.7,225.0],"M2":[908.3,991.7,216.7,225.0],"O3":[1141.7,991.7,150.0,220.8],"S3":[1308.3,991.7,262.5,216.7],"M3":[1587.5,991.7,295.8,216.7],"S1":[8.3,1241.7,187.5,204.2],"S5":[212.5,1241.7,166.7,204.2],"P4":[395.8,1241.7,79.2,54.2],"P1":[491.7,1241.7,70.8,45.8],"P2":[579.2,1241.7,62.5,45.8],"P3":[658.3,1241.7,70.8,45.8],"P6":[745.8,1241.7,62.5,45.8],"P5":[825.0,1241.7,70.8,41.7]}}];
/* as seis versoes que existem no GIF, letra por letra. O recorte O8 ficou de fora: de tao estreito, le-se I */
const SETS = ['V1 I1 S1 I6 O1 N1 P1 M1 O3 V1 V1', 'V2 I2 S2 I7 O4 N2 P2 M2 O3 V2 V1', 'V2 I3 S3 I8 O2 N3 P3 M2 O5 V2 V1', 'V1 I4 S4 I2 O5 N4 P5 M3 O6 V2 V1', 'V2 I5 S5 I8 O1 N5 P4 M4 O4 V3 V3', 'V3 I5 S6 I9 O7 N6 P6 M5 O2 V3 V3'].map(s => s.split(' '));
const OPC = SETS[0].map((_, i) => [...new Set(SETS.map(s => s[i]))]);
const X = [295, 480, 696, 907, 1110, 1330, 1533, 1755, 1965, 2180, 2385], Y = [418, 414, 420, 412, 420, 412, 532, 418, 418, 420, 418];
const POSE = 280, TROCA = 380; /* passo do stop motion; intervalo minimo entre trocas da mesma letra (menos de 3 por segundo) */
const calmo = matchMedia('(prefers-reduced-motion: reduce)'), rnd = (a, b) => a + Math.random() * (b - a), um = a => a[Math.random() * a.length | 0];
const todos = []; let quadro = 0, ant = 0, mx = -1e5, my = -1e5, mt = -1e9;

function veste(l, nome) {
  const S = l.d.mini ? P : G, p = S.p[nome], s = l.c.style; l.nome = nome;
  [['--w', p[2]], ['--h', p[3]], ['--bx', p[0]], ['--by', p[1]]].forEach(([k, v]) => s.setProperty(k, v / 100));
}
function troca(l, agora, nome) {
  if (agora - l.tt < TROCA) return false; l.tt = agora;
  veste(l, nome || um(OPC[l.i].filter(n => n !== l.nome))); pose(l); return true;
}
const pose = l => { const f = l.d.mini ? .7 : 1; l.jr = rnd(-6, 6) * f; l.jx = rnd(-.05, .05) * f; l.jy = rnd(-.09, .09) * f; };

function monta(el) {
  if (el._logo) return el._logo;
  const tipo = el.dataset.logo || 'abertura', d = el._logo = { el, tipo, mini: tipo === 'mini', ls: [], naTela: false, ativo: false, fila: [], set: 0, tp: 0, ts: 0, tf: 0, u: 0 };
  if (el.textContent.trim()) { const t = document.createElement('span'); t.className = 'vl-txt'; t.append(...el.childNodes); el.append(t); }
  else if (!el.hasAttribute('aria-label') && !el.closest('[aria-hidden=true]')) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'VISION.MOVV'); }
  const p = document.createElement('span'); p.className = 'vl-p'; p.setAttribute('aria-hidden', 'true'); d.p = p;
  const S = d.mini ? P : G, arq = PASTA + (d.mini ? 'letras-p.webp' : 'letras.webp');
  p.style.setProperty('--sw', S.w / 100); p.style.setProperty('--sh', S.h / 100);
  X.forEach((x, i) => {
    const e = document.createElement('span'), c = document.createElement('span'); e.className = 'vl-l'; c.className = 'vl-c'; c.style.backgroundImage = `url("${arq}")`; e.append(c); p.append(e);
    const l = { d, i, e, c, tt: -1e9, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, perto: false, pega: null, solta: 0 };
    [['--x', (x - 150) / 100], ['--y', (Y[i] - 225) / 100], ['--x2', (i < 7 ? x - 150 : x - 1090) / 100], ['--y2', (Y[i] - 225) / 100 + (i < 7 ? 0 : 3.85)]].forEach(([k, v]) => e.style.setProperty(k, v));
    veste(l, SETS[0][i]); pose(l); if (calmo.matches) { l.jr *= .5; } d.ls.push(l); if (!d.mini) toque(l);
  });
  el.append(p); el.classList.add('vl'); d.ls.forEach(pinta);
  if (!calmo.matches) {
    if (!d.mini) p.classList.add('vl-e');
    if (d.mini) { const a = el.closest('a,button') || el; a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { d.ativo = true; embaralha(el); } }); a.addEventListener('pointerleave', () => d.ativo = false); }
    olho.observe(el);
  }
  todos.push(d); return d;
}

/* entrada: cola um recorte por vez, em passos */
function entra(d) {
  if (d.entrou) return; d.entrou = true; const im = new Image();
  const vai = () => { d.p.classList.remove('vl-e'); d.ls.forEach((l, k) => l.c.animate([{ opacity: 0, transform: `translate(-50%,-50%) translateY(-14%) scale(1.32) rotate(${rnd(-16, 16).toFixed(1)}deg)` }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'translate(-50%,-50%)' }], { duration: 260, delay: 120 + k * 55, easing: 'steps(5,end)', fill: 'backwards' })); d.ts = d.tf = performance.now() + 1600; };
  im.src = PASTA + 'letras.webp'; (im.decode ? im.decode() : Promise.resolve()).then(vai, vai);
}
const olho = new IntersectionObserver(es => es.forEach(e => { const d = e.target._logo; d.naTela = e.isIntersecting; if (d.naTela && !d.mini) entra(d); d.caixa = null; liga(); }), { rootMargin: '40px' });

function embaralha(el) {
  const d = el._logo || monta(el); if (calmo.matches) return;
  let n; do n = Math.random() * SETS.length | 0; while (n === d.set); d.set = n; const t = performance.now();
  d.fila = d.ls.map((l, k) => [t + k * (d.mini ? 28 : 45), l, SETS[n][l.i]]); liga();
}

/* clique troca; no rodape da para agarrar e jogar */
function toque(l) {
  const c = l.c, d = l.d; let ini = null, mexeu = false;
  c.addEventListener('pointerdown', e => {
    if (e.button || calmo.matches) return; ini = [e.clientX, e.clientY]; mexeu = false; if (d.tipo !== 'rodape') return;
    l.pega = { x: e.clientX, y: e.clientY, ox: l.x, oy: l.y, h: [[e.clientX, e.clientY, e.timeStamp]] }; c.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') e.preventDefault();
    c.classList.add('vl-pega'); l.e.style.setProperty('--z', 20); liga();
  });
  c.addEventListener('pointermove', e => {
    if (ini && Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 6) mexeu = true; const g = l.pega; if (!g) return;
    const u = d.u || 1; g.ax = g.ox + (e.clientX - g.x) / u; g.ay = g.oy + (e.clientY - g.y) / u; g.h.push([e.clientX, e.clientY, e.timeStamp]); if (g.h.length > 6) g.h.shift();
  });
  const larga = e => {
    const g = l.pega; if (!g) return; l.pega = null; c.classList.remove('vl-pega'); l.solta = performance.now(); setTimeout(() => l.pega || l.e.style.removeProperty('--z'), 900);
    if (e.type !== 'pointerup' || !mexeu) return; const h = g.h[0], dt = Math.max(16, e.timeStamp - h[2]) / 1000, u = d.u || 1, lim = v => Math.max(-45, Math.min(45, v));
    if (e.timeStamp - g.h[g.h.length - 1][2] > 90) return; l.vx = lim((e.clientX - h[0]) / u / dt); l.vy = lim((e.clientY - h[1]) / u / dt); l.vr = l.vx * 14;
  };
  c.addEventListener('pointerup', larga); c.addEventListener('pointercancel', larga); c.addEventListener('lostpointercapture', larga);
  c.addEventListener('click', () => { ini = null; if (!mexeu && !calmo.matches) { troca(l, performance.now()); l.vr += rnd(-260, 260); l.vy -= 5; liga(); } });
}

function pinta(l) { l.e.style.transform = `translate3d(calc(var(--u)*${(l.x + l.jx).toFixed(3)}),calc(var(--u)*${(l.y + l.jy).toFixed(3)}),0) rotate(${(l.r + l.jr).toFixed(2)}deg)`; }

function passo(d, agora, dt) {
  const parado = d.el.hasAttribute('data-parado');
  while (d.fila.length && d.fila[0][0] <= agora) { const [, l, n] = d.fila.shift(); l.pega || troca(l, agora, n); }
  if (!d.mini) {
    const r = d.p.getBoundingClientRect(), W = r.width; d.u = W / (duas.matches ? 14.4 : 24);
    /* vento do mouse */
    const recente = agora - mt < 2500, raio = duas.matches ? 1.7 : 2.3;
    d.ls.forEach(l => {
      let ax = 0, ay = 0, ar = 0;
      if (l.pega) { if (l.pega.ax !== undefined) { const nx = l.x + (l.pega.ax - l.x) * Math.min(1, dt * 26), vx = (nx - l.x) / dt; l.y += (l.pega.ay - l.y) * Math.min(1, dt * 26); l.x = nx; l.r += (Math.max(-22, Math.min(22, vx * 2.2)) - l.r) * Math.min(1, dt * 10); } l.vx = l.vy = l.vr = 0; pinta(l); return; }
      if (recente && !d.ls.some(o => o.pega)) {
        const s = getX(l), dx = s[0] - (mx - r.left) / d.u, dy = s[1] - (my - r.top) / d.u, dist = Math.hypot(dx, dy);
        if (dist < raio) { const f = (1 - dist / raio) ** 2, k = dist || 1; ax = dx / k * f * 1.1; ay = dy / k * f * .8; ar = dx / k * f * 20; }
        const dentro = dist < raio * .55; if (dentro && !l.perto) troca(l, agora); l.perto = dentro;
      } else l.perto = false;
      const livre = agora - l.solta < 520, K = livre ? 26 : 150, C = livre ? 3.2 : 13;
      l.vx += ((ax - l.x) * K - l.vx * C) * dt; l.vy += ((ay - l.y) * K - l.vy * C) * dt; l.vr += ((ar - l.r) * K - l.vr * C) * dt;
      l.x += l.vx * dt; l.y += l.vy * dt; l.r += l.vr * dt;
    });
  }
  const anda = d.mini ? d.ativo : !parado;
  if (anda && agora - d.tp > POSE) {
    d.tp = agora; d.ls.forEach(l => { if (Math.random() < (d.mini ? .5 : .42)) pose(l); }); if (d.mini) d.ls.forEach(pinta);
    if (!d.mini && agora > d.ts + 900) { d.ts = agora; troca(um(d.ls), agora); }
    if (agora > (d.tf || 0) + (d.mini ? 1100 : 6500)) { d.tf = agora; embaralha(d.el); }
  } else if (d.mini) d.ls.forEach(pinta);
  if (!d.mini) d.ls.forEach(l => l.pega || pinta(l));
}
const duas = matchMedia('(max-width:860px) and (max-aspect-ratio:1/1)'), getX = l => duas.matches ? [((l.i < 7 ? X[l.i] - 150 : X[l.i] - 1090)) / 100, (Y[l.i] - 225) / 100 + (l.i < 7 ? 0 : 3.85)] : [(X[l.i] - 150) / 100, (Y[l.i] - 225) / 100];

/* um laco so para todas as logos; para fora da tela, com a aba oculta ou sem nada a mover */
const vivo = d => d.naTela && (d.mini ? d.ativo || d.fila.length : true);
function laco(agora) {
  quadro = 0; const dt = Math.min(.032, Math.max(.001, (agora - ant) / 1000)); ant = agora; let algum = false;
  todos.forEach(d => { const v = vivo(d); d.p.classList.toggle('vl-anda', !!v); if (v) { algum = true; passo(d, agora, dt); } });
  if (algum && !document.hidden) quadro = requestAnimationFrame(laco);
}
function liga() { if (!quadro && !calmo.matches && !document.hidden) { ant = performance.now(); quadro = requestAnimationFrame(laco); } }
document.addEventListener('visibilitychange', liga);
addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; mt = performance.now(); }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => mt = -1e9);

/* tres recortes saltam de um ponto e caem (clique do cursor) */
function solta(onde, x, y) {
  if (calmo.matches) return; const p = document.createElement('span'); p.className = 'vl-p'; p.style.cssText = `inset:auto;left:${x}px;top:${y}px;--u:9px;--sw:${P.w / 100};--sh:${P.h / 100}`;
  const nomes = [um(OPC[um([0, 9])]), um(OPC[um([4, 7, 8])]), um(OPC[um([1, 2, 3, 5])])], v0 = rnd(0, 360);
  const fim = nomes.map((n, i) => {
    const c = document.createElement('span'), q = P.p[n], a = (v0 + i * 120 + rnd(-25, 25)) * Math.PI / 180, dx = Math.cos(a) * rnd(34, 58), dy = Math.sin(a) * rnd(24, 42) - 22, g = rnd(-50, 50);
    c.className = 'vl-c'; c.style.backgroundImage = `url("${PASTA}letras-p.webp")`; [['--w', q[2]], ['--h', q[3]], ['--bx', q[0]], ['--by', q[1]]].forEach(([k, v]) => c.style.setProperty(k, v / 100)); p.append(c);
    return c.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 1 }, { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${g}deg)`, opacity: 1, offset: .45, easing: 'cubic-bezier(.4,0,.8,.5)' }, { transform: `translate(-50%,-50%) translate(${dx * 1.35}px,${dy + 70}px) rotate(${g * 2}deg)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }).finished;
  });
  onde.append(p); Promise.allSettled(fim).then(() => p.remove());
}
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calmo.matches) new Image().src = PASTA + 'letras-p.webp';
window.VisionLogo = { monta, embaralha, solta };
const tudo = () => document.querySelectorAll('[data-logo]').forEach(monta);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tudo); else tudo();
})();

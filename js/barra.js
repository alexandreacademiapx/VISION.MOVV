/* Barra do topo: pilulas que deslizam, tema em circulo. Precisa de window.Vision (app.js) so na hora do clique. */
(() => {
'use strict';
const topo = document.getElementById('topo'); if (!topo) return;
const $$ = (s, e = topo) => [...e.querySelectorAll(s)], raiz = document.documentElement;
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const menu = topo.querySelector('.menu'), pil = topo.querySelector('.menu-p'), hubE = topo.querySelector('.hub-e'), marca = topo.querySelector('.marca'), segs = $$('.seg');
$$('.menu a').forEach((a, i) => a.style.setProperty('--i', i));

/* recorta uma camada do tamanho do grupo ate sobrar so o alvo */
const recorta = (camada, alvo, grupo) => { camada.style.clipPath = `inset(0 ${(grupo.offsetWidth - alvo.offsetLeft - alvo.offsetWidth).toFixed(1)}px 0 ${alvo.offsetLeft}px round 99px)`; };

let nSeco = 0;
function seco(fn) { const n = ++nSeco; topo.classList.add('seco'); fn && fn(); requestAnimationFrame(() => requestAnimationFrame(() => { if (n === nSeco) topo.classList.remove('seco'); })); }

/* tema e idioma */
const poeSeg = s => { const b = s.querySelector('[aria-pressed=true]'); if (b && s.offsetWidth) recorta(s.querySelector('.seg-on'), b, s); };

/* links */
let sobre = null;
function poeMenu() {
  const a = sobre || menu.querySelector('a[aria-current]');
  if (!a) { pil.classList.remove('on'); return; }
  if (!pil.classList.contains('on')) { pil.style.transition = 'none'; recorta(pil, a, menu); pil.getBoundingClientRect(); pil.style.transition = ''; pil.classList.add('on'); } else recorta(pil, a, menu);
}
menu.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a && e.pointerType === 'mouse' && a !== sobre) { sobre = a; poeMenu(); } });
menu.addEventListener('pointerleave', () => { sobre = null; poeMenu(); });

const mede = () => seco(() => { hubE.style.setProperty('--corta', Math.max(0, hubE.offsetWidth - marca.offsetWidth) + 'px'); segs.forEach(poeSeg); poeMenu(); });
const mo = new MutationObserver(ms => { if (ms.some(m => m.attributeName === 'aria-current')) poeMenu(); if (ms.some(m => m.attributeName === 'aria-pressed')) segs.forEach(poeSeg); });
mo.observe(topo, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed'] });
/* texto novo, fonte carregada, logo pronta ou janela: mede de novo */
const ro = new ResizeObserver(mede); [marca, ...$$('.menu a'), ...$$('.seg button')].forEach(e => ro.observe(e)); mede();

/* cliques: detail 0 = teclado, que troca na hora */
let nVt = 0;
function tema(v, b, teclado) {
  const T = window.Vision && Vision.tema; if (!T || T.atual() === v) return;
  if (teclado) return seco(() => T.muda(v));
  if (calmo.matches || !document.startViewTransition) return T.muda(v);
  const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), n = ++nVt;
  raiz.classList.add('vt-tema');
  const vt = document.startViewTransition(() => T.muda(v));
  vt.ready.then(() => raiz.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'both', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  vt.finished.catch(() => {}).then(() => { if (n === nVt) raiz.classList.remove('vt-tema'); });
}
topo.addEventListener('click', e => {
  const b = e.target.closest('[data-tema],[data-idioma]'); if (!b) return; const teclado = e.detail === 0;
  if (b.dataset.tema) return tema(b.dataset.tema, b, teclado);
  const I = window.Vision && Vision.idioma; if (!I || I.atual() === b.dataset.idioma) return;
  teclado ? seco(() => I.muda(b.dataset.idioma)) : I.muda(b.dataset.idioma);
});

/* nomes dos grupos para leitores de tela */
const nomes = v => { segs[0].setAttribute('aria-label', v === 'en' ? 'Theme' : 'Tema'); segs[1].setAttribute('aria-label', v === 'en' ? 'Language' : 'Idioma'); };
document.addEventListener('vision:idioma', e => nomes(e.detail));
if (window.Vision && Vision.idioma) nomes(Vision.idioma.atual()); else nomes(raiz.lang === 'en' ? 'en' : 'pt');
})();

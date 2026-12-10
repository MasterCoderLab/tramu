/* TRAMU · prototipo interactivo. Todo es simulado: no hay servidor, ni cuentas, ni conexión con administraciones.
   El estado de la demo (idioma, tema, citas, avisos…) se guarda solo en este dispositivo (localStorage). */
import { ic } from './icons.js';
import * as D from './data.js';
import { reply, privacy, CHIPS } from './assistant.js';
import { SCREENS } from './screens.js';

const CFG = window.TRAMU_CONFIG || {};
const KEY = 'tramu-demo-v1';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- estado ---------------- */
const DAY = 864e5;
export const addWD = (d, n) => { d = new Date(d); d.setHours(12, 0, 0, 0); let k = 0; while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) k++; } return d; };
export const wdBetween = (a, b) => { a = new Date(a); a.setHours(12, 0, 0, 0); b = new Date(b); b.setHours(12, 0, 0, 0); let n = 0; while (a < b) { a.setDate(a.getDate() + 1); if (a.getDay() % 6) n++; } return n; };
function seed(s) {
  const now = Date.now(), at = (wd, h, m) => { const d = addWD(now, wd); d.setHours(h, m, 0, 0); return d.getTime(); };
  return Object.assign(s, {
    v: 1, theme: s.theme || 'system', bigText: !!s.bigText, reduce: !!s.reduce,
    appts: [{ id: 'a1', z: 'nan', office: 'nagusia', mode: 'aurrez', at: at(3, 10, 30), remind: true }],
    reqs: [
      { id: 'r1', kind: 'laguntza', name: { eu: 'Alokairurako laguntza', es: 'Ayuda al alquiler' }, ref: 'TRM-2026-0412', org: { eu: 'Etxebizitza saila · simulazioa', es: 'Departamento de vivienda · simulación' }, cur: 2, dates: [now - 12 * DAY, now - 11 * DAY, now - 26 * 36e5], eta: { eu: 'Ebazpena: urtarrilaren erdialdean (estimazioa)', es: 'Resolución: a mediados de enero (estimación)' } },
      { id: 'r2', kind: 'hitzordua', name: { eu: 'NANa berritzea', es: 'Renovación del DNI' }, ref: 'TRM-2026-0587', org: { eu: 'NANaren bulegoa · simulazioa', es: 'Oficina del DNI · simulación' }, cur: 1, dates: [now - 3 * DAY, now - 2 * DAY], eta: { eu: 'Hitzordua aurreko egunean gogoraraziko dizut', es: 'Te recordaré la cita el día anterior' } },
      { id: 'r3', kind: 'ziurtagiria', name: { eu: 'Errolda-ziurtagiria', es: 'Certificado de empadronamiento' }, ref: 'TRM-2026-0601', org: { eu: 'Udala · simulazioa', es: 'Ayuntamiento · simulación' }, cur: 2, dates: [now - 6 * DAY, now - 5 * DAY, now - 4 * DAY], eta: { eu: 'Deskargatzeko prest (fikziozkoa)', es: 'Listo para descargar (ficticio)' } }
    ],
    notes: [
      { id: 'n1', icon: 'timer', tint: 't-amber', t: { eu: 'Epea amaitzear: errekerimendua', es: 'Plazo a punto de vencer: requerimiento' }, b: { eu: '7 lanegun geratzen zaizkizu errolda-ziurtagiria bidaltzeko.', es: 'Te quedan 7 días hábiles para enviar el certificado de empadronamiento.' }, at: now - 2 * 36e5, read: false, go: '#/app/dokumentuak/gutuna/errekerimendua' },
      { id: 'n2', icon: 'track', tint: 't-blue', t: { eu: 'Zure eskaeraren egoera aldatu da', es: 'Ha cambiado el estado de tu solicitud' }, b: { eu: 'Alokairurako laguntza: «Aztertzen» egoerara pasatu da.', es: 'Ayuda al alquiler: ha pasado a «En revisión».' }, at: now - 26 * 36e5, read: false, go: '#/app/jarraipena/r1' },
      { id: 'n3', icon: 'calendar', tint: 't-green', t: { eu: 'Hitzordua baieztatuta: NANa berritzea', es: 'Cita confirmada: renovación del DNI' }, b: { eu: 'Gogorarazle bat jasoko duzu egun bat lehenago.', es: 'Recibirás un recordatorio un día antes.' }, at: now - 2 * DAY, read: true, go: '#/app/hitzorduak' },
      { id: 'n4', icon: 'grad', tint: 't-cyan', t: { eu: 'Ikastaro berri bat zure profilerako', es: 'Nuevo curso para tu perfil' }, b: { eu: 'Doako prestakuntza: ofimatika eta administrazio digitala.', es: 'Formación gratuita: ofimática y administración digital.' }, at: now - 3 * DAY, read: true, go: '#/app/enplegua?tab=ikastaroak' }
    ],
    saved: { jobs: [], aids: [] }, checks: {}, explained: {},
    remind: { epeak: true, hitzorduak: true, egoera: true, laguntzak: false }
  });
}
function load() {
  let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { s = {}; }
  if (s.v !== 1) s = seed({ lang: s.lang, theme: s.theme });
  const q = new URLSearchParams(location.search).get('lang') || new URLSearchParams(location.hash.split('?')[1] || '').get('lang');
  if (q === 'es' || q === 'eu') s.lang = q;
  if (s.lang !== 'es' && s.lang !== 'eu') s.lang = 'eu';
  return s;
}
export let S = load();
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
export const resetDemo = () => { const { lang, theme, bigText, reduce } = S; S = seed({ lang, theme, bigText, reduce }); save(); V = {}; };
save();

/* ---------------- idioma y formatos ---------------- */
export const T = (eu, es) => S.lang === 'eu' ? eu : es;
export const X = o => o ? (o[S.lang] ?? o.eu) : '';
/* Fechas sin depender de Intl (muchos navegadores no traen datos del euskera) */
const WD = { eu: ['igandea', 'astelehena', 'asteartea', 'asteazkena', 'osteguna', 'ostirala', 'larunbata'], es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] };
const WS = { eu: ['ig.', 'al.', 'ar.', 'az.', 'og.', 'or.', 'lr.'], es: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] };
const MO = { eu: ['urtarrila', 'otsaila', 'martxoa', 'apirila', 'maiatza', 'ekaina', 'uztaila', 'abuztua', 'iraila', 'urria', 'azaroa', 'abendua'], es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] };
const MS = { eu: ['urt.', 'ots.', 'mar.', 'api.', 'mai.', 'eka.', 'uzt.', 'abu.', 'ira.', 'urr.', 'aza.', 'abe.'], es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] };
const gen = m => m.replace(/a$/, '') + 'aren';            // abendua -> abenduaren
export const dDay = (d, l = S.lang) => { d = new Date(d); return l === 'eu' ? `${gen(MO.eu[d.getMonth()])} ${d.getDate()}a` : `${d.getDate()} de ${MO.es[d.getMonth()]}`; };
export const dLong = (d, l = S.lang) => { const w = WD[l][new Date(d).getDay()]; return `${w[0].toUpperCase() + w.slice(1)}, ${dDay(d, l)}`; };
export const mShort = (d, l = S.lang) => MS[l][new Date(d).getMonth()];
export const wShort = (d, l = S.lang) => WS[l][new Date(d).getDay()];
export const monthYear = (d, l = S.lang) => { d = new Date(d); return l === 'eu' ? `${d.getFullYear()}ko ${MO.eu[d.getMonth()]}` : `${MO.es[d.getMonth()][0].toUpperCase() + MO.es[d.getMonth()].slice(1)} de ${d.getFullYear()}`; };
export const hm = d => { d = new Date(d); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
export const rel = ts => {
  const m = Math.round((Date.now() - ts) / 6e4);
  if (m < 1) return T('orain', 'ahora');
  if (m < 60) return T(`orain dela ${m} min`, `hace ${m} min`);
  const h = Math.round(m / 60); if (h < 24) return T(`orain dela ${h} h`, `hace ${h} h`);
  const d = Math.round(h / 24); return d === 1 ? T('atzo', 'ayer') : T(`orain dela ${d} egun`, `hace ${d} días`);
};

/* ---------------- tema ---------------- */
const mq = matchMedia('(prefers-color-scheme: dark)');
export function applyTheme() {
  const dark = S.theme === 'dark' || (S.theme === 'system' && mq.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.classList.toggle('big-text', !!S.bigText);
  document.documentElement.classList.toggle('reduce', !!S.reduce);
  const vid = route().parts[0] === 'bideoa';
  $('#themeColor').content = vid ? '#070D18' : dark ? '#0A111E' : '#F3F6FB';
}
mq.addEventListener?.('change', () => S.theme === 'system' && applyTheme());

/* ---------------- interfaz común: toasts, push, hojas ---------------- */
export function toast(msg, icon = 'checkCircle') {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = ic(icon) + `<span>${msg}</span>`;
  $('#toasts').append(t); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2600);
}
export const buzz = () => { try { navigator.vibrate?.(8); } catch (e) { } };
export function notify(n, show = true) {
  n = Object.assign({ id: 'n' + Date.now(), at: Date.now(), read: false }, n);
  S.notes.unshift(n); save(); updateBadge();
  if (!show) return;
  $('.push')?.remove();
  const p = document.createElement('button'); p.className = 'push'; p.setAttribute('aria-label', X(n.t));
  p.innerHTML = `<img src="assets/tramu_logo_simbolo.png" alt=""><div class="grow"><div class="tiny" style="font-weight:700">TRAMU · ${T('orain', 'ahora')} · <span style="color:var(--blue)">DEMO</span></div><div class="title" style="font-size:15px">${X(n.t)}</div><div class="sub" style="font-size:13.5px">${X(n.b)}</div></div>`;
  p.onclick = () => { n.read = true; save(); p.remove(); go(n.go || '#/app/abisuak'); };
  document.body.append(p); buzz();
  setTimeout(() => { p.classList.add('out'); setTimeout(() => p.remove(), 350); }, 4200);
}
export function sheet(html, onMount) {
  closeSheet(true);
  const L = $('#sheetLayer');
  L.innerHTML = `<div class="scrim" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  const sh = $('.sheet', L); sh.setAttribute('tabindex', '-1'); sh.focus({ preventScroll: true });
  onMount?.(sh); return sh;
}
export function closeSheet(now) {
  const L = $('#sheetLayer'); if (!L.firstChild) return;
  if (now) { L.innerHTML = ''; return; }
  $$('.scrim,.sheet', L).forEach(e => e.classList.add('out')); setTimeout(() => L.innerHTML = '', 240);
}
export function updateBadge() {
  const n = S.notes.filter(x => !x.read).length, a = $('.nav a[data-tab=alerts]'); if (!a) return;
  $('.dot', a)?.remove(); if (n) a.insertAdjacentHTML('beforeend', `<span class="dot" aria-label="${n}">${n}</span>`);
}

/* ---------------- enrutador ---------------- */
export function route() {
  const h = (location.hash || '#/').slice(1), [p, qs] = h.split('?');
  return { parts: p.split('/').filter(Boolean), q: new URLSearchParams(qs || ''), raw: h };
}
export const go = h => { if (location.hash === h) render(); else location.hash = h; };
export let V = {};                 // estado efímero de cada pantalla (pasos de los asistentes, chat…)
let prevDepth = 0, prevKey = '';

const TABS = [
  { k: 'home', href: '#/app', icon: 'home', eu: 'Hasiera', es: 'Inicio' },
  { k: 'track', href: '#/app/jarraipena', icon: 'track', eu: 'Tramiteak', es: 'Trámites' },
  { k: 'ai', href: '#/app/laguntzailea', icon: 'sparkles', eu: 'Laguntzailea', es: 'Asistente', cls: 'ai' },
  { k: 'appt', href: '#/app/hitzorduak', icon: 'calendar', eu: 'Hitzorduak', es: 'Citas' },
  { k: 'alerts', href: '#/app/abisuak', icon: 'bell', eu: 'Abisuak', es: 'Avisos' }
];

function sidePanel(sc) {
  const qr = CFG.qr ? `<div class="card qr"><img src="${CFG.qr}" alt="QR"><div><div class="title">${T('Probatu zure mugikorrean', 'Pruébalo en tu móvil')}</div><div class="sub">${T('Eskaneatu QR kodea. Ez da ezer instalatu behar.', 'Escanea el código QR. No hay que instalar nada.')}</div></div></div>` : '';
  return `<aside class="side" aria-label="${T('Demoari buruz', 'Sobre la demo')}">
    <a class="logo-plate" href="#/" aria-label="TRAMU"><img src="assets/tramu_logo_horizontal.png" alt="TRAMU" style="height:40px;width:auto"></a>
    <span class="demo-pill" style="align-self:flex-start"><i></i>${T('PROTOTIPO INTERAKTIBOA', 'PROTOTIPO INTERACTIVO')}</span>
    <h2>${T('Tramite guztiak, aplikazio bakarrean.', 'Todos los trámites, en una sola aplicación.')}</h2>
    <div class="card ctx"><span class="badge b-blue">${T('Pantaila honetan', 'En esta pantalla')}</span><div class="title" id="ctxTitle">${sc.ctxTitle || sc.title}</div><p class="sub" style="margin-top:6px" id="ctxText">${sc.ctx || ''}</p></div>
    ${qr}
    <div class="side-actions">${langSeg()}<button class="btn btn-ghost btn-sm" data-act="theme-cycle">${ic(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}${T('Gaia', 'Tema')}</button><a class="btn btn-ghost btn-sm" href="#/bideoa">${ic('play')}${T('Bideoa', 'Vídeo')}</a></div>
    <p class="tiny">${T('Proiektu kontzeptuala. Datu guztiak fikziozkoak dira eta ez dago administrazio errealekin konektatuta.', 'Proyecto conceptual. Todos los datos son ficticios y no hay conexión con administraciones reales.')}</p>
  </aside>`;
}
export const langSeg = (cls = '') => `<div class="seg ${cls}" role="group" aria-label="${T('Hizkuntza', 'Idioma')}"><span class="thumb"></span><button data-act="lang" data-v="eu" aria-pressed="${S.lang === 'eu'}" lang="eu">Euskara</button><button data-act="lang" data-v="es" aria-pressed="${S.lang === 'es'}" lang="es">Castellano</button></div>`;
export function segThumbs() {
  $$('.seg').forEach(s => { const b = $('[aria-pressed=true]', s), t = $('.thumb', s); if (b && t) { t.style.left = b.offsetLeft + 'px'; t.style.width = b.offsetWidth + 'px'; } });
}

export function render(keepScroll) {
  const r = route(), root = $('#root');
  document.documentElement.lang = S.lang;
  closeSheet(true);
  if (r.parts[0] !== 'app') {
    const sc = (r.parts[0] === 'bideoa' ? SCREENS.video : SCREENS.landing)(r);
    root.innerHTML = sc.html; document.title = sc.docTitle || 'TRAMU';
    applyTheme(); segThumbs(); sc.after?.(); window.scrollTo(0, 0); prevDepth = 0; prevKey = r.parts[0] || '';
    return;
  }
  const key = r.parts.slice(1).join('/') || 'home';
  const sc = SCREENS.resolve(r);
  const depth = sc.depth ?? (r.parts.length - 1);
  const dir = keepScroll ? '' : key === prevKey ? 'fade' : depth > prevDepth ? 'fwd' : depth < prevDepth ? 'back' : 'fade';
  let app = $('.app');
  if (!app) {
    root.innerHTML = `<div class="app-stage">${sidePanel(sc)}<div class="app" id="app">
      <header class="appbar" id="appbar"><div class="in"><span id="barL"></span><h1 id="barT"></h1><span class="demo-pill" title="${T('Demo: datu fikziozkoak', 'Demo: datos ficticios')}"><i></i>DEMO</span>
      <button class="icon-btn lang-mini" data-act="lang-toggle" id="langMini" aria-label="${T('Aldatu hizkuntza', 'Cambiar idioma')}"></button>
      <button class="icon-btn" data-act="settings" aria-label="${T('Ezarpenak', 'Ajustes')}" id="setBtn">${ic('settings')}</button></div></header>
      <div class="scroller" id="scroller"></div><div id="extra"></div>
      <nav class="nav" aria-label="${T('Nabigazio nagusia', 'Navegación principal')}"></nav></div></div>`;
    app = $('.app');
    $('#scroller').addEventListener('scroll', e => $('#appbar').classList.toggle('scrolled', e.target.scrollTop > 4), { passive: true });
  }
  // barra superior
  $('#barL').innerHTML = sc.back ? `<button class="icon-btn" data-go="${sc.back}" aria-label="${T('Atzera', 'Atrás')}">${ic('left')}</button>` : `<a href="#/" aria-label="${T('TRAMUren hasiera-orria', 'Página de inicio de TRAMU')}"><img class="sym" src="assets/tramu_logo_simbolo.png" alt="TRAMU"></a>`;
  $('#barT').textContent = sc.title; $('#langMini').textContent = S.lang === 'eu' ? 'ES' : 'EU';
  $('#langMini').setAttribute('aria-label', S.lang === 'eu' ? 'Cambiar a castellano' : 'Aldatu euskarara');
  $('#setBtn').setAttribute('aria-label', T('Ezarpenak', 'Ajustes'));
  // barra inferior
  $('.nav').setAttribute('aria-label', T('Nabigazio nagusia', 'Navegación principal'));
  $('.nav').innerHTML = TABS.map(t => `<a href="${t.href}" data-tab="${t.k}" class="${t.cls || ''}" ${sc.tab === t.k ? 'aria-current="page"' : ''}><span class="pill">${ic(t.icon)}</span>${X(t)}</a>`).join('');
  app.classList.toggle('flow', !!sc.noNav);
  $('.nav').hidden = !!sc.noNav;
  updateBadge();
  // contenido
  const scr = $('#scroller'), top = scr.scrollTop;
  scr.innerHTML = `<div class="view ${sc.noNav ? 'no-nav' : ''} ${dir ? 'enter-' + dir : ''}" id="main" tabindex="-1">${sc.html}</div>`;
  $('#extra').innerHTML = sc.extra || '';
  if (keepScroll) scr.scrollTop = top; else scr.scrollTop = 0;
  $('#appbar').classList.toggle('scrolled', scr.scrollTop > 4);
  // panel lateral de escritorio
  if ($('#ctxTitle')) { $('#ctxTitle').textContent = sc.ctxTitle || sc.title; $('#ctxText').textContent = sc.ctx || ''; }
  document.title = `${sc.title} · TRAMU`;
  applyTheme(); segThumbs(); sc.after?.(keepScroll);
  prevDepth = depth; prevKey = key;
}
export const rerender = () => render(true);
/* El idioma cambia textos del panel lateral y del cascarón: se reconstruye todo */
export function setLang(l) { if (S.lang === l) return; S.lang = l; save(); const a = $('.app-stage'); if (a) a.remove(); render(); toast(T('Euskara aukeratuta', 'Castellano seleccionado'), 'globe'); }

/* ---------------- eventos globales ---------------- */
const ACTIONS = {
  'lang': el => setLang(el.dataset.v),
  'lang-toggle': () => setLang(S.lang === 'eu' ? 'es' : 'eu'),
  'close-sheet': () => closeSheet(),
  'theme-cycle': () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); const a = $('.app-stage'); if (a) a.remove(); render(true); }
};
export const registerActions = o => Object.assign(ACTIONS, o);
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); buzz(); go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]');
  if (a && ACTIONS[a.dataset.act]) { e.preventDefault(); ACTIONS[a.dataset.act](a, e); }
});
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn,.opt,.case,.act'); if (!b || S.reduce) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), x = document.createElement('span');
  x.className = 'ripple'; x.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.append(x); setTimeout(() => x.remove(), 600);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
window.addEventListener('hashchange', () => render());
window.addEventListener('resize', segThumbs);
document.fonts?.ready.then(segThumbs);
registerActions(SCREENS.actions);
render();
export { D, ic, reply, privacy, CHIPS, CFG };

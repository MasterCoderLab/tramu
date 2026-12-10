/* TRAMU · pantallas. Cada pantalla devuelve { title, html, tab, back, noNav, ctx, after }. */
import { S, T, X, V, $, $$, esc, save, go, rerender, render, toast, notify, sheet, closeSheet, buzz, segThumbs, langSeg,
  dLong, dDay, hm, mShort, wShort, monthYear, rel, addWD, wdBetween, D, ic, reply, privacy, CHIPS, CFG, resetDemo, applyTheme, setLang } from './app.js';

const vids = () => (CFG.videos || {})[S.lang] || {};
const demoNote = (eu, es) => `<div class="notice">${ic('info')}<div>${T(eu, es)}</div></div>`;
const secH = (t, link = '') => `<div class="h-sec"><h2>${t}</h2>${link}</div>`;
const badge = (txt, c = 'b-blue') => `<span class="badge ${c}">${txt}</span>`;
const ex = () => badge(T('Adibidea', 'Ejemplo'), 'b-grey');

/* =================== BIENVENIDA =================== */
function landing() {
  const v = vids();
  return {
    docTitle: T('TRAMU · Tramite guztiak, aplikazio bakarrean', 'TRAMU · Todos los trámites, en una sola aplicación'),
    html: `<div class="landing"><div class="aurora"></div><div class="grain"></div>
    <header class="l-top"><span class="demo-pill"><i></i>${T('PROTOTIPO INTERAKTIBOA', 'PROTOTIPO INTERACTIVO')}</span>
      <button class="icon-btn" data-act="theme-cycle" aria-label="${T('Aldatu gaia (argia/iluna)', 'Cambiar tema (claro/oscuro)')}">${ic(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button></header>
    <main class="l-wrap" id="main">
      <section class="l-hero stagger">
        <span class="logo-plate"><img class="logo-lockup" src="assets/tramu_logo_lockup.png" alt="TRAMU" width="903" height="497"></span>
        <h1>${T('Tramite guztiak, <span class="g">aplikazio bakarrean</span>.', 'Todos los trámites, <span class="g">en una sola aplicación</span>.')}</h1>
        <p class="lead">${T('TRAMU herritarren eta administrazioen arteko zubia da. Zure hitzekin esaten duzu zer behar duzun, eta aplikazioak zer tramite egin, zer dokumentu prestatu eta zein den hurrengo urratsa erakusten dizu.',
          'TRAMU es el puente entre la ciudadanía y las administraciones. Dices con tus palabras lo que necesitas y la aplicación te muestra qué trámite hacer, qué documentos preparar y cuál es el siguiente paso.')}</p>
        <div class="l-lang"><span class="tiny">Hizkuntza · Idioma</span>${langSeg()}</div>
        <div class="l-cta">
          <a class="btn btn-grad" href="#/app" id="ctaApp">${T('Probatu aplikazioa', 'Probar la aplicación')}${ic('arrowRight')}</a>
          <a class="btn btn-ghost" href="#/bideoa" id="ctaVideo">${ic('play')}${T('Ikusi bideoa', 'Ver el vídeo')} · 1:30</a>
        </div>
      </section>
      <section class="col stagger" style="gap:16px">
        <a class="l-video" href="#/bideoa" aria-label="${T('Ikusi bideo promozionala euskaraz', 'Ver el vídeo promocional en castellano')}">
          <img src="${v.poster || ''}" alt="" loading="lazy"><span class="play"><span>${ic('play')}</span></span>
          <span class="cap">${T('Bideo promozionala · Euskaraz', 'Vídeo promocional · En castellano')}</span></a>
        <div class="feat">
          <div class="card"><span class="ico t-blue">${ic('msg')}</span><div><div class="title">${T('Zure hitzekin', 'Con tus palabras')}</div><p class="sub">${T('Idatzi edo esan zer gertatu zaizun; TRAMUk dagozkion tramiteak identifikatzen ditu.', 'Escribe o di qué te ha pasado; TRAMU identifica los trámites que te corresponden.')}</p></div></div>
          <div class="card"><span class="ico t-cyan">${ic('scan')}</span><div><div class="title">${T('Gutunak, hitz errazetan', 'Cartas, en palabras sencillas')}</div><p class="sub">${T('Zer dioen, zer egin behar duzun eta noiz arte.', 'Qué dice, qué tienes que hacer y hasta cuándo.')}</p></div></div>
          <div class="card"><span class="ico t-green">${ic('shield')}</span><div><div class="title">${T('Zure datuak, zure esku', 'Tus datos, en tus manos')}</div><p class="sub">${T('Zure baimenik gabe ez litzateke ezer bidaliko.', 'Sin tu permiso no se enviaría nada.')}</p></div></div>
        </div>
        <div class="transp">${ic('info')}<div>${T('<b>Proiektu kontzeptuala.</b> Demo honek datu fikziozkoak erabiltzen ditu: ez du benetako tramiterik egiten, ez du datu pertsonalik eskatzen eta ez dago inongo administraziorekin konektatuta.',
          '<b>Proyecto conceptual.</b> Esta demo usa datos ficticios: no realiza trámites reales, no pide datos personales y no está conectada con ninguna administración.')}</div></div>
      </section>
    </main>
    <footer class="l-foot">TRAMU · ${T('Herritarren eta administrazioen arteko zubia', 'El puente entre la ciudadanía y las administraciones')} · 2026</footer></div>`
  };
}

/* =================== VÍDEO =================== */
function video() {
  const v = vids();
  return {
    docTitle: T('TRAMU · Bideoa', 'TRAMU · Vídeo'),
    html: `<div class="vpage"><header class="l-top"><a class="icon-btn" href="#/" aria-label="${T('Atzera', 'Atrás')}">${ic('left')}</a>
      ${langSeg()}<a href="#/" aria-label="TRAMU"><img src="assets/tramu_logo_simbolo.png" alt="TRAMU" style="height:30px;width:auto"></a></header>
      <main class="vwrap" id="main">
        <video id="vid" controls playsinline preload="metadata" poster="${v.poster || ''}" src="${v.src || ''}" aria-label="${T('TRAMU bideo promozionala', 'Vídeo promocional de TRAMU')}"></video>
        <div><h1>${T('TRAMU · Bideo promozionala', 'TRAMU · Vídeo promocional')}</h1>
          <p class="sub" style="margin-top:6px">${T('90 segundo · Euskaraz, azpitituluekin · Full HD', '90 segundos · En castellano, con subtítulos · Full HD')}</p></div>
        <div class="row" style="flex-wrap:wrap;gap:10px">
          <a class="btn btn-grad" href="#/app">${T('Probatu aplikazioa', 'Probar la aplicación')}${ic('arrowRight')}</a>
          <a class="btn btn-ghost" href="${v.src || ''}" download>${T('Deskargatu MP4', 'Descargar MP4')}</a>
          ${v.srt ? `<a class="btn btn-ghost" href="${v.srt}" download>${T('Azpitituluak (SRT)', 'Subtítulos (SRT)')}</a>` : ''}
        </div>
        <p class="credits">${T('Animazioa, musika eta gidoia: TRAMU proiektua (jatorrizkoak). Ahotsa: Antton sintesi-ahotsa (HiTZ Zentroa – Aholab, CC BY 4.0), Piper bidez. Tipografia: Figtree (OFL). Ikonoak: Lucide (ISC). Proiektu kontzeptuala: ez dago oraindik erabilgarri.',
          'Animación, música y guion: proyecto TRAMU (originales). Voz: voz sintética Davefx (modelo Piper, conjunto de datos CC0). Tipografía: Figtree (OFL). Iconos: Lucide (ISC). Proyecto conceptual: todavía no disponible.')}</p>
      </main></div>`,
    after() {
      const vid = $('#vid'); if (!vid) return;
      vid.addEventListener('error', () => toast(T('Ezin izan da bideoa kargatu', 'No se ha podido cargar el vídeo'), 'alert'));
    }
  };
}

/* =================== INICIO =================== */
function home() {
  const h = new Date().getHours();
  const hi = h < 13 ? T('Egun on', 'Buenos días') : h < 20 ? T('Arratsalde on', 'Buenas tardes') : T('Gabon', 'Buenas noches');
  const next = [...S.appts].sort((a, b) => a.at - b.at)[0];
  const act = S.reqs.filter(r => r.cur < D.STEPS[r.kind].length - 1);
  const svc = D.SERVICES.map(s => `<button class="svc" data-go="#/app/${s.id}"><span class="ico ${s.tint}">${ic(s.icon)}</span>${X(s)}</button>`).join('');
  return {
    title: 'TRAMU', tab: 'home', depth: 0,
    ctxTitle: T('Hasiera', 'Inicio'), ctx: T('Ane fikziozko erabiltzailearen hasiera: hiru kasu interaktibo, zortzi zerbitzuak, hurrengo hitzordua eta martxan dauden tramiteak.', 'Inicio de Ane, usuaria ficticia: tres casos interactivos, los ocho servicios, la próxima cita y los trámites en curso.'),
    html: `<div class="stagger">
      <div class="hello"><div class="tiny">${dLong(Date.now())}</div><h2>${hi}, <span class="g">Ane</span></h2></div>
      <button class="ask" data-go="#/app/laguntzailea"><span class="grow">${T('Zer behar duzu? Esan zure hitzekin…', '¿Qué necesitas? Dilo con tus palabras…')}</span><span class="go">${ic('sparkles')}</span></button>
      ${secH(T('Probatu kasu hauek', 'Prueba estos casos'), badge(T('Simulazioa', 'Simulación'), 'b-green'))}
      <div class="cases">
        <button class="case c1" data-go="#/app/kasua/langabezia"><span class="bg">${ic('briefcase')}</span><div><div class="n">${T('1. kasua · Langabezia', 'Caso 1 · Desempleo')}</div><h3>${T('Lana galdu dut', 'He perdido mi trabajo')}</h3><p>${T('Tramiteak, dokumentuak eta hurrengo urratsak.', 'Trámites, documentos y siguientes pasos.')}</p></div><span class="go">${T('Hasi', 'Empezar')}${ic('arrowRight')}</span></button>
        <button class="case c2" data-go="#/app/laguntzak"><span class="bg">${ic('aid')}</span><div><div class="n">${T('2. kasua · Laguntzak', 'Caso 2 · Ayudas')}</div><h3>${T('Zer laguntza ditut?', '¿Qué ayudas tengo?')}</h3><p>${T('Aukeratu egoera bat eta ikusi adibideak.', 'Elige una situación y mira ejemplos.')}</p></div><span class="go">${T('Hasi', 'Empezar')}${ic('arrowRight')}</span></button>
        <button class="case c3" data-go="#/app/dokumentuak/gutuna/errekerimendua"><span class="bg">${ic('scan')}</span><div><div class="n">${T('3. kasua · Dokumentuak', 'Caso 3 · Documentos')}</div><h3>${T('Gutun hau ez dut ulertzen', 'No entiendo esta carta')}</h3><p>${T('Administrazio-hizkera, hitz errazetan.', 'Lenguaje administrativo, en palabras sencillas.')}</p></div><span class="go">${T('Hasi', 'Empezar')}${ic('arrowRight')}</span></button>
      </div>
      ${secH(T('Zerbitzuak', 'Servicios'))}
      <div class="grid4">${svc}</div>
      ${next ? secH(T('Hurrengo hitzordua', 'Próxima cita'), `<a href="#/app/hitzorduak">${T('Guztiak', 'Todas')}</a>`) + apptCard(next, false) : ''}
      ${secH(T('Zure tramiteak', 'Tus trámites'), `<a href="#/app/jarraipena">${T('Ikusi denak', 'Ver todos')}</a>`)}
      <div class="card list">${act.map(reqRow).join('') || `<div class="li sub">${T('Ez dago tramiterik martxan.', 'No hay trámites en curso.')}</div>`}</div>
      <div style="margin-top:22px">${demoNote('<b>Demo bat da.</b> Ane eta datu guztiak fikziozkoak dira. Ez da benetako tramiterik egiten eta ez dago administrazioekin konektatuta.', '<b>Es una demo.</b> Ane y todos los datos son ficticios. No se hacen trámites reales ni hay conexión con administraciones.')}</div>
    </div>`
  };
}
function reqRow(r) {
  const st = D.STEPS[r.kind], done = r.cur >= st.length - 1, pct = Math.round(r.cur / (st.length - 1) * 100);
  return `<button class="li" data-go="#/app/jarraipena/${r.id}"><span class="ico sm ${done ? 't-green' : 't-blue'}">${ic(done ? 'checkCircle' : 'track')}</span>
    <div class="grow"><div class="row" style="justify-content:space-between;gap:8px"><span class="title">${X(r.name)}</span>${badge(X(st[r.cur]), done ? 'b-green' : 'b-blue')}</div>
    <div class="prog" style="margin-top:9px"><i style="width:${pct}%"></i></div></div></button>`;
}
export function apptCard(a, actions = true) {
  const s = D.BOOK_SERVICES.find(x => x.id === a.z) || D.BOOK_SERVICES[0], o = D.OFFICES.find(x => x.id === a.office) || D.OFFICES[0], m = D.MODES.find(x => x.id === a.mode) || D.MODES[0];
  const days = wdBetween(Date.now(), a.at);
  return `<div class="card appt" data-appt="${a.id}"><div class="date"><span>${mShort(a.at)}</span><b>${new Date(a.at).getDate()}</b></div>
    <div class="grow"><div class="title">${X(s)}</div><div class="sub">${hm(a.at)} · ${X(m)} · ${a.mode === 'aurrez' ? X(o) : T('Esteka bidaliko da (simul.)', 'Se enviará enlace (simul.)')}</div>
    <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${badge(days <= 1 ? T('Bihar', 'Mañana') : T(`${days} lanegun barru`, `En ${days} días hábiles`), days <= 1 ? 'b-amber' : 'b-blue')}${a.remind ? badge(ic('bell') + T('Gogorarazlea', 'Recordatorio'), 'b-green') : ''}</div>
    ${actions ? `<div class="row" style="gap:8px;margin-top:12px"><button class="btn btn-tonal btn-sm" data-act="appt-remind" data-id="${a.id}">${ic(a.remind ? 'bellRing' : 'bell')}${a.remind ? T('Abisua aktibo', 'Aviso activo') : T('Gogorarazi', 'Recordar')}</button><button class="btn btn-ghost btn-sm" data-act="appt-cancel" data-id="${a.id}">${T('Ezeztatu', 'Anular')}</button></div>` : ''}</div></div>`;
}
const fd2 = (d, o) => { try { return new Intl.DateTimeFormat(S.lang === 'eu' ? 'eu' : 'es-ES', o).format(new Date(d)).replace('.', ''); } catch (e) { return ''; } };

/* =================== CASO 1 · DESEMPLEO =================== */
const C1_WHY = [
  { id: 'amaitu', icon: 'calPlain', eu: 'Kontratua amaitu zait', es: 'Se me ha terminado el contrato' },
  { id: 'kaleratu', icon: 'logout', eu: 'Kaleratu egin naute', es: 'Me han despedido' },
  { id: 'erregulazioa', icon: 'clock', eu: 'Enpresak lanaldia murriztu edo eten dit', es: 'La empresa ha reducido o suspendido mi jornada' }
];
const C1_YEARS = [
  { id: 'gutxi', eu: 'Urtebete baino gutxiago', es: 'Menos de un año' },
  { id: 'ertain', eu: '1 eta 3 urte artean', es: 'Entre 1 y 3 años' },
  { id: 'asko', eu: '3 urte baino gehiago', es: 'Más de 3 años' }
];
const C1_DOCS = [
  { id: 'nan', eu: 'NANa edo AIZ', es: 'DNI o NIE', d: { eu: 'Indarrean egon behar du', es: 'Debe estar en vigor' } },
  { id: 'enpresa', eu: 'Enpresaren ziurtagiria', es: 'Certificado de empresa', d: { eu: 'Enpresak eman behar dizu', es: 'Te lo tiene que dar la empresa' }, msg: true },
  { id: 'bankua', eu: 'Banku-kontuaren datuak', es: 'Datos de la cuenta bancaria', d: { eu: 'Prestazioa jasotzeko', es: 'Para cobrar la prestación' } },
  { id: 'kontratua', eu: 'Lan-kontratua eta kitapena', es: 'Contrato y finiquito', d: { eu: 'Eskatzen badizute', es: 'Si te los piden' } }
];
function caseUnemployment() {
  const c = V.c1 ||= { step: 0, why: null, years: null, tab: 'tramiteak' };
  const bars = n => `<div class="step-h"><div class="bars">${[0, 1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div><span class="tiny">${Math.min(n + 1, 4)}/4</span></div>`;
  const base = { title: T('Lana galdu dut', 'He perdido mi trabajo'), back: '#/app', noNav: true, depth: 2, ctxTitle: T('1. kasua · Langabezia', 'Caso 1 · Desempleo'),
    ctx: T('Herritarrak bere egoera azaltzen du (daturik gabe). TRAMUk tramiteak, dokumentazioa eta hurrengo urratsak identifikatzea simulatzen du.', 'La persona explica su situación (sin datos personales). TRAMU simula la identificación de trámites, documentación y siguientes pasos.') };
  const opts = (list, key) => list.map(o => `<button class="opt" data-act="c1-pick" data-k="${key}" data-v="${o.id}" aria-pressed="${c[key] === o.id}">${o.icon ? `<span class="ico sm t-blue">${ic(o.icon)}</span>` : ''}<span class="title grow">${X(o)}</span><span class="radio"></span></button>`).join('');
  if (c.step === 0) return { ...base, html: `${bars(0)}
    <div class="bot-row" style="margin-bottom:14px"><span class="bot-av"><img src="assets/tramu_logo_simbolo.png" alt=""></span><div class="msg bot">${T('Sentitzen dut. Lagunduko dizut. <b>Ez dizut daturik eskatuko</b>: aukeratu zure egoerarik antzekoena.', 'Lo siento. Te voy a ayudar. <b>No te pediré datos personales</b>: elige la situación más parecida a la tuya.')}</div></div>
    <h2 class="q">${T('Zer gertatu zaizu?', '¿Qué te ha pasado?')}</h2><div class="stack" style="margin-top:14px">${opts(C1_WHY, 'why')}</div>
    <div class="bottom-cta"><button class="btn btn-primary btn-block" data-act="c1-next" ${c.why ? '' : 'disabled'}>${T('Jarraitu', 'Continuar')}${ic('arrowRight')}</button></div>` };
  if (c.step === 1) return { ...base, html: `${bars(1)}
    <h2 class="q">${T('Zenbat denbora egon zara lanean azken 6 urteetan?', '¿Cuánto tiempo has trabajado en los últimos 6 años?')}</h2>
    <p class="sub">${T('Gutxi gorabehera. Horren arabera aldatzen da prestazio mota.', 'Aproximadamente. De esto depende el tipo de prestación.')}</p>
    <div class="stack" style="margin-top:16px">${opts(C1_YEARS, 'years')}</div>
    <div class="bottom-cta row"><button class="btn btn-ghost" data-act="c1-prev">${ic('left')}</button><button class="btn btn-primary grow" data-act="c1-next" ${c.years ? '' : 'disabled'}>${T('Aztertu nire egoera', 'Analizar mi situación')}${ic('sparkles')}</button></div>` };
  if (c.step === 2) return { ...base, html: `${bars(2)}<div class="analyze"><div class="orb">${ic('sparkles')}</div>
    <h2 class="q" style="margin-top:26px">${T('Zure egoera aztertzen…', 'Analizando tu situación…')}</h2><p class="sub">${T('Simulazioa · ez da daturik bidaltzen', 'Simulación · no se envía ningún dato')}</p>
    <div class="checks">${[T('Egoera ulertzen', 'Entendiendo la situación'), T('Tramiteak identifikatzen', 'Identificando trámites'), T('Dokumentazioa prestatzen', 'Preparando la documentación'), T('Epeak kalkulatzen', 'Calculando plazos')].map((x, i) => `<div class="c" data-i="${i}"><span class="s"></span>${x}</div>`).join('')}</div></div>`,
    after() { const cs = $$('.checks .c'); let i = 0; const tick = () => { if (!$('.checks')) return; if (i > 0) { cs[i - 1].className = 'c done'; cs[i - 1].firstChild.innerHTML = ic('check'); } if (i < cs.length) { cs[i].className = 'c run'; i++; V.c1t = setTimeout(tick, S.reduce ? 60 : 620); } else { V.c1.step = 3; buzz(); render(); } }; clearTimeout(V.c1t); tick(); } };
  // resultado
  const lowYears = c.years === 'gutxi', dl = addWD(Date.now(), 15);
  const tr = [
    { icon: 'userCheck', tint: 't-blue', t: T('Enplegu-eskatzaile gisa izena eman', 'Inscribirte como demandante de empleo'), d: T('Lehen urratsa da, eta beste tramite batzuetarako beharrezkoa. Online egin daiteke (simulazioa).', 'Es el primer paso y es necesario para otros trámites. Se puede hacer online (simulación).'), b: badge(T('Lehentasuna', 'Prioridad'), 'b-red') },
    lowYears ? { icon: 'aid', tint: 't-cyan', t: T('Langabezia-sorospena aztertu', 'Estudiar el subsidio por desempleo'), d: T('Gutxi kotizatu baduzu, sorospen bat egokiagoa izan daiteke.', 'Si has cotizado poco, un subsidio puede encajar mejor.'), b: ex() }
      : { icon: 'euro', tint: 't-cyan', t: T('Langabezia-prestazioa eskatu', 'Solicitar la prestación por desempleo'), d: T('Lana galdu eta 15 lanegun barru eskatu ohi da (adibidea).', 'Suele pedirse en los 15 días hábiles siguientes a perder el empleo (ejemplo).'), b: badge(T('Epea: 15 lanegun', 'Plazo: 15 días hábiles'), 'b-amber') },
    { icon: 'grad', tint: 't-green', t: T('Orientazioa eta prestakuntza', 'Orientación y formación'), d: T('Zure profilerako 3 ikastaro doako eta 4 lan-eskaintza daude (fikziozkoak).', 'Hay 3 cursos gratuitos y 4 ofertas de empleo para tu perfil (ficticios).'), b: '' }
  ];
  const chk = S.checks.c1 ||= {}, nDone = C1_DOCS.filter(d => chk[d.id]).length;
  const tabs = [['tramiteak', T('Tramiteak', 'Trámites')], ['dokumentuak', T('Dokumentuak', 'Documentos')], ['urratsak', T('Urratsak', 'Pasos')]];
  let body = '';
  if (c.tab === 'tramiteak') body = `<div class="stack stagger">${tr.map((x, i) => `<div class="card card-pad"><div class="row" style="align-items:flex-start"><span class="ico ${x.tint}">${ic(x.icon)}</span><div class="grow"><div class="row" style="justify-content:space-between;gap:8px;align-items:flex-start"><span class="title">${i + 1}. ${x.t}</span>${x.b}</div><p class="sub" style="margin-top:4px">${x.d}</p></div></div></div>`).join('')}
    ${c.why === 'erregulazioa' ? demoNote('Lanaldia murriztu edo eten bada, enpresak ere tramite batzuk egiten ditu. Galdetu enpresari zer egin duen.', 'Si se ha reducido o suspendido la jornada, la empresa también hace algunos trámites. Pregunta a la empresa qué ha hecho.') : ''}</div>`;
  if (c.tab === 'dokumentuak') body = `<div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="title">${T(`${nDone}/4 prest`, `${nDone}/4 listos`)}</span><span class="tiny">${T('Sakatu prest dituzunak', 'Marca los que ya tienes')}</span></div>
    <div class="prog" style="margin-bottom:14px"><i style="width:${nDone * 25}%"></i></div>
    <div class="card list">${C1_DOCS.map(d => `<button class="check li" role="checkbox" aria-checked="${!!chk[d.id]}" data-act="c1-doc" data-id="${d.id}"><span class="box">${ic('check')}</span><span class="grow"><span class="title" style="display:block">${X(d)}</span><span class="sub">${X(d.d)}</span></span></button>`).join('')}</div>
    <button class="btn btn-tonal btn-block" style="margin-top:12px" data-act="c1-msg">${ic('msg')}${T('Prestatu mezua enpresarentzat', 'Preparar mensaje para la empresa')}</button>`;
  if (c.tab === 'urratsak') {
    const st = [[Date.now(), T('Enplegu-eskatzaile gisa izena eman', 'Inscribirte como demandante de empleo'), T('Online, 10 minutu inguru', 'Online, unos 10 minutos')],
      [addWD(Date.now(), 1), T('Enpresaren ziurtagiria eskatu', 'Pedir el certificado de empresa'), T('Mezua prestatuta dago', 'El mensaje está preparado')],
      [addWD(Date.now(), 3), T('Hitzordua: enplegurako orientazioa', 'Cita: orientación para el empleo'), T('Aurrez aurre edo bideodeiaz', 'Presencial o por videollamada')],
      [dl, lowYears ? T('Sorospena eskatzeko epea (adibidea)', 'Plazo para pedir el subsidio (ejemplo)') : T('Prestazioa eskatzeko azken eguna (adibidea)', 'Último día para pedir la prestación (ejemplo)'), T('Abisua jarriko dizut 3 egun lehenago', 'Te avisaré 3 días antes')]];
    body = `<div class="card card-pad"><div class="tl">${st.map((s, i) => `<div class="st ${i === 0 ? 'now' : ''}"><span class="n">${i + 1}</span><div class="tiny" style="font-weight:700">${i === 0 ? T('Gaur', 'Hoy') : dLong(s[0])}</div><div class="title">${s[1]}</div><div class="sub">${s[2]}</div></div>`).join('')}</div></div>`;
  }
  return { ...base, html: `<div class="result-head enter-fade"><span class="ico t-green">${ic('checkCircle')}</span><div><div class="title">${T('3 tramite identifikatu ditut', 'He identificado 3 trámites')}</div><div class="sub">${T('Zure egoerarako gida · simulazioa', 'Guía para tu situación · simulación')}</div></div></div>
    <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${c.tab === k}" data-act="c1-tab" data-v="${k}">${l}</button>`).join('')}</div>
    ${body}
    <div class="stack" style="margin-top:18px">
      <button class="btn btn-primary btn-block" data-go="#/app/hitzorduak/berria?z=enplegua">${ic('calendar')}${T('Hartu hitzordua (orientazioa)', 'Pedir cita (orientación)')}</button>
      <div class="row" style="gap:10px"><button class="btn btn-tonal grow" data-act="remind-langabezia">${ic('bellRing')}${T('Jarri abisuak', 'Poner avisos')}</button><button class="btn btn-tonal grow" data-act="track-langabezia">${ic('track')}${T('Jarraitu tramitea', 'Seguir el trámite')}</button></div>
      <button class="btn btn-ghost btn-block" data-act="c1-restart">${ic('refresh')}${T('Hasi berriro', 'Volver a empezar')}</button></div>
    <p class="tiny" style="margin-top:16px">${T('Informazio orokorra eta simulatua. Kasu errealetan, egiaztatu iturri ofizialetan.', 'Información general y simulada. En casos reales, compruébalo en fuentes oficiales.')}</p>` };
}
export const caseActions = {
  'c1-pick': el => { V.c1[el.dataset.k] = el.dataset.v; buzz(); rerender(); },
  'c1-next': () => { V.c1.step++; render(); },
  'c1-prev': () => { V.c1.step--; render(); },
  'c1-tab': el => { V.c1.tab = el.dataset.v; rerender(); },
  'c1-restart': () => { V.c1 = { step: 0, why: null, years: null, tab: 'tramiteak' }; render(); },
  'c1-doc': el => { const c = S.checks.c1 ||= {}; c[el.dataset.id] = !c[el.dataset.id]; save(); buzz(); rerender(); },
  'c1-msg': () => sheet(`<h3>${T('Enpresarentzako mezua', 'Mensaje para la empresa')}</h3><p class="sub" style="margin:6px 0 14px">${T('Kopiatu eta bidali zure kanaletik. TRAMUk ez du ezer bidaltzen.', 'Cópialo y envíalo por tu canal. TRAMU no envía nada.')}</p>
    <div class="card card-pad" id="msgTxt" style="white-space:pre-line;background:var(--surface2)">${T('Kaixo:\n\nLan-harremana amaitu denez, enpresaren ziurtagiria behar dut langabezia-prestazioa eskatzeko. Bidaliko didazue, mesedez?\n\nEskerrik asko.', 'Hola:\n\nComo ha finalizado la relación laboral, necesito el certificado de empresa para solicitar la prestación por desempleo. ¿Me lo podéis enviar, por favor?\n\nGracias.')}</div>
    <button class="btn btn-primary btn-block" style="margin-top:14px" data-act="copy-msg">${ic('fileCheck')}${T('Kopiatu testua', 'Copiar texto')}</button>`),
  'copy-msg': () => { try { navigator.clipboard?.writeText($('#msgTxt').innerText); } catch (e) { } closeSheet(); toast(T('Testua kopiatuta', 'Texto copiado')); },
  'remind-langabezia': () => {
    if (V.remL) return toast(T('Abisuak jarrita daude jada', 'Los avisos ya están puestos'), 'bell');
    V.remL = true; toast(T('Abisuak programatuta: epea amaitu baino 3 egun lehenago', 'Avisos programados: 3 días antes de que acabe el plazo'), 'bellRing');
    setTimeout(() => notify({ icon: 'timer', tint: 't-amber', t: { eu: 'Gogorarazlea programatuta', es: 'Recordatorio programado' }, b: { eu: 'Langabezia-prestazioa eskatzeko epea: abisatuko dizut 3 egun lehenago.', es: 'Plazo para pedir la prestación: te avisaré 3 días antes.' }, go: '#/app/kasua/langabezia' }), 1400);
  },
  'track-langabezia': () => {
    if (!S.reqs.find(r => r.id === 'rL')) { S.reqs.unshift({ id: 'rL', kind: 'langabezia', name: { eu: 'Langabezia-prestazioa', es: 'Prestación por desempleo' }, ref: 'TRM-2026-0733', org: { eu: 'Enplegu-zerbitzua · simulazioa', es: 'Servicio de empleo · simulación' }, cur: 0, dates: [Date.now()], eta: { eu: 'Hurrengo urratsa: izena eman', es: 'Siguiente paso: inscribirte' } }); save(); }
    toast(T('Jarraipenera gehituta', 'Añadido al seguimiento'), 'track'); setTimeout(() => go('#/app/jarraipena/rL'), 500);
  }
};

export { landing, video, home, caseUnemployment, demoNote, secH, badge, ex, fd2 };

/* =================== enrutado de la app =================== */
import * as M from './screens2.js';
export const SCREENS = {
  landing, video,
  resolve(r) {
    const p = r.parts.slice(1), k = p[0] || '';
    if (k === 'hitzorduak' && p[1] !== 'berria' && V.book?.step === 4) V.book = { step: 0 };
    if (k === 'hitzorduak' && p[1] === 'berria' && V.book?.step === 4 && r.q.get('z')) V.book = { step: 0 };
    switch (k) {
      case 'kasua': return caseUnemployment();
      case 'enplegua': return M.enplegua(r);
      case 'laguntzak': return M.laguntzak(r);
      case 'etxebizitza': return M.etxebizitza();
      case 'hitzorduak': return p[1] === 'berria' ? M.booking(r) : M.hitzorduak();
      case 'dokumentuak': return p[1] === 'gutuna' ? M.letter(r) : M.dokumentuak(r);
      case 'abisuak': return M.abisuak();
      case 'jarraipena': return p[1] ? M.jarraipenaDet(r) : M.jarraipena();
      case 'laguntzailea': return M.laguntzailea(r);
      default: return home();
    }
  },
  get actions() { return { ...caseActions, ...M.moreActions }; }
};

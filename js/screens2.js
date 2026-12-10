/* TRAMU · pantallas (2): empleo, ayudas, vivienda, citas, documentos, avisos, seguimiento, asistente, ajustes. */
import { S, T, X, V, $, $$, esc, save, go, rerender, render, toast, notify, sheet, closeSheet, buzz, segThumbs, langSeg,
  dLong, dDay, hm, mShort, wShort, monthYear, rel, addWD, wdBetween, D, ic, reply, privacy, CHIPS, CFG, resetDemo, applyTheme, setLang } from './app.js';
import { demoNote, secH, badge, ex, apptCard, fd2 } from './screens.js';

const L = () => S.lang;

/* =================== EMPLEO =================== */
export function enplegua(r) {
  const tab = r.q.get('tab') === 'ikastaroak' ? 'ikastaroak' : 'eskaintzak';
  const jobs = D.JOBS.map(j => { const x = j[L()], sv = S.saved.jobs.includes(j.id); return `<button class="card card-pad tap" data-act="job" data-id="${j.id}">
    <div class="row" style="align-items:flex-start"><span class="ico ${j.tint}">${ic(j.icon)}</span><div class="grow"><div class="title">${x.t}</div><div class="sub">${x.org}</div>
    <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap">${badge(ic('pin') + x.place, 'b-grey')}${badge(x.pay, 'b-green')}${sv ? badge(ic('bookmark') + T('Gordeta', 'Guardada')) : ''}</div></div>
    <div class="match" title="${T('Egokitasuna (simulatua)', 'Encaje (simulado)')}"><span>${j.match}%</span></div></div></button>`; }).join('');
  const courses = D.COURSES.map(c => { const x = c[L()]; return `<div class="card card-pad"><div class="row"><span class="ico ${c.tint}">${ic(c.icon)}</span><div class="grow"><div class="title">${x.t}</div><div class="sub">${x.d}</div></div>${badge(x.s, 'b-green')}</div></div>`; }).join('');
  return { title: T('Enplegua', 'Empleo'), tab: 'home', back: '#/app', depth: 1,
    ctx: T('Lan-eskaintza eta ikastaro fikziozkoak, profilarekiko egokitasun simulatuarekin. Hemendik abiatzen da 1. kasua ere.', 'Ofertas y cursos ficticios, con un encaje simulado con el perfil. Desde aquí también empieza el caso 1.'),
    html: `<div class="hero-card enter-fade"><span class="bg">${ic('briefcase')}</span><h2>${T('Lana galdu duzu?', '¿Has perdido tu empleo?')}</h2><p>${T('Esaidazu zer gertatu den eta tramiteak, dokumentuak eta urratsak prestatuko dizkizut.', 'Cuéntame qué ha pasado y te preparo los trámites, documentos y pasos.')}</p><button class="btn" data-go="#/app/kasua/langabezia">${T('Hasi gida', 'Empezar la guía')}${ic('arrowRight')}</button></div>
      <div class="tabs" role="tablist" style="margin-top:20px"><button role="tab" aria-selected="${tab === 'eskaintzak'}" data-go="#/app/enplegua">${T('Lan-eskaintzak', 'Ofertas')} · 4</button><button role="tab" aria-selected="${tab === 'ikastaroak'}" data-go="#/app/enplegua?tab=ikastaroak">${T('Ikastaroak', 'Cursos')} · 3</button></div>
      <div class="stack stagger">${tab === 'eskaintzak' ? jobs : courses}</div>
      <p class="tiny" style="margin-top:14px">${T('Eskaintza eta enpresa guztiak fikziozkoak dira.', 'Todas las ofertas y empresas son ficticias.')}</p>` };
}

/* =================== AYUDAS · CASO 2 =================== */
const PRE = { gaztea: ['alokairua'], familia: ['umeak', 'dirusarrera'], adinekoa: ['mendekotasuna'], langabea: ['alokairua', 'dirusarrera'] };
export function laguntzak(r) {
  const a = V.aid ||= { p: null, f: [] };
  if (r.q.get('p') && r.q.get('p') !== a.p) { a.p = r.q.get('p'); a.f = [...(PRE[a.p] || [])]; }
  const base = { title: T('Laguntzak', 'Ayudas'), tab: 'home', back: '#/app', depth: 1, ctxTitle: T('2. kasua · Laguntza publikoak', 'Caso 2 · Ayudas públicas'),
    ctx: T('Fikziozko egoera bat aukeratzen da, eta TRAMUk kontsulta litezkeen laguntzen adibideak erakusten ditu, egokitasun simulatu batekin.', 'Se elige una situación ficticia y TRAMU muestra ejemplos de ayudas que se podrían consultar, con un encaje simulado.') };
  if (!a.p) return { ...base, html: `<div class="enter-fade"><h2 class="q">${T('Zer laguntza kontsulta nitzake?', '¿Qué ayudas podría consultar?')}</h2>
    <p class="sub">${T('Aukeratu fikziozko pertsona bat. Ez dizugu zure daturik eskatuko.', 'Elige una persona ficticia. No te pediremos tus datos.')}</p></div>
    <div class="stack stagger" style="margin-top:18px">${D.PERSONAS.map(p => `<button class="opt" data-act="aid-p" data-v="${p.id}"><span class="ico ${p.tint}">${ic(p.icon)}</span><span class="grow"><span class="title" style="display:block">${p[L()].n}</span><span class="sub">${p[L()].d}</span></span>${ic('right', 'chev')}</button>`).join('')}</div>
    <div style="margin-top:18px">${demoNote('Pertsonak, egoerak eta laguntzak adibideak dira. Ez dute esan nahi laguntza bat jasoko denik.', 'Las personas, situaciones y ayudas son ejemplos. No significan que se vaya a recibir una ayuda.')}</div>` };
  const p = D.PERSONAS.find(x => x.id === a.p);
  const list = D.AIDS.filter(x => x.who[a.p]).map(x => ({ x, s: Math.min(98, x.who[a.p] + 3 * x.f.filter(f => a.f.includes(f)).length - 4 * x.f.filter(f => !a.f.includes(f)).length) })).sort((m, n) => n.s - m.s);
  return { ...base, html: `<div class="card card-pad row enter-fade"><span class="ico ${p.tint}">${ic(p.icon)}</span><div class="grow"><div class="title">${p[L()].n}</div><div class="sub">${p[L()].d}</div></div><button class="btn btn-ghost btn-sm" data-act="aid-p" data-v="">${T('Aldatu', 'Cambiar')}</button></div>
    <div class="h-sec" style="margin-top:20px"><h2>${T('Egoera zehaztu', 'Precisa la situación')}</h2></div>
    <div class="chips">${D.FILTERS.map(f => `<button class="chip" aria-pressed="${a.f.includes(f.id)}" data-act="aid-f" data-v="${f.id}">${a.f.includes(f.id) ? ic('check') : ''}${X(f)}</button>`).join('')}</div>
    <div class="h-sec"><h2>${T(`${list.length} laguntza aurkitu ditugu`, `Hemos encontrado ${list.length} ayudas`)}</h2>${badge(T('Simulazioa', 'Simulación'), 'b-green')}</div>
    <div class="stack stagger">${list.map(({ x, s }) => { const t = x[L()], sv = S.saved.aids.includes(x.id); return `<button class="card card-pad tap" data-act="aid" data-id="${x.id}"><div class="row" style="align-items:flex-start"><span class="ico ${x.tint}">${ic(x.icon)}</span><div class="grow">
      <div class="row" style="justify-content:space-between;gap:8px;align-items:flex-start"><span class="title">${t.t}</span>${ex()}</div><p class="sub" style="margin-top:4px">${t.d}</p>
      <div class="row" style="justify-content:space-between;margin-top:12px"><span class="match">${T('Egokitasuna', 'Encaje')}<span class="m"><i style="width:${s}%"></i></span>${s}%</span>${sv ? badge(ic('bookmark') + T('Gordeta', 'Guardada')) : `<span class="chev">${ic('right')}</span>`}</div></div></div></button>`; }).join('')}</div>
    <p class="tiny" style="margin-top:14px">${T('Egokitasuna simulatua da eta ez da ebazpen bat. Laguntza errealak dagokion administrazioan kontsultatu behar dira.', 'El encaje es simulado y no es una resolución. Las ayudas reales se consultan en la administración correspondiente.')}</p>` };
}
function aidSheet(id) {
  const x = D.AIDS.find(a => a.id === id), t = x[L()], sv = S.saved.aids.includes(id);
  sheet(`<div class="row"><span class="ico lg ${x.tint}">${ic(x.icon)}</span><div class="grow"><h3>${t.t}</h3>${ex()}</div></div>
    <p class="sub" style="margin:14px 0">${t.d}</p>
    <div class="card card-pad stack-s"><div class="title">${T('Ohiko baldintzak', 'Requisitos habituales')}</div>${t.req.map(q => `<div class="row" style="gap:10px;align-items:flex-start"><span style="color:var(--ok);margin-top:3px">${ic('check')}</span><span>${q}</span></div>`).join('')}</div>
    <div class="card card-pad stack-s" style="margin-top:10px"><div class="title">${T('Dokumentazioa', 'Documentación')}</div>${t.docs.map(q => `<div class="row" style="gap:10px"><span style="color:var(--blue)">${ic('file')}</span><span>${q}</span></div>`).join('')}</div>
    <div class="row" style="margin:14px 0;gap:10px"><span class="ico sm t-cyan">${ic('clock')}</span><span class="sub">${t.when}</span></div>
    ${demoNote('<b>Non kontsultatu?</b> Dagokion administrazio publikoaren webgunean edo bulegoan. TRAMU ez dago konektatuta.', '<b>¿Dónde consultarla?</b> En la web u oficina de la administración correspondiente. TRAMU no está conectado.')}
    <div class="stack" style="margin-top:16px"><button class="btn btn-primary btn-block" data-act="aid-save" data-id="${id}">${ic('bookmark')}${sv ? T('Kendu gordetakoetatik', 'Quitar de guardadas') : T('Gorde', 'Guardar')}</button>
    <div class="row" style="gap:10px"><button class="btn btn-tonal grow" data-act="aid-remind" data-id="${id}">${ic('bell')}${T('Abisatu', 'Avisarme')}</button><button class="btn btn-tonal grow" data-go="#/app/laguntzailea?q=${encodeURIComponent(t.t)}">${ic('sparkles')}${T('Galdetu', 'Preguntar')}</button></div></div>`);
}

/* =================== VIVIENDA =================== */
const HQ = [{ eu: 'Alokairuan bizi zara edo bizi nahi duzu?', es: '¿Vives o quieres vivir de alquiler?' }, { eu: 'Zure izenean etxebizitzarik ba al duzu?', es: '¿Tienes alguna vivienda a tu nombre?' }, { eu: 'Zure udalerrian erroldatuta zaude?', es: '¿Estás empadronado/a en tu municipio?' }];
const HOMES = [
  { eu: ['Alokairu babestua · 2 logela', 'Tolosa · 68 m² · fikziozkoa', 'Zozketa: urtarrilaren 20a'], es: ['Alquiler protegido · 2 habitaciones', 'Tolosa · 68 m² · ficticio', 'Sorteo: 20 de enero'], p: '420 €' },
  { eu: ['Alokairu babestua · 1 logela', 'Andoain · 52 m² · fikziozkoa', 'Eskaerak irekita'], es: ['Alquiler protegido · 1 habitación', 'Andoain · 52 m² · ficticio', 'Solicitudes abiertas'], p: '360 €' },
  { eu: ['Gazteentzako etxebizitza · 1 logela', 'Ibarra · 45 m² · fikziozkoa', 'Plaza gutxi'], es: ['Vivienda para jóvenes · 1 habitación', 'Ibarra · 45 m² · ficticio', 'Pocas plazas'], p: '310 €' }
];
export function etxebizitza() {
  const h = V.house ||= { i: 0, a: [] };
  let quiz;
  if (h.i < 3) quiz = `<div class="card card-pad"><div class="row" style="justify-content:space-between"><span class="tiny" style="font-weight:700">${T('Galdetegi azkarra', 'Test rápido')} · ${h.i + 1}/3</span>${badge(T('Daturik gabe', 'Sin datos'), 'b-green')}</div>
    <div class="title" style="font-size:19px;margin:10px 0 14px">${X(HQ[h.i])}</div><div class="row" style="gap:10px"><button class="btn btn-primary grow" data-act="house-a" data-v="1">${T('Bai', 'Sí')}</button><button class="btn btn-ghost grow" data-act="house-a" data-v="0">${T('Ez', 'No')}</button></div></div>`;
  else {
    const [rent, own, reg] = h.a, out = [];
    if (rent && !own) out.push([ic('aid'), T('Alokairurako laguntza', 'Ayuda al alquiler'), '#/app/laguntzak?p=gaztea']);
    if (!own) out.push([ic('home'), T('Etxebizitza babestuaren eskaera-zerrenda', 'Lista de solicitantes de vivienda protegida'), '#/app/etxebizitza']);
    if (rent) out.push([ic('key'), T('Emantzipazio-laguntza (35 urte arte)', 'Ayuda a la emancipación (hasta 35 años)'), '#/app/laguntzak?p=gaztea']);
    quiz = `<div class="card card-pad enter-fade"><div class="row"><span class="ico t-green">${ic('checkCircle')}</span><div class="grow"><div class="title">${T('Hauek azter ditzakezu', 'Podrías consultar estas opciones')}</div><div class="sub">${T('Emaitza simulatua', 'Resultado simulado')}</div></div></div>
      <div class="list" style="margin-top:8px">${out.map(o => `<button class="li" data-go="${o[2]}" style="padding-left:0;padding-right:0"><span class="ico sm t-teal">${o[0]}</span><span class="title grow">${o[1]}</span>${ic('right', 'chev')}</button>`).join('') || `<p class="sub">${T('Zure erantzunekin ez dago aukera argirik; galdetu laguntzaileari.', 'Con tus respuestas no hay opciones claras; pregunta al asistente.')}</p>`}</div>
      ${!reg ? demoNote('Lehen urratsa: zure udalerrian erroldatzea. Tramite gehienetarako eskatzen da.', 'Primer paso: empadronarte en tu municipio. Se pide en la mayoría de trámites.') : ''}
      <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-act="house-reset">${ic('refresh')}${T('Errepikatu', 'Repetir')}</button></div>`;
  }
  return { title: T('Etxebizitza', 'Vivienda'), tab: 'home', back: '#/app', depth: 1,
    ctx: T('Galdetegi labur bat (bai/ez, datu pertsonalik gabe), eskaera-zerrendaren egoera simulatua eta etxebizitza-eskaintza fikziozkoak.', 'Un test corto (sí/no, sin datos personales), el estado simulado de una lista de solicitantes y ofertas ficticias de vivienda.'),
    html: `<div class="hero-card enter-fade" style="background:linear-gradient(135deg,#11806A,#1599DA)"><span class="bg">${ic('home')}</span><h2>${T('Zure etxebizitza, errazago', 'Tu vivienda, más fácil')}</h2><p>${T('Alokairua, etxebizitza babestua eta laguntzak, leku bakarrean.', 'Alquiler, vivienda protegida y ayudas, en un solo lugar.')}</p></div>
    ${secH(T('Zer aukera ditut?', '¿Qué opciones tengo?'))}${quiz}
    ${secH(T('Zure eskaera', 'Tu solicitud'))}
    <div class="card card-pad"><div class="row"><span class="ico t-teal">${ic('fileCheck')}</span><div class="grow"><div class="title">${T('Etxebizitza babestuaren eskaera-zerrenda', 'Lista de solicitantes de vivienda protegida')}</div><div class="sub">${T('Izena emanda · fikziozkoa', 'Inscrita · ficticio')}</div></div>${badge(T('Aktibo', 'Activa'), 'b-green')}</div>
      <div class="notice amber" style="margin-top:12px">${ic('timer')}<div>${T('Berritu 2027ko martxoaren 31 baino lehen (adibidea).', 'Renuévala antes del 31 de marzo de 2027 (ejemplo).')}</div></div></div>
    ${secH(T('Eskaintzak', 'Ofertas'), badge(T('Fikziozkoak', 'Ficticias'), 'b-grey'))}
    <div class="stack">${HOMES.map(o => { const x = o[L()]; return `<div class="card card-pad row"><span class="ico t-cyan">${ic('home')}</span><div class="grow"><div class="title">${x[0]}</div><div class="sub">${x[1]}</div><div class="tiny" style="margin-top:4px">${x[2]}</div></div><div style="text-align:right"><b style="font-size:18px">${o.p}</b><div class="tiny">${T('/hil', '/mes')}</div></div></div>`; }).join('')}</div>` };
}

/* =================== CITAS =================== */
export function hitzorduak() {
  const list = [...S.appts].sort((a, b) => a.at - b.at);
  return { title: T('Hitzorduak', 'Citas'), tab: 'appt', depth: 0,
    ctx: T('Hitzorduen erreserba simulatua: zerbitzua, bulegoa edo bideodeia, eguna eta ordua. Gogorarazleak eta ezeztapena barne.', 'Reserva de citas simulada: servicio, oficina o videollamada, día y hora. Incluye recordatorios y anulación.'),
    html: `<button class="btn btn-grad btn-block enter-fade" data-go="#/app/hitzorduak/berria">${ic('plus')}${T('Hitzordu berria', 'Nueva cita')}</button>
    ${secH(T('Datozen hitzorduak', 'Próximas citas'))}
    <div class="stack stagger">${list.map(a => apptCard(a)).join('') || `<div class="card empty"><span class="ico lg t-green">${ic('calendar')}</span><div class="title">${T('Ez duzu hitzordurik', 'No tienes citas')}</div><p class="sub">${T('Hartu bat minutu batean.', 'Pide una en un minuto.')}</p></div>`}</div>
    <div style="margin-top:18px">${demoNote('Hitzorduak simulatuak dira: ez da benetako erreserbarik egiten.', 'Las citas son simuladas: no se hace ninguna reserva real.')}</div>` };
}
const SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '16:00', '16:30'];
const busy = (d, s) => ((d.getDate() * 7 + SLOTS.indexOf(s) * 3) % 5) === 0;
export function booking(r) {
  const b = V.book ||= { step: 0 };
  if (r.q.get('z') && b.z !== r.q.get('z') && b.step === 0) { b.z = r.q.get('z'); b.step = 1; }
  const base = { title: T('Hitzordu berria', 'Nueva cita'), tab: 'appt', back: '#/app/hitzorduak', noNav: true, depth: 1,
    ctx: T('Erreserba-fluxu osoa, lau urratsetan. Ez da benetako hitzordurik hartzen.', 'Flujo completo de reserva en cuatro pasos. No se reserva ninguna cita real.') };
  const bars = n => `<div class="step-h"><div class="bars">${[0, 1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div><span class="tiny">${n + 1}/4</span></div>`;
  if (b.step === 0) return { ...base, html: `${bars(0)}<h2 class="q">${T('Zein zerbitzu?', '¿Qué servicio?')}</h2><div class="stack stagger" style="margin-top:14px">${D.BOOK_SERVICES.map(s => `<button class="opt" data-act="bk" data-k="z" data-v="${s.id}" aria-pressed="${b.z === s.id}"><span class="ico sm ${s.tint}">${ic(s.icon)}</span><span class="title grow">${X(s)}</span><span class="radio"></span></button>`).join('')}</div>
    <div class="bottom-cta"><button class="btn btn-primary btn-block" data-act="bk-next" ${b.z ? '' : 'disabled'}>${T('Jarraitu', 'Continuar')}${ic('arrowRight')}</button></div>` };
  if (b.step === 1) return { ...base, html: `${bars(1)}<h2 class="q">${T('Nola eta non?', '¿Cómo y dónde?')}</h2>
    <div class="chips" style="margin:14px 0 18px">${D.MODES.map(m => `<button class="chip" data-act="bk" data-k="mode" data-v="${m.id}" aria-pressed="${b.mode === m.id}">${ic(m.icon)}${X(m)}</button>`).join('')}</div>
    ${b.mode === 'aurrez' ? `<div class="stack">${D.OFFICES.map(o => `<button class="opt" data-act="bk" data-k="office" data-v="${o.id}" aria-pressed="${b.office === o.id}"><span class="ico sm t-blue">${ic('pin')}</span><span class="grow"><span class="title" style="display:block">${X(o)}</span><span class="sub">${X(o.d)}</span></span><span class="radio"></span></button>`).join('')}</div>` : b.mode ? demoNote('Hitzorduaren aurretik esteka edo deia jasoko zenuke (simulazioa).', 'Antes de la cita recibirías el enlace o la llamada (simulación).') : ''}
    <div class="bottom-cta row"><button class="btn btn-ghost" data-act="bk-prev" aria-label="${T('Atzera', 'Atrás')}">${ic('left')}</button><button class="btn btn-primary grow" data-act="bk-next" ${b.mode && (b.mode !== 'aurrez' || b.office) ? '' : 'disabled'}>${T('Jarraitu', 'Continuar')}${ic('arrowRight')}</button></div>` };
  if (b.step === 2) {
    const days = []; let d = new Date(); d.setHours(12, 0, 0, 0);
    while (days.length < 12) { d = new Date(d.getTime() + 864e5); if (d.getDay() % 6) days.push(new Date(d)); }
    const sel = b.day ? new Date(b.day) : null;
    return { ...base, html: `${bars(2)}<h2 class="q">${T('Noiz?', '¿Cuándo?')}</h2><p class="sub">${monthYear(days[0])}</p>
      <div class="days" style="margin-top:12px">${days.map((x, i) => { const full = i % 5 === 3; return `<button class="day" data-act="bk" data-k="day" data-v="${x.getTime()}" aria-pressed="${sel && sel.toDateString() === x.toDateString()}" ${full ? 'disabled' : ''} aria-label="${dLong(x)}${full ? ' · ' + T('beteta', 'completo') : ''}"><span class="w">${wShort(x)}</span><span class="d">${x.getDate()}</span><span class="m">${full ? T('beteta', 'lleno') : mShort(x)}</span></button>`; }).join('')}</div>
      ${sel ? `<div class="h-sec"><h2>${T('Ordu libreak', 'Horas libres')}</h2><span class="tiny">${SLOTS.filter(s => !busy(sel, s)).length} ${T('libre', 'libres')}</span></div><div class="slots">${SLOTS.map(s => `<button class="slot" data-act="bk" data-k="slot" data-v="${s}" aria-pressed="${b.slot === s}" ${busy(sel, s) ? 'disabled' : ''}>${s}</button>`).join('')}</div>` : `<p class="sub" style="margin-top:16px">${T('Aukeratu egun bat ordu libreak ikusteko.', 'Elige un día para ver las horas libres.')}</p>`}
      <div class="bottom-cta row"><button class="btn btn-ghost" data-act="bk-prev" aria-label="${T('Atzera', 'Atrás')}">${ic('left')}</button><button class="btn btn-primary grow" data-act="bk-next" ${b.day && b.slot ? '' : 'disabled'}>${T('Jarraitu', 'Continuar')}${ic('arrowRight')}</button></div>` };
  }
  const s = D.BOOK_SERVICES.find(x => x.id === b.z), m = D.MODES.find(x => x.id === b.mode), o = D.OFFICES.find(x => x.id === b.office);
  const at = new Date(+b.day); const [H, M] = b.slot.split(':'); at.setHours(+H, +M, 0, 0);
  if (b.step === 3) return { ...base, html: `${bars(3)}<h2 class="q">${T('Berretsi hitzordua', 'Confirma la cita')}</h2>
    <div class="card list" style="margin-top:14px">
      <div class="li"><span class="ico sm ${s.tint}">${ic(s.icon)}</span><div class="grow"><div class="tiny">${T('Zerbitzua', 'Servicio')}</div><div class="title">${X(s)}</div></div></div>
      <div class="li"><span class="ico sm t-blue">${ic('calPlain')}</span><div class="grow"><div class="tiny">${T('Eguna eta ordua', 'Día y hora')}</div><div class="title">${dLong(at)} · ${b.slot}</div></div></div>
      <div class="li"><span class="ico sm t-teal">${ic(m.icon)}</span><div class="grow"><div class="tiny">${T('Modua', 'Modalidad')}</div><div class="title">${X(m)}${o && b.mode === 'aurrez' ? ' · ' + X(o) : ''}</div></div></div>
      <button class="li" role="switch" aria-checked="${b.remind !== false}" data-act="bk-remind"><span class="ico sm t-green">${ic('bell')}</span><div class="grow"><div class="title">${T('Gogorarazi egun bat lehenago', 'Recordármelo un día antes')}</div></div><span class="switch"></span></button></div>
    ${demoNote('Ez da daturik eskatzen eta ez da benetako erreserbarik egiten.', 'No se piden datos y no se hace ninguna reserva real.')}
    <div class="bottom-cta row"><button class="btn btn-ghost" data-act="bk-prev" aria-label="${T('Atzera', 'Atrás')}">${ic('left')}</button><button class="btn btn-green grow" data-act="bk-confirm">${ic('check')}${T('Baieztatu hitzordua', 'Confirmar cita')}</button></div>` };
  return { ...base, back: '#/app/hitzorduak', html: `<div class="success" style="position:relative"><div class="confetti">${Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#0A6CF0', '#3EB86F', '#1599DA', '#49C0CA'][i % 4]};animation-delay:${(i % 7) * .08}s"></i>`).join('')}</div>
    <div class="ring">${ic('check')}</div><h2>${T('Hitzordua baieztatuta!', '¡Cita confirmada!')}</h2><p class="sub" style="margin-top:6px">${X(s)} · ${dLong(at)} · ${b.slot}</p>
    <p class="tiny" style="margin-top:4px">${T('Simulazioa · ez da benetako erreserbarik egin', 'Simulación · no se ha hecho ninguna reserva real')}</p></div>
    <div class="stack" style="margin-top:22px"><button class="btn btn-primary btn-block" data-act="bk-done">${T('Ikusi nire hitzorduak', 'Ver mis citas')}</button><button class="btn btn-ghost btn-block" data-act="bk-again">${T('Beste bat hartu', 'Pedir otra')}</button></div>` };
}

/* =================== DOCUMENTOS · CASO 3 =================== */
const letterDates = l => {
  const recv = addWD(Date.now(), -0); recv.setDate(recv.getDate() - 1);
  let due;
  if (l.deadline.workdays) due = addWD(recv, l.deadline.workdays);
  else { due = new Date(recv); due.setMonth(due.getMonth() + l.deadline.months); }
  if (l.deadline.appointment) due = addWD(Date.now(), l.deadline.workdays);
  return { recv, due, left: wdBetween(Date.now(), due) };
};
const fill = (s, l) => s.replaceAll('{DATE}', dLong(letterDates(l).due));
export function dokumentuak(r) {
  const tab = r.q.get('tab') === 'karpeta' ? 'karpeta' : 'gutunak';
  const letters = D.LETTERS.map(l => `<button class="card card-pad tap" data-go="#/app/dokumentuak/gutuna/${l.id}"><div class="row"><span class="ico ${l.tint}">${ic(l.icon)}</span><div class="grow"><div class="title">${l[L()].name}</div><div class="sub">${l[L()].unit} · ${T('atzo jasoa', 'recibida ayer')}</div></div>${S.explained[l.id] ? badge(ic('check') + T('Azalduta', 'Explicada'), 'b-green') : badge(T('Berria', 'Nueva'), 'b-blue')}</div></button>`).join('');
  const W = [
    ['fingerprint', 't-amber', T('NANa', 'DNI'), T('12 egun barru iraungiko da', 'Caduca en 12 días'), badge(T('Berritu', 'Renovar'), 'b-amber'), '#/app/hitzorduak/berria?z=nan'],
    ['fileCheck', 't-green', T('Errolda-ziurtagiria', 'Certificado de empadronamiento'), T('Eskuragarri · simulazioa', 'Disponible · simulación'), badge(T('Prest', 'Listo'), 'b-green'), '#/app/jarraipena/r3'],
    ['briefcase', 't-red', T('Enpresaren ziurtagiria', 'Certificado de empresa'), T('Langabezia-prestaziorako', 'Para la prestación por desempleo'), badge(T('Falta da', 'Falta'), 'b-red'), '#/app/kasua/langabezia'],
    ['home', 't-teal', T('Alokairu-kontratua', 'Contrato de alquiler'), T('Alokairurako laguntzan erabilia', 'Usado en la ayuda al alquiler'), badge(T('Gordeta', 'Guardado'), 'b-grey'), '#/app/jarraipena/r1']];
  return { title: T('Dokumentuak', 'Documentos'), tab: 'home', back: '#/app', depth: 1, ctxTitle: T('3. kasua · Dokumentuen interpretazioa', 'Caso 3 · Interpretación de documentos'),
    ctx: T('Administrazio-gutun fikziozkoak. Botoi bat sakatuta, TRAMUk hizkera konplexua azalpen erraz bihurtzen du: zer esan nahi duen, zer egin eta epeak.', 'Cartas administrativas ficticias. Con un botón, TRAMU convierte el lenguaje complejo en una explicación sencilla: qué significa, qué hacer y los plazos.'),
    html: `<div class="tabs" role="tablist"><button role="tab" aria-selected="${tab === 'gutunak'}" data-go="#/app/dokumentuak">${T('Gutunak', 'Cartas')}</button><button role="tab" aria-selected="${tab === 'karpeta'}" data-go="#/app/dokumentuak?tab=karpeta">${T('Nire karpeta', 'Mi carpeta')}</button></div>
    ${tab === 'gutunak' ? `<div class="hero-card enter-fade" style="background:linear-gradient(135deg,#1B2940,#17456B 60%,#168F9C)"><span class="bg">${ic('scan')}</span><h2>${T('Gutun bat ez duzu ulertzen?', '¿No entiendes una carta?')}</h2><p>${T('Hitz errazetan azalduko dizut: zer dioen, zer egin eta noiz arte.', 'Te la explico con palabras sencillas: qué dice, qué hacer y hasta cuándo.')}</p><button class="btn" data-act="scan-pick">${ic('scan')}${T('Eskaneatu gutun bat', 'Escanear una carta')}</button></div>
      ${secH(T('Jasotako gutunak', 'Cartas recibidas'), badge(T('Fikziozkoak', 'Ficticias'), 'b-grey'))}<div class="stack stagger">${letters}</div>`
    : `<div class="stack stagger">${W.map(w => `<button class="card card-pad tap" data-go="${w[5]}"><div class="row"><span class="ico ${w[1]}">${ic(w[0])}</span><div class="grow"><div class="title">${w[2]}</div><div class="sub">${w[3]}</div></div>${w[4]}</div></button>`).join('')}</div>`}
    <div style="margin-top:18px">${demoNote('Demoan ez da benetako dokumenturik igotzen edo gordetzen. Ez igo zure dokumentuak.', 'En la demo no se sube ni se guarda ningún documento real. No subas tus documentos.')}</div>` };
}
export function letter(r) {
  const l = D.LETTERS.find(x => x.id === r.parts[3]) || D.LETTERS[0], t = l[L()], dt = letterDates(l);
  const ph = (V.letter ||= {})[l.id] || 'orig';
  const paper = `<article class="letter ${ph !== 'orig' ? 'marked' : ''}" aria-label="${T('Gutun fikziozkoa', 'Carta ficticia')}">${ph === 'scan' ? '<div class="scanline"></div>' : ''}
    <div class="stamp">${t.stamp}</div><div class="lh"><span class="seal">${ic('building')}</span><div><b>${t.org}</b><br>${t.unit}<br>${t.ref}</div></div>
    <h5>${t.title}</h5>${t.p.map(p => `<p>${fill(p, l)}</p>`).join('')}</article>`;
  const base = { title: t.name.split(':')[0], tab: 'home', back: '#/app/dokumentuak', depth: 2, ctxTitle: T('3. kasua · Dokumentuen interpretazioa', 'Caso 3 · Interpretación de documentos'),
    ctx: T('«Hitz errazetan azaldu» sakatu: azterketa simulatua egin eta gutuna esanahi, egiteko eta epe argi bihurtzen da.', 'Pulsa «Explicar con palabras sencillas»: se simula el análisis y la carta se convierte en significado, tareas y plazos claros.') };
  if (ph !== 'done') return { ...base, noNav: true, html: `<div class="row" style="justify-content:space-between;margin:2px 0 12px"><span class="badge b-grey">${ic('info')}${T('Gutun fikziozkoa', 'Carta ficticia')}</span><span class="tiny">${T('Jasoa', 'Recibida')}: ${dDay(dt.recv)}</span></div>
    ${paper}
    ${ph === 'scan' ? `<div class="row" style="justify-content:center;margin-top:16px;gap:10px" aria-live="polite"><span class="ico sm t-grad">${ic('sparkles')}</span><b id="scanTxt">${T('Gutuna irakurtzen…', 'Leyendo la carta…')}</b></div>` : ''}
    <div class="bottom-cta"><button class="btn btn-grad btn-block" data-act="explain" data-id="${l.id}" ${ph === 'scan' ? 'disabled' : ''}>${ic('sparkles')}${T('Hitz errazetan azaldu', 'Explicar con palabras sencillas')}</button></div>`,
    after() {
      if (ph !== 'scan') return;
      const msgs = [T('Gako-esaldiak bilatzen…', 'Buscando las frases clave…'), T('Epeak kalkulatzen…', 'Calculando los plazos…'), T('Hitz errazetan idazten…', 'Escribiendo en palabras sencillas…')];
      let i = 0; clearInterval(V.scanT);
      V.scanT = setInterval(() => { if (!$('#scanTxt')) return clearInterval(V.scanT); if (i < msgs.length) $('#scanTxt').textContent = msgs[i++]; else { clearInterval(V.scanT); V.letter[l.id] = 'done'; S.explained[l.id] = true; save(); buzz(); render(); } }, S.reduce ? 80 : 850);
    } };
  const chk = S.checks['l_' + l.id] ||= {};
  const due = dt.due, appt = l.deadline.appointment;
  return { ...base, html: `<div class="explain stagger">
    <div class="row" style="gap:10px;margin-bottom:12px"><span class="ico sm t-grad">${ic('sparkles')}</span><div class="grow"><div class="title">${T('Hitz errazetan', 'En palabras sencillas')}</div><div class="tiny">${t.name}</div></div><button class="btn btn-ghost btn-sm" data-act="letter-orig" data-id="${l.id}">${ic('eye')}${T('Jatorrizkoa', 'Original')}</button></div>
    <div class="blk"><div class="k">${ic('msg')}${T('Zer esan nahi du?', '¿Qué significa?')}</div><div class="big">${fill(t.means, l)}</div></div>
    <div class="blk" style="margin-top:12px;padding:0"><div class="k" style="padding:18px 18px 0">${ic('check')}${T('Zer egin behar duzu?', '¿Qué tienes que hacer?')}</div>
      <div class="list">${t.todo.map((x, i) => `<button class="check li" role="checkbox" aria-checked="${!!chk[i]}" data-act="l-chk" data-id="${l.id}" data-i="${i}"><span class="box">${ic('check')}</span><span class="title grow" style="font-weight:600">${fill(x, l)}</span></button>`).join('')}</div></div>
    <div class="blk" style="margin-top:12px"><div class="k">${ic('timer')}${appt ? T('Noiz?', '¿Cuándo?') : T('Noiz arte?', '¿Hasta cuándo?')}</div>
      <div class="deadline"><div class="cal-tile"><div class="m">${mShort(due)}</div><div class="d">${due.getDate()}</div></div><div><div class="big">${dLong(due)}</div>
      <div class="sub">${appt ? T(`${dt.left} lanegun barru · 10:00etan`, `En ${dt.left} días hábiles · a las 10:00`) : T(`${dt.left} lanegun geratzen zaizkizu`, `Te quedan ${dt.left} días hábiles`)}</div>
      <div class="tiny">${T('Gutuna jasoa', 'Carta recibida')}: ${dDay(dt.recv)}${l.deadline.workdays && !appt ? T(' · lanegunak bakarrik zenbatzen dira', ' · solo cuentan los días hábiles') : ''}</div></div></div></div>
    <div class="notice amber" style="margin-top:12px">${ic('alert')}<div><b>${T('Kontuz', 'Atención')}:</b> ${t.risk}</div></div>
    <div class="blk" style="margin-top:12px"><div class="k">${ic('text')}${T('Hitz zailak', 'Palabras difíciles')}</div><dl class="gloss" style="margin:0">${t.gloss.map(g => `<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('')}</dl></div>
    <div class="stack" style="margin-top:16px"><button class="btn btn-primary btn-block" data-act="letter-remind" data-id="${l.id}">${ic('bellRing')}${T('Jarri abisua epea amaitu aurretik', 'Avisarme antes de que acabe el plazo')}</button>
      <button class="btn btn-tonal btn-block" data-go="#/app/laguntzailea?q=${encodeURIComponent(T('Gutun bat ez dut ulertzen', 'No entiendo una carta'))}">${ic('sparkles')}${T('Galdetu laguntzaileari', 'Preguntar al asistente')}</button></div>
    <p class="tiny" style="margin-top:14px">${T('Adibide sinplifikatua. Balio duena jatorrizko gutuna da.', 'Ejemplo simplificado. Lo que tiene validez es la carta original.')}</p></div>` };
}

/* =================== AVISOS =================== */
export function abisuak() {
  const nw = S.notes.filter(n => !n.read), old = S.notes.filter(n => n.read);
  const row = n => `<button class="nt ${n.read ? '' : 'unread'}" data-act="note" data-id="${n.id}"><span class="ico sm ${n.tint}">${ic(n.icon)}</span><div class="grow"><div class="title" style="font-size:15.5px">${X(n.t)}</div><div class="sub">${X(n.b)}</div><div class="tiny" style="margin-top:4px">${rel(n.at)}</div></div></button>`;
  const R = [['epeak', 'timer', T('Epeak amaitzear', 'Plazos a punto de vencer')], ['hitzorduak', 'calendar', T('Hitzorduak', 'Citas')], ['egoera', 'track', T('Tramiteen egoera-aldaketak', 'Cambios de estado de trámites')], ['laguntzak', 'aid', T('Laguntza eta ikastaro berriak', 'Nuevas ayudas y cursos')]];
  return { title: T('Abisuak', 'Avisos'), tab: 'alerts', depth: 0,
    ctx: T('Abisu-zentroa: epeak, hitzorduak eta egoera-aldaketak. «Simulatu abisu bat» botoiak mugikorreko jakinarazpen bat erakusten du.', 'Centro de avisos: plazos, citas y cambios de estado. «Simular un aviso» muestra una notificación como la de un móvil.'),
    html: `<div class="row" style="justify-content:space-between;margin:4px 2px 12px"><span class="sub">${T(`${nw.length} irakurri gabe`, `${nw.length} sin leer`)}</span>${nw.length ? `<button class="btn btn-ghost btn-sm" data-act="notes-read">${ic('check')}${T('Denak irakurrita', 'Marcar todo leído')}</button>` : ''}</div>
    ${nw.length ? `<div class="card" style="overflow:hidden">${nw.map(row).join('')}</div>` : `<div class="card empty"><span class="ico lg t-green">${ic('checkCircle')}</span><div class="title">${T('Dena egunean!', '¡Todo al día!')}</div></div>`}
    ${old.length ? secH(T('Lehenagokoak', 'Anteriores')) + `<div class="card" style="overflow:hidden">${old.map(row).join('')}</div>` : ''}
    <button class="btn btn-tonal btn-block" style="margin-top:16px" data-act="note-sim">${ic('bellRing')}${T('Simulatu abisu bat', 'Simular un aviso')}</button>
    ${secH(T('Gogorarazleak', 'Recordatorios'))}
    <div class="card list">${R.map(([k, i, l]) => `<button class="li" role="switch" aria-checked="${!!S.remind[k]}" data-act="rem" data-k="${k}"><span class="ico sm t-blue">${ic(i)}</span><span class="title grow">${l}</span><span class="switch"></span></button>`).join('')}</div>` };
}
const SIMS = [
  { icon: 'track', tint: 't-blue', t: { eu: 'Alokairurako laguntza: dokumentazioa berrikusten', es: 'Ayuda al alquiler: revisando documentación' }, b: { eu: 'Ez duzu ezer egin behar. Aldaketarik badago, abisatuko dizut.', es: 'No tienes que hacer nada. Si hay cambios, te aviso.' }, go: '#/app/jarraipena/r1' },
  { icon: 'calendar', tint: 't-green', t: { eu: 'Gogorarazlea: hitzordua laster', es: 'Recordatorio: cita próximamente' }, b: { eu: 'Eraman NAN zaharra eta argazki berri bat.', es: 'Lleva el DNI antiguo y una foto reciente.' }, go: '#/app/hitzorduak' },
  { icon: 'timer', tint: 't-amber', t: { eu: 'Epea: zabor-bilketaren tasa', es: 'Plazo: tasa de basuras' }, b: { eu: 'Hilabete duzu errekargurik gabe ordaintzeko.', es: 'Tienes un mes para pagar sin recargo.' }, go: '#/app/dokumentuak/gutuna/tasa' }
];

/* =================== SEGUIMIENTO =================== */
export function jarraipena() {
  const st = r => D.STEPS[r.kind], act = S.reqs.filter(r => r.cur < st(r).length - 1), done = S.reqs.length - act.length;
  const card = r => { const s = st(r), fin = r.cur >= s.length - 1; return `<button class="card card-pad tap" data-go="#/app/jarraipena/${r.id}"><div class="row" style="align-items:flex-start"><span class="ico ${fin ? 't-green' : 't-blue'}">${ic(fin ? 'checkCircle' : 'track')}</span><div class="grow">
    <div class="row" style="justify-content:space-between;gap:8px;align-items:flex-start"><span class="title">${X(r.name)}</span>${badge(X(s[r.cur]), fin ? 'b-green' : 'b-blue')}</div><div class="tiny" style="margin-top:2px">${r.ref} · ${X(r.org)}</div>
    <div class="prog" style="margin-top:12px"><i style="width:${Math.round(r.cur / (s.length - 1) * 100)}%"></i></div><div class="tiny" style="margin-top:8px">${T('Azken aldaketa', 'Último cambio')}: ${rel(r.dates[r.dates.length - 1])}</div></div></div></button>`; };
  return { title: T('Tramiteen jarraipena', 'Seguimiento de trámites'), tab: 'track', depth: 0,
    ctx: T('Martxan dauden tramiteen egoera, urratsez urrats. Xehetasunean «Simulatu hurrengo urratsa» sakatuta egoera aldatzen da eta abisu bat iristen da.', 'Estado de los trámites en curso, paso a paso. En el detalle, «Simular el siguiente paso» cambia el estado y llega un aviso.'),
    html: `<div class="kpi enter-fade"><div class="card"><b>${act.length}</b><span class="tiny">${T('Martxan', 'En curso')}</span></div><div class="card"><b>${done}</b><span class="tiny">${T('Amaituta', 'Finalizados')}</span></div><div class="card"><b>${S.appts.length}</b><span class="tiny">${T('Hitzordu', 'Citas')}</span></div></div>
    ${secH(T('Martxan', 'En curso'))}<div class="stack stagger">${act.map(card).join('')}</div>
    ${done ? secH(T('Amaituta', 'Finalizados')) + `<div class="stack">${S.reqs.filter(r => !act.includes(r)).map(card).join('')}</div>` : ''}` };
}
export function jarraipenaDet(r) {
  const q = S.reqs.find(x => x.id === r.parts[2]); if (!q) return jarraipena();
  const s = D.STEPS[q.kind], fin = q.cur >= s.length - 1, pct = q.cur / (s.length - 1);
  return { title: X(q.name), tab: 'track', back: '#/app/jarraipena', depth: 1,
    ctx: T('Tramite baten denbora-lerroa. Egoerak eta datak simulatuak dira.', 'Línea de tiempo de un trámite. Estados y fechas simulados.'),
    html: `<div class="card card-pad enter-fade"><div class="row"><span class="ico lg ${fin ? 't-green' : 't-blue'}">${ic(fin ? 'checkCircle' : 'track')}</span><div class="grow"><div class="title" style="font-size:19px">${X(q.name)}</div><div class="tiny">${q.ref}</div><div class="sub">${X(q.org)}</div></div></div>
      <div class="notice ${fin ? 'green' : ''}" style="margin-top:14px">${ic(fin ? 'checkCircle' : 'clock')}<div>${fin ? T('Tramitea amaituta dago.', 'El trámite ha finalizado.') : X(q.eta)}</div></div></div>
    ${secH(T('Urratsak', 'Pasos'))}
    <div class="card card-pad"><div class="tl" id="tl"><span class="fill" style="height:0"></span>${s.map((x, i) => `<div class="st ${i < q.cur || (fin && i === q.cur) ? 'done' : i === q.cur ? 'now' : ''}"><span class="n">${i < q.cur || (fin && i === q.cur) ? ic('check') : i + 1}</span><div class="title" style="${i > q.cur ? 'color:var(--faint)' : ''}">${X(x)}</div><div class="tiny">${q.dates[i] ? dDay(q.dates[i]) : i === q.cur + 1 ? T('Hurrengoa', 'Siguiente') : T('Zain', 'Pendiente')}</div></div>`).join('')}</div></div>
    ${fin ? '' : `<button class="btn btn-tonal btn-block" style="margin-top:16px" data-act="req-next" data-id="${q.id}">${ic('zap')}${T('Simulatu hurrengo urratsa', 'Simular el siguiente paso')}</button>`}
    <p class="tiny" style="margin-top:12px">${T('Demo: egoerak ez datoz administrazio batetik.', 'Demo: los estados no vienen de ninguna administración.')}</p>`,
    after() { const tl = $('#tl'), f = $('.fill', tl), sts = $$('.st', tl); if (!tl || !f) return; const tgt = sts[Math.min(q.cur, sts.length - 1)]; requestAnimationFrame(() => { f.style.height = (tgt.offsetTop + 14 - 8) + 'px'; }); } };
}

/* =================== ASISTENTE =================== */
const bubble = m => m.who === 'me' ? `<div class="msg me">${m.html}</div>` : m.who === 'sys' ? `<div class="msg sys">${m.html}</div>`
  : `<div class="bot-row"><span class="bot-av"><img src="assets/tramu_logo_simbolo.png" alt=""></span><div class="msg bot">${m.html}</div></div>${m.actions?.length ? `<div class="acts">${m.actions.map(a => `<button class="act" ${a.go ? `data-go="${a.go}"` : `data-act="${a.act}"`}><span class="ico sm t-blue">${ic(a.icon)}</span><span class="grow">${a.label}</span>${ic('right', 'chev')}</button>`).join('')}</div>` : ''}`;
function chatInit() {
  if (V.chat && V.chatLang === S.lang) return;
  V.chatLang = S.lang; V.ctx = {};
  V.chat = [{ who: 'bot', html: T('Kaixo, Ane! TRAMUren laguntzailea naiz. 👋\nEsadazu <b>zure hitzekin</b> zer behar duzun: lana, laguntzak, etxebizitza, hitzorduak edo gutun bat ulertzea.', '¡Hola, Ane! Soy el asistente de TRAMU. 👋\nDime <b>con tus palabras</b> qué necesitas: empleo, ayudas, vivienda, citas o entender una carta.') },
    { who: 'sys', html: T('Erantzun simulatuak · Ez idatzi datu pertsonalik (NANa, telefonoa, pasahitzak…)', 'Respuestas simuladas · No escribas datos personales (DNI, teléfono, contraseñas…)') }];
  V.chips = CHIPS[S.lang];
}
export function laguntzailea(r) {
  chatInit();
  const q = r.q.get('q');
  return { title: T('Laguntzailea', 'Asistente'), tab: 'ai', depth: 0,
    ctxTitle: T('Adimen artifiziala (simulatua)', 'Inteligencia artificial (simulada)'),
    ctx: T('Txat simulatua: hitz gakoen bidez ulertzen du (euskaraz edo gaztelaniaz), testuingurua gogoratzen du eta pantaila egokietara eramaten du. Ez dago IA zerbitzu errealik.', 'Chat simulado: entiende por palabras clave (en euskera o castellano), recuerda el contexto y lleva a las pantallas adecuadas. No hay ningún servicio de IA real.'),
    html: `<div class="chat" id="chat" aria-live="polite">${V.chat.map(bubble).join('')}</div><div class="chat-pad"></div>`,
    extra: `<div class="composer"><div class="suggest" id="sugg">${(V.chips || []).map(c => `<button class="chip" data-act="say" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <form id="cform" autocomplete="off"><label class="sr" for="cin">${T('Idatzi zure mezua', 'Escribe tu mensaje')}</label><textarea id="cin" rows="1" placeholder="${T('Idatzi zure hitzekin…', 'Escribe con tus palabras…')}" maxlength="400"></textarea>
      <button type="button" class="mic" data-act="mic" aria-label="${T('Hitz egin (simulazioa)', 'Hablar (simulación)')}">${ic('mic')}</button><button class="send" type="submit" aria-label="${T('Bidali', 'Enviar')}" disabled>${ic('send')}</button></form></div>`,
    after(keep) {
      const f = $('#cform'), inp = $('#cin'), snd = $('.send', f);
      inp.addEventListener('input', () => { snd.disabled = !inp.value.trim(); inp.style.height = 'auto'; inp.style.height = Math.min(120, inp.scrollHeight) + 'px'; });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
      f.addEventListener('submit', e => { e.preventDefault(); const v = inp.value.trim(); if (v) { inp.value = ''; snd.disabled = true; inp.style.height = 'auto'; say(v); } });
      scrollChat(false);
      if (q && !V.askedQ?.includes(q)) { (V.askedQ ||= []).push(q); setTimeout(() => say(q), 350); }
    } };
}
const scrollChat = (smooth = true) => { const s = $('#scroller'); if (s) s.scrollTo({ top: s.scrollHeight, behavior: smooth && !S.reduce ? 'smooth' : 'auto' }); };
function push(m) { V.chat.push(m); const c = $('#chat'); if (c) { c.insertAdjacentHTML('beforeend', bubble(m)); scrollChat(); } }
function setChips(list) { V.chips = list; const s = $('#sugg'); if (s) s.innerHTML = list.map(c => `<button class="chip" data-act="say" data-v="${esc(c)}">${esc(c)}</button>`).join(''); }
export function say(text) {
  if (V.busy) return; V.busy = true;
  const p = privacy(text);
  push({ who: 'me', html: esc(p.clean) });
  if (p.hit) push({ who: 'sys', html: T('🔒 Datu pertsonalak ezkutatu ditut. Demo honetan ez dira behar eta ez dira gordetzen.', '🔒 He ocultado datos personales. En esta demo no hacen falta y no se guardan.') });
  setChips([]);
  const c = $('#chat'); c?.insertAdjacentHTML('beforeend', `<div class="bot-row" id="typing"><span class="bot-av"><img src="assets/tramu_logo_simbolo.png" alt=""></span><div class="msg bot typing" aria-label="${T('Idazten', 'Escribiendo')}"><i></i><i></i><i></i></div></div>`); scrollChat();
  const R = reply(p.clean, S.lang, S, V.ctx); V.ctx.last = R.intent === 'fallback' ? V.ctx.last : R.intent;
  setTimeout(() => {
    $('#typing')?.remove();
    const m = { who: 'bot', html: '', actions: R.actions }; V.chat.push(m);
    if (!$('#chat')) { m.html = R.text; V.busy = false; return; }
    $('#chat').insertAdjacentHTML('beforeend', `<div class="bot-row"><span class="bot-av"><img src="assets/tramu_logo_simbolo.png" alt=""></span><div class="msg bot" id="streaming"></div></div>`);
    const el = $('#streaming'), parts = R.text.split(/(\s+)/); let i = 0;
    const step = () => {
      if (!document.body.contains(el)) { m.html = R.text; V.busy = false; return; }
      i = Math.min(parts.length, i + (S.reduce ? parts.length : 3)); el.innerHTML = parts.slice(0, i).join('').replace(/<[^>]*$/, '');
      scrollChat(false);
      if (i < parts.length) setTimeout(step, 28);
      else { el.innerHTML = R.text; el.removeAttribute('id'); m.html = R.text; if (R.actions?.length) el.parentElement.insertAdjacentHTML('afterend', `<div class="acts">${R.actions.map(a => `<button class="act" ${a.go ? `data-go="${a.go}"` : `data-act="${a.act}"`}><span class="ico sm t-blue">${ic(a.icon)}</span><span class="grow">${a.label}</span>${ic('right', 'chev')}</button>`).join('')}</div>`); setChips(R.chips?.length ? R.chips : CHIPS[S.lang].slice(0, 4)); scrollChat(); V.busy = false; }
    };
    step();
  }, S.reduce ? 50 : 650 + Math.random() * 450);
}

/* =================== AJUSTES =================== */
function settingsSheet() {
  const th = [['light', 'sun', T('Argia', 'Claro')], ['dark', 'moon', T('Iluna', 'Oscuro')], ['system', 'settings', T('Sistemakoa', 'Del sistema')]];
  sheet(`<h3>${T('Ezarpenak', 'Ajustes')}</h3>
    <div class="h-sec" style="margin-top:16px"><h2 style="font-size:15px">${T('Hizkuntza', 'Idioma')}</h2></div>${langSeg()}
    <div class="h-sec"><h2 style="font-size:15px">${T('Itxura', 'Apariencia')}</h2></div><div class="chips">${th.map(([k, i, l]) => `<button class="chip" data-act="theme" data-v="${k}" aria-pressed="${S.theme === k}">${ic(i)}${l}</button>`).join('')}</div>
    <div class="h-sec"><h2 style="font-size:15px">${T('Irisgarritasuna', 'Accesibilidad')}</h2></div>
    <div class="card list"><button class="li" role="switch" aria-checked="${!!S.bigText}" data-act="big"><span class="ico sm t-blue">${ic('text')}</span><span class="title grow">${T('Letra handiagoa', 'Letra más grande')}</span><span class="switch"></span></button>
    <button class="li" role="switch" aria-checked="${!!S.reduce}" data-act="reduce"><span class="ico sm t-teal">${ic('wind')}</span><span class="title grow">${T('Mugimendu gutxiago', 'Menos movimiento')}</span><span class="switch"></span></button></div>
    <div class="stack" style="margin-top:18px"><button class="btn btn-primary btn-block" data-act="share">${ic('share')}${T('Partekatu demoa', 'Compartir la demo')}</button><a class="btn btn-tonal btn-block" href="#/bideoa">${ic('play')}${T('Ikusi bideo promozionala', 'Ver el vídeo promocional')}</a>
    <button class="btn btn-ghost btn-block" data-act="about">${ic('info')}${T('TRAMUri buruz eta gardentasuna', 'Sobre TRAMU y transparencia')}</button>
    <button class="btn btn-ghost btn-block" data-act="reset">${ic('refresh')}${T('Berrezarri demoa', 'Reiniciar la demo')}</button></div>`, () => segThumbs());
}
function aboutSheet() {
  sheet(`<div class="row"><img src="assets/tramu_logo_simbolo.png" alt="" style="width:64px"><div><h3>TRAMU</h3><div class="tiny">${T('Herritarren eta administrazioen arteko zubia', 'El puente entre la ciudadanía y las administraciones')}</div></div></div>
    <div class="stack" style="margin-top:16px">
    ${demoNote('<b>Proiektu kontzeptuala.</b> Prototipo hau erakusgarri bat da: ez du benetako tramiterik egiten eta ez dago administrazioekin konektatuta. Ez dago akordio instituzionalik.', '<b>Proyecto conceptual.</b> Este prototipo es una demostración: no realiza trámites reales ni está conectado con administraciones. No existen acuerdos institucionales.')}
    <div class="notice green">${ic('shield')}<div>${T('Ez da datu pertsonalik eskatzen. Demoaren ezarpenak (hizkuntza, gaia, hitzordu simulatuak) zure gailuan bakarrik gordetzen dira.', 'No se piden datos personales. Los ajustes de la demo (idioma, tema, citas simuladas) solo se guardan en tu dispositivo.')}</div></div>
    <div class="notice">${ic('sparkles')}<div>${T('Laguntzaileak erantzun simulatuak ematen ditu, arauetan oinarrituta. Ez da IA zerbitzurik kontratatu.', 'El asistente da respuestas simuladas basadas en reglas. No se ha contratado ningún servicio de IA.')}</div></div>
    <p class="tiny">${T('Kredituak: Figtree tipografia (OFL) · Lucide ikonoak (ISC) · Bideoko ahotsak: Antton (HiTZ–Aholab, CC BY 4.0) eta Davefx (Piper, CC0). Pertsona, enpresa eta gutun guztiak fikziozkoak dira.', 'Créditos: tipografía Figtree (OFL) · iconos Lucide (ISC) · voces del vídeo: Antton (HiTZ–Aholab, CC BY 4.0) y Davefx (Piper, CC0). Todas las personas, empresas y cartas son ficticias.')}</p></div>`);
}

/* =================== acciones =================== */
export const moreActions = {
  job: el => { const j = D.JOBS.find(x => x.id === el.dataset.id), x = j[L()], sv = S.saved.jobs.includes(j.id);
    sheet(`<div class="row"><span class="ico lg ${j.tint}">${ic(j.icon)}</span><div class="grow"><h3>${x.t}</h3><div class="sub">${x.org}</div></div></div>
      <div class="row" style="gap:6px;margin:14px 0;flex-wrap:wrap">${badge(ic('pin') + x.place, 'b-grey')}${badge(x.type, 'b-blue')}${badge(x.pay, 'b-green')}${badge(x.when, 'b-grey')}</div><p>${x.desc}</p>
      <div class="card card-pad stack-s" style="margin-top:14px"><div class="title">${T('Eskakizunak', 'Requisitos')}</div>${x.req.map(q => `<div class="row" style="gap:10px"><span style="color:var(--ok)">${ic('check')}</span>${q}</div>`).join('')}</div>
      <div class="stack" style="margin-top:16px"><button class="btn btn-primary btn-block" data-act="job-save" data-id="${j.id}">${ic('bookmark')}${sv ? T('Kendu gordetakoetatik', 'Quitar de guardadas') : T('Gorde eskaintza', 'Guardar oferta')}</button>
      <button class="btn btn-ghost btn-block" disabled>${T('Eskatu (demoan ez dago erabilgarri)', 'Inscribirse (no disponible en la demo)')}</button></div>`); },
  'job-save': el => { const id = el.dataset.id, a = S.saved.jobs; a.includes(id) ? a.splice(a.indexOf(id), 1) : a.push(id); save(); closeSheet(); toast(a.includes(id) ? T('Eskaintza gordeta', 'Oferta guardada') : T('Gordetakoetatik kenduta', 'Quitada de guardadas'), 'bookmark'); rerender(); },
  'aid-p': el => { V.aid = { p: el.dataset.v || null, f: [...(PRE[el.dataset.v] || [])] }; buzz(); if (location.hash.includes('?')) go('#/app/laguntzak'); else render(); },
  'aid-f': el => { const f = V.aid.f, v = el.dataset.v; f.includes(v) ? f.splice(f.indexOf(v), 1) : f.push(v); buzz(); rerender(); },
  aid: el => aidSheet(el.dataset.id),
  'aid-save': el => { const id = el.dataset.id, a = S.saved.aids; a.includes(id) ? a.splice(a.indexOf(id), 1) : a.push(id); save(); closeSheet(); toast(a.includes(id) ? T('Laguntza gordeta', 'Ayuda guardada') : T('Gordetakoetatik kenduta', 'Quitada de guardadas'), 'bookmark'); rerender(); },
  'aid-remind': el => { const x = D.AIDS.find(a => a.id === el.dataset.id); closeSheet(); toast(T('Abisatuko dizut deialdia irekitzean', 'Te avisaré cuando se abra la convocatoria'), 'bell');
    setTimeout(() => notify({ icon: 'aid', tint: 't-cyan', t: { eu: 'Abisua aktibatuta', es: 'Aviso activado' }, b: { eu: x.eu.t + ': deialdia irekitzean abisatuko dizut.', es: x.es.t + ': te avisaré cuando se abra la convocatoria.' }, go: '#/app/laguntzak' }), 1200); },
  'house-a': el => { V.house.a.push(el.dataset.v === '1'); V.house.i++; buzz(); rerender(); },
  'house-reset': () => { V.house = { i: 0, a: [] }; rerender(); },
  bk: el => { V.book[el.dataset.k] = el.dataset.v; if (el.dataset.k === 'day') V.book.slot = null; if (el.dataset.k === 'mode' && el.dataset.v !== 'aurrez') V.book.office = null; buzz(); rerender(); },
  'bk-next': () => { V.book.step++; render(); },
  'bk-prev': () => { V.book.step--; render(); },
  'bk-remind': () => { V.book.remind = V.book.remind === false; rerender(); },
  'bk-confirm': () => { const b = V.book, at = new Date(+b.day), [H, M] = b.slot.split(':'); at.setHours(+H, +M, 0, 0);
    S.appts.push({ id: 'a' + Date.now(), z: b.z, office: b.office || 'nagusia', mode: b.mode, at: at.getTime(), remind: b.remind !== false }); save(); b.step = 4; buzz(); render();
    const s = D.BOOK_SERVICES.find(x => x.id === b.z);
    setTimeout(() => notify({ icon: 'calendar', tint: 't-green', t: { eu: 'Hitzordua baieztatuta', es: 'Cita confirmada' }, b: { eu: `${s.eu} · ${b.slot}. Egun bat lehenago gogoraraziko dizut.`, es: `${s.es} · ${b.slot}. Te lo recordaré un día antes.` }, go: '#/app/hitzorduak' }), 1500); },
  'bk-done': () => { V.book = { step: 0 }; go('#/app/hitzorduak'); },
  'bk-again': () => { V.book = { step: 0 }; go('#/app/hitzorduak/berria'); },
  'appt-remind': el => { const a = S.appts.find(x => x.id === el.dataset.id); a.remind = !a.remind; save(); toast(a.remind ? T('Gogorarazlea aktibatuta', 'Recordatorio activado') : T('Gogorarazlea kenduta', 'Recordatorio desactivado'), 'bell'); rerender(); },
  'appt-cancel': el => sheet(`<h3>${T('Hitzordua ezeztatu?', '¿Anular la cita?')}</h3><p class="sub" style="margin:8px 0 18px">${T('Simulazioa da: ez da benetako hitzordurik ezeztatzen.', 'Es una simulación: no se anula ninguna cita real.')}</p>
    <div class="row" style="gap:10px"><button class="btn btn-ghost grow" data-act="close-sheet">${T('Ez, mantendu', 'No, mantener')}</button><button class="btn btn-primary grow" style="background:var(--red);box-shadow:none" data-act="appt-del" data-id="${el.dataset.id}">${T('Bai, ezeztatu', 'Sí, anular')}</button></div>`),
  'appt-del': el => { S.appts = S.appts.filter(a => a.id !== el.dataset.id); save(); closeSheet(); toast(T('Hitzordua ezeztatuta', 'Cita anulada'), 'x'); rerender(); },
  'scan-pick': () => sheet(`<h3>${T('Eskaneatu gutun bat', 'Escanear una carta')}</h3><p class="sub" style="margin:6px 0 14px">${T('Demoan ez da kamera erabiltzen: aukeratu gutun fikziozko bat.', 'En la demo no se usa la cámara: elige una carta ficticia.')}</p>
    <div class="stack">${D.LETTERS.map(l => `<button class="opt" data-go="#/app/dokumentuak/gutuna/${l.id}"><span class="ico sm ${l.tint}">${ic(l.icon)}</span><span class="title grow">${l[L()].name}</span>${ic('right', 'chev')}</button>`).join('')}</div>`),
  explain: el => { (V.letter ||= {})[el.dataset.id] = 'scan'; buzz(); render(true); },
  'letter-orig': el => { V.letter[el.dataset.id] = 'orig'; render(); },
  'l-chk': el => { const c = S.checks['l_' + el.dataset.id] ||= {}; c[el.dataset.i] = !c[el.dataset.i]; save(); buzz(); rerender(); },
  'letter-remind': el => { const l = D.LETTERS.find(x => x.id === el.dataset.id), dt = letterDates(l); toast(T('Abisua jarrita: 3 egun lehenago', 'Aviso puesto: 3 días antes'), 'bellRing');
    setTimeout(() => notify({ icon: 'timer', tint: 't-amber', t: { eu: 'Gogorarazlea: ' + l.eu.name.split(':')[0], es: 'Recordatorio: ' + l.es.name.split(':')[0] }, b: { eu: `Epea: ${dDay(dt.due, 'eu')}. 3 egun lehenago abisatuko dizut.`, es: `Plazo: ${dDay(dt.due, 'es')}. Te avisaré 3 días antes.` }, go: '#/app/dokumentuak/gutuna/' + l.id }), 1300); },
  note: el => { const n = S.notes.find(x => x.id === el.dataset.id); n.read = true; save(); go(n.go || '#/app/abisuak'); },
  'notes-read': () => { S.notes.forEach(n => n.read = true); save(); rerender(); toast(T('Denak irakurrita', 'Todo marcado como leído')); },
  'note-sim': () => { V.simI = ((V.simI ?? -1) + 1) % SIMS.length; notify({ ...SIMS[V.simI] }); setTimeout(rerender, 300); },
  rem: el => { const k = el.dataset.k; S.remind[k] = !S.remind[k]; save(); buzz(); rerender(); },
  'req-next': el => { const q = S.reqs.find(x => x.id === el.dataset.id), s = D.STEPS[q.kind]; if (q.cur >= s.length - 1) return;
    q.cur++; q.dates[q.cur] = Date.now(); save(); buzz(); render(true);
    setTimeout(() => notify({ icon: q.cur >= s.length - 1 ? 'checkCircle' : 'track', tint: q.cur >= s.length - 1 ? 't-green' : 't-blue', t: { eu: 'Egoera aldatu da: ' + q.name.eu, es: 'Ha cambiado el estado: ' + q.name.es }, b: { eu: `Egoera berria: «${s[q.cur].eu}».`, es: `Nuevo estado: «${s[q.cur].es}».` }, go: '#/app/jarraipena/' + q.id }), 700); },
  say: el => say(el.dataset.v),
  mic: el => { if (V.busy || V.listening) return; V.listening = true; const f = $('#cform'), ta = $('#cin'); el.classList.add('on'); ta.style.display = 'none';
    ta.insertAdjacentHTML('afterend', `<div class="wave" id="wave" aria-label="${T('Entzuten… (simulazioa)', 'Escuchando… (simulación)')}">${Array.from({ length: 18 }, (_, i) => `<i style="animation-delay:${(i % 6) * .1}s"></i>`).join('')}</div>`);
    setTimeout(() => { $('#wave')?.remove(); ta.style.display = ''; el.classList.remove('on'); V.listening = false; const ex = CHIPS[S.lang]; say(ex[Math.floor(Math.random() * ex.length)]); }, 1700); },
  settings: () => settingsSheet(),
  about: () => aboutSheet(),
  theme: el => { S.theme = el.dataset.v; save(); applyTheme(); $$('[data-act=theme]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.theme)); },
  big: el => { S.bigText = !S.bigText; save(); applyTheme(); el.setAttribute('aria-checked', S.bigText); },
  reduce: el => { S.reduce = !S.reduce; save(); applyTheme(); el.setAttribute('aria-checked', S.reduce); },
  share: async () => { const url = CFG.publicUrl || location.href.split('#')[0], title = 'TRAMU · ' + T('Tramite guztiak, aplikazio bakarrean', 'Todos los trámites, en una sola aplicación');
    try { if (navigator.share) { await navigator.share({ title, url }); return; } await navigator.clipboard.writeText(url); toast(T('Esteka kopiatuta', 'Enlace copiado'), 'share'); } catch (e) { if (e?.name !== 'AbortError') toast(url, 'share'); } },
  reset: () => { resetDemo(); closeSheet(); toast(T('Demoa berrezarrita', 'Demo reiniciada'), 'refresh'); go('#/app'); }
};

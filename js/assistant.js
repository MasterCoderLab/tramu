/* TRAMU · asistente SIMULADO. No hay IA real ni conexión externa: reglas por palabras clave en euskera y castellano,
   con memoria del tema anterior para entender preguntas de seguimiento. */
import { LETTERS, BOOK_SERVICES, PERSONAS, STEPS } from './data.js';

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:«»"()]/g, ' ').replace(/\s+/g, ' ').trim();

/* Datos personales: se detectan y se ocultan antes de mostrarlos. Nunca se guardan. */
const PRIV = [
  /\b\d{8}\s?-?\s?[a-z]\b/gi, /\b[xyz]\s?\d{7}\s?-?\s?[a-z]\b/gi, /\b[\w.+-]+@[\w-]+\.[\w.]+\b/g,
  /(?:\+34\s?)?\b[6789]\d{2}\s?\d{3}\s?\d{3}\b/g, /\bes\d{2}(?:\s?\d{4}){5}\b/gi
];
const PASS = /(pasahitz|contrasen|password|pin\b|clave)/i;
export function privacy(text) {
  let hit = false, clean = text;
  for (const r of PRIV) clean = clean.replace(r, m => { hit = true; return '•'.repeat(Math.min(10, m.length)); });
  if (PASS.test(norm(text)) && /\S+\s*[:=]\s*\S+/.test(text)) { hit = true; clean = clean.replace(/([:=]\s*)\S+/g, '$1••••••'); }
  return { hit, clean };
}

const INTENTS = [
  ['privacy_q', ['nire datuak', 'mis datos', 'pribatutasun', 'privacidad', 'segurua da', 'es seguro']],
  ['langabezia', ['lana galdu', 'lanik gabe', 'langabe', 'kaleratu', 'paro', 'desemple', 'despid', 'perdido mi trabajo', 'perdi mi trabajo', 'perdido el trabajo', 'perdido mi empleo', 'sin trabajo', 'me han echado', 'kontratua amaitu', 'contrato ha terminado', 'fin de contrato']],
  ['adinekoa', [' ama ', ' aita ', 'amona', 'aitona', 'adineko', 'mi madre', 'mi padre', 'abuel', 'persona mayor', 'bakarrik bizi', 'vive sola', 'vive solo']],
  ['nan', [' nan', ' dni', 'nortasun agiri', 'nortasun-agiri', 'carnet de identidad', 'pasaporte']],
  ['gutuna', ['gutun', 'carta', 'jakinarazpen', 'notificacion', 'errekerimend', 'requerimiento', 'ez dut ulertzen', 'no entiendo', 'ulertu', 'entender', 'tasa', 'zitazio', 'citacion']],
  ['hitzordua', ['hitzordu', ' cita', 'txanda', 'turno', 'bulegora joan', 'ir a la oficina']],
  ['etxebizitza', ['etxebizitz', 'alokair', 'alquiler', 'vivienda', 'piso', 'etxea', 'emantzipa', 'emancipa']],
  ['laguntzak', ['laguntz', 'dirulagun', 'diru-lagun', ' ayuda', 'subvenc', 'prestacion', 'prestazio', 'beca', 'bono']],
  ['jarraipena', ['egoera', 'jarraipen', 'seguimiento', 'nola doa', 'como va', 'nire eskaera', 'mi solicitud', 'estado de', 'tramiteak', 'tramites']],
  ['abisuak', ['abisu', 'oharr', 'aviso', 'recordatorio', 'gogorar']],
  ['enplegua', ['lan eskaintz', 'lan-eskaintz', ' oferta', 'empleo', 'trabajo', 'lana bilatu', 'buscar trabajo', 'ikastaro', 'curso', 'formacion', 'prestakuntz', ' lana', ' lan ']],
  ['dokumentuak', ['dokumentu', 'documento', 'agiri', 'paper', 'zer behar']],
  ['epea', ['epe', 'plazo', 'zenbat denbora', 'cuanto tiempo', 'noiz arte', 'hasta cuando', 'cuando']],
  ['kaixo', ['kaixo', 'egun on', 'arratsalde on', 'gabon', 'hola', 'buenos dias', 'buenas']],
  ['esker', ['eskerrik', 'mila esker', 'eskerrik asko', 'gracias', 'genial', 'perfecto', 'primeran', 'ondo']],
  ['about', ['zer egin dezakezu', 'zer da tramu', 'nor zara', 'que puedes hacer', 'que es tramu', 'quien eres', 'lagundu', 'ayudame', 'ayuda me', 'laguntza behar']]
];
const detect = t => { const n = ' ' + norm(t) + ' '; for (const [id, ks] of INTENTS) if (ks.some(k => n.includes(k))) return id; return null; };

export const CHIPS = {
  eu: ['Lana galdu dut', 'Zein laguntza ditut?', 'Gutun bat ez dut ulertzen', 'Hitzordua hartu nahi dut', 'NANa berritu behar dut', 'Nola doa nire eskaera?'],
  es: ['He perdido mi trabajo', '¿Qué ayudas tengo?', 'No entiendo una carta', 'Quiero pedir cita', 'Tengo que renovar el DNI', '¿Cómo va mi solicitud?']
};

export function reply(text, lang, st, ctx) {
  const E = lang === 'eu', T = (eu, es) => E ? eu : es;
  let id = detect(text);
  if ((id === 'dokumentuak' || id === 'epea') && ctx.last === 'langabezia') id = id + '_langabezia';
  else if (id === 'epea' && ctx.last === 'gutuna') id = 'gutuna';
  else if (id === 'dokumentuak' && !ctx.last) id = 'gutuna';
  else if (id === 'epea' || id === 'dokumentuak') id = ctx.last || 'about';
  const R = { intent: id || 'fallback', text: '', actions: [], chips: [] };
  const go = (icon, eu, es, href) => ({ icon, label: T(eu, es), go: href });
  switch (id) {
    case 'langabezia':
      R.text = T('Sentitzen dut, Ane. Lasai: urratsez urrats lagunduko dizut.\n\nHorrelako kasuetan, normalean hiru tramite egiten dira:\n<b>1.</b> Enplegu-eskatzaile gisa izena eman.\n<b>2.</b> Langabezia-prestazioa eskatu.\n<b>3.</b> Orientazioa eta prestakuntza jaso.\n\nZure egoerara egokitutako gida prestatu dezaket.',
        'Lo siento, Ane. Tranquila: te ayudo paso a paso.\n\nEn estos casos, normalmente se hacen tres trámites:\n<b>1.</b> Inscribirte como demandante de empleo.\n<b>2.</b> Solicitar la prestación por desempleo.\n<b>3.</b> Recibir orientación y formación.\n\nPuedo prepararte una guía adaptada a tu situación.');
      R.actions = [go('route', 'Hasi gida: «Lana galdu dut»', 'Empezar la guía: «He perdido mi trabajo»', '#/app/kasua/langabezia'), go('calendar', 'Hitzordua hartu: enplegurako orientazioa', 'Pedir cita: orientación para el empleo', '#/app/hitzorduak/berria?z=enplegua')];
      R.chips = T(['Zer dokumentu behar ditut?', 'Zenbat denbora daukat?'], ['¿Qué documentos necesito?', '¿Cuánto tiempo tengo?']); break;
    case 'dokumentuak_langabezia':
      R.text = T('Langabezia-prestazioa eskatzeko, normalean hauek prestatu behar dira:\n• NANa edo AIZ\n• Enpresaren ziurtagiria (enpresak ematen du)\n• Banku-kontuaren datuak\n• Lan-kontratua eta kitapena (eskatzen badute)\n\n<b>Aholkua:</b> enpresaren ziurtagiria ez baduzu, eskatu lehenbailehen. Nik mezua prestatu dezaket.',
        'Para solicitar la prestación por desempleo, normalmente hay que preparar:\n• DNI o NIE\n• Certificado de empresa (te lo da la empresa)\n• Datos de la cuenta bancaria\n• Contrato y finiquito (si los piden)\n\n<b>Consejo:</b> si no tienes el certificado de empresa, pídelo cuanto antes. Puedo prepararte el mensaje.');
      R.actions = [go('fileCheck', 'Ireki dokumentuen zerrenda', 'Abrir la lista de documentos', '#/app/kasua/langabezia')]; R.chips = T(['Zenbat denbora daukat?'], ['¿Cuánto tiempo tengo?']); R.intent = 'langabezia'; break;
    case 'epea_langabezia':
      R.text = T('Adibide gisa: langabezia-prestazioa <b>lana galdu eta 15 lanegun barru</b> eskatu ohi da. Epea pasatzen bada, egun horiek gal daitezke.\n\nNahi baduzu, abisu bat jarriko dizut epea amaitu baino 3 egun lehenago.',
        'A modo de ejemplo: la prestación por desempleo suele pedirse <b>en los 15 días hábiles siguientes</b> a perder el empleo. Si se pasa el plazo, se pueden perder días.\n\nSi quieres, te pongo un aviso 3 días antes de que acabe el plazo.');
      R.actions = [{ icon: 'bellRing', label: T('Jarri abisua', 'Poner aviso'), act: 'remind-langabezia' }]; R.intent = 'langabezia'; break;
    case 'laguntzak':
      R.text = T('Laguntzak zure egoeraren araberakoak dira. Demo honetan, <b>fikziozko pertsona</b> bat aukeratu eta zer laguntza kontsulta ditzakeen ikusiko duzu.\n\nNor da zure kasutik gertuen?', 'Las ayudas dependen de tu situación. En esta demo puedes elegir a una <b>persona ficticia</b> y ver qué ayudas podría consultar.\n\n¿Quién se parece más a tu caso?');
      R.actions = PERSONAS.map(p => ({ icon: p.icon, label: `${p[lang].n} · ${p[lang].d}`, go: `#/app/laguntzak?p=${p.id}` })); break;
    case 'adinekoa':
      R.text = T('Bakarrik bizi den adineko batentzat, hauek kontsultatu ohi dira: <b>etxez etxeko laguntza</b>, <b>telelaguntza</b> eta, behar izanez gero, mendekotasunaren balorazioa.', 'Para una persona mayor que vive sola, se suelen consultar: <b>ayuda a domicilio</b>, <b>teleasistencia</b> y, si hace falta, la valoración de la dependencia.');
      R.actions = [go('heart', 'Ikusi adibideak: Josune, 78 urte', 'Ver ejemplos: Josune, 78 años', '#/app/laguntzak?p=adinekoa'), go('calendar', 'Hitzordua: gizarte-zerbitzuak', 'Cita: servicios sociales', '#/app/hitzorduak/berria?z=gizarte')]; break;
    case 'etxebizitza':
      R.text = T('Etxebizitzari dagokionez, hiru bide nagusi daude: <b>alokairurako laguntzak</b>, <b>etxebizitza babestuaren eskaera-zerrenda</b> eta gazteentzako <b>emantzipazio-laguntzak</b>.\n\nZure aukerak egiaztatzeko galdetegi labur bat egin dezakegu (3 galdera, daturik gabe).',
        'En vivienda hay tres vías principales: <b>ayudas al alquiler</b>, <b>lista de solicitantes de vivienda protegida</b> y <b>ayudas a la emancipación</b> para jóvenes.\n\nPodemos hacer un test corto para ver tus opciones (3 preguntas, sin datos personales).');
      R.actions = [go('home', 'Ireki etxebizitza', 'Abrir vivienda', '#/app/etxebizitza'), go('aid', 'Alokairurako laguntza (adibidea)', 'Ayuda al alquiler (ejemplo)', '#/app/laguntzak?p=gaztea')]; break;
    case 'hitzordua':
      R.text = T('Ados! Zein zerbitzurekin hartu nahi duzu hitzordua? Egunak eta orduak erakutsiko dizkizut.', '¡Vale! ¿Con qué servicio quieres la cita? Te enseño los días y horas disponibles.');
      R.actions = BOOK_SERVICES.map(s => ({ icon: s.icon, label: s[lang], go: `#/app/hitzorduak/berria?z=${s.id}` })); break;
    case 'gutuna':
      R.text = T('Bidali gutuna eta hitz errazetan azalduko dizut: <b>zer dioen</b>, <b>zer egin behar duzun</b> eta <b>noiz arte</b>.\n\nDemo honetan ez da benetako dokumenturik igotzen: aukeratu adibide-gutun bat.', 'Mándame la carta y te la explico con palabras sencillas: <b>qué dice</b>, <b>qué tienes que hacer</b> y <b>hasta cuándo</b>.\n\nEn esta demo no se suben documentos reales: elige una carta de ejemplo.');
      R.actions = LETTERS.map(l => ({ icon: l.icon, label: l[lang].name, go: `#/app/dokumentuak/gutuna/${l.id}` })); break;
    case 'nan':
      R.text = T('NANa berritzeko, normalean hitzordua hartu eta bulegora joan behar da, <b>NAN zaharrarekin</b> eta, batzuetan, <b>argazki berri batekin</b>.\n\nZure NANa (fikziozkoa) <b>12 egun barru</b> iraungiko da. Hitzordua hartuko dugu?', 'Para renovar el DNI, normalmente hay que pedir cita e ir a la oficina con el <b>DNI antiguo</b> y, a veces, una <b>foto reciente</b>.\n\nTu DNI (ficticio) <b>caduca en 12 días</b>. ¿Pedimos cita?');
      R.actions = [go('calendar', 'Hartu hitzordua: NANa berritzea', 'Pedir cita: renovación del DNI', '#/app/hitzorduak/berria?z=nan')]; break;
    case 'jarraipena': {
      const act = st.reqs.filter(r => r.cur < STEPS[r.kind].length - 1);
      R.text = T(`<b>${act.length} tramite</b> dituzu martxan:\n`, `Tienes <b>${act.length} trámites</b> en curso:\n`) + act.map(r => `• ${r.name[lang]}: <b>${STEPS[r.kind][r.cur][lang]}</b>`).join('\n') + T('\n\nEgoera aldatzen denean abisatuko dizut.', '\n\nTe avisaré cuando cambie el estado.');
      R.actions = [go('track', 'Ikusi tramiteen jarraipena', 'Ver el seguimiento de trámites', '#/app/jarraipena')]; break; }
    case 'abisuak': {
      const n = st.notes.filter(x => !x.read).length;
      R.text = T(`${n} abisu irakurri gabe dituzu. Epeak, hitzorduak eta egoera-aldaketak hor biltzen ditut.`, `Tienes ${n} avisos sin leer. Ahí reúno plazos, citas y cambios de estado.`);
      R.actions = [go('bell', 'Ireki abisuak', 'Abrir avisos', '#/app/abisuak')]; break; }
    case 'enplegua':
      R.text = T('Zure profilerako <b>4 lan-eskaintza</b> eta <b>3 ikastaro doako</b> aurkitu ditut (fikziozkoak).', 'He encontrado <b>4 ofertas de empleo</b> y <b>3 cursos gratuitos</b> para tu perfil (ficticios).');
      R.actions = [go('briefcase', 'Ikusi lan-eskaintzak', 'Ver ofertas de empleo', '#/app/enplegua'), go('grad', 'Ikusi ikastaroak', 'Ver cursos', '#/app/enplegua?tab=ikastaroak')]; break;
    case 'privacy_q':
      R.text = T('Zure datuak zure esku daude. TRAMU kontzeptuan, <b>zure baimenik gabe ez litzateke ezer bidaliko</b>.\n\nDemo honek ez du daturik eskatzen, ez du ezer bidaltzen eta zure gailuan bakarrik gordetzen ditu demoaren ezarpenak.', 'Tus datos están en tus manos. En el concepto de TRAMU, <b>sin tu permiso no se enviaría nada</b>.\n\nEsta demo no pide datos, no envía nada y solo guarda los ajustes de la demo en tu dispositivo.'); break;
    case 'kaixo':
      R.text = T('Kaixo, Ane! TRAMUren laguntzailea naiz. Esadazu zure hitzekin zer behar duzun.', '¡Hola, Ane! Soy el asistente de TRAMU. Dime con tus palabras qué necesitas.'); R.chips = CHIPS[lang].slice(0, 4); break;
    case 'esker':
      R.text = T('Ez horregatik! Beste zerbaitetan lagunduko dizut?', '¡De nada! ¿Te ayudo con algo más?'); R.chips = CHIPS[lang].slice(1, 5); break;
    case 'about':
      R.text = T('Zure hitzak ulertu eta tramite egokira eramaten zaitut. Adibidez:\n• Lana galdu baduzu, zer tramite egin.\n• Zer laguntza kontsulta ditzakezun.\n• Gutun zail bat hitz errazetan azaldu.\n• Hitzorduak eta abisuak kudeatu.\n\n<i>Demo bat naiz: erantzunak simulatuak dira eta ez dut benetako tramiterik egiten.</i>',
        'Entiendo lo que me cuentas y te llevo al trámite adecuado. Por ejemplo:\n• Qué trámites hacer si has perdido el empleo.\n• Qué ayudas podrías consultar.\n• Explicar una carta difícil con palabras sencillas.\n• Gestionar citas y avisos.\n\n<i>Soy una demo: las respuestas son simuladas y no hago trámites reales.</i>'); R.chips = CHIPS[lang]; break;
    default:
      R.text = T('Ez dut ondo ulertu. Demo honetan gai hauetan lagun dezaket. Aukeratu bat edo idatzi beste modu batean:', 'No lo he entendido bien. En esta demo puedo ayudarte con estos temas. Elige uno o escríbelo de otra forma:');
      R.chips = CHIPS[lang];
  }
  return R;
}

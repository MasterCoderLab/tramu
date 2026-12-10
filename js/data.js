/* TRAMU · datos FICTICIOS de la demo (euskera / castellano).
   Ninguna oferta, ayuda, organismo, persona o carta es real. Las ayudas son categorías genéricas de ejemplo. */

export const SERVICES = [
  { id: 'enplegua', icon: 'briefcase', tint: 't-blue', eu: 'Enplegua', es: 'Empleo' },
  { id: 'laguntzak', icon: 'aid', tint: 't-cyan', eu: 'Laguntzak', es: 'Ayudas' },
  { id: 'etxebizitza', icon: 'home', tint: 't-teal', eu: 'Etxebizitza', es: 'Vivienda' },
  { id: 'hitzorduak', icon: 'calendar', tint: 't-green', eu: 'Hitzorduak', es: 'Citas' },
  { id: 'dokumentuak', icon: 'file', tint: 't-blue', eu: 'Dokumentuak', es: 'Documentos' },
  { id: 'abisuak', icon: 'bell', tint: 't-cyan', eu: 'Abisuak', es: 'Avisos' },
  { id: 'jarraipena', icon: 'track', tint: 't-teal', eu: 'Tramiteen jarraipena', es: 'Seguimiento' },
  { id: 'laguntzailea', icon: 'sparkles', tint: 't-grad', eu: 'Adimen artifiziala', es: 'Asistente inteligente' }
];

export const JOBS = [
  { id: 'j1', icon: 'file', tint: 't-blue', match: 94,
    eu: { t: 'Administrari laguntzailea', org: 'Ibai Kudeaketa (fikziozkoa)', place: 'Tolosa', type: 'Lanaldi osoa · Mugagabea', pay: '1.650 €/hil', when: 'Gaur argitaratua',
      desc: 'Bulegoko lan orokorrak: fakturak, bezeroentzako arreta eta agiriak antolatzea.', req: ['Administrazioko LH edo esperientzia', 'Ofimatika-maila ona', 'Euskara eta gaztelania'] },
    es: { t: 'Auxiliar administrativo/a', org: 'Ibai Kudeaketa (ficticia)', place: 'Tolosa', type: 'Jornada completa · Indefinido', pay: '1.650 €/mes', when: 'Publicada hoy',
      desc: 'Tareas generales de oficina: facturas, atención a clientes y organización de documentos.', req: ['FP de Administración o experiencia', 'Buen nivel de ofimática', 'Euskera y castellano'] } },
  { id: 'j2', icon: 'briefcase', tint: 't-teal', match: 81,
    eu: { t: 'Biltegiko langilea', org: 'Oria Logistika (fikziozkoa)', place: 'Andoain', type: 'Txandakako lanaldia · 6 hilabete', pay: '1.540 €/hil', when: 'Atzo argitaratua',
      desc: 'Salgaiak jaso, sailkatu eta bidaltzea. Prestakuntza enpresan bertan.', req: ['Karretila-txartela (baloratuko da)', 'Txandaka lan egiteko prest'] },
    es: { t: 'Mozo/a de almacén', org: 'Oria Logistika (ficticia)', place: 'Andoain', type: 'Turnos · 6 meses', pay: '1.540 €/mes', when: 'Publicada ayer',
      desc: 'Recepción, clasificación y envío de mercancía. Formación en la propia empresa.', req: ['Carné de carretillero/a (se valorará)', 'Disponibilidad para turnos'] } },
  { id: 'j3', icon: 'phone', tint: 't-cyan', match: 76,
    eu: { t: 'Bezeroarentzako arreta-teknikaria', org: 'Zubi Telekom (fikziozkoa)', place: 'Donostia · Hibridoa', type: 'Lanaldi osoa · Mugagabea', pay: '1.720 €/hil', when: 'Orain dela 3 egun',
      desc: 'Bezeroei telefonoz eta txat bidez laguntzea, eta intzidentziak kudeatzea.', req: ['Komunikazio-gaitasuna', 'Euskara eta gaztelania'] },
    es: { t: 'Técnico/a de atención al cliente', org: 'Zubi Telekom (ficticia)', place: 'Donostia · Híbrido', type: 'Jornada completa · Indefinido', pay: '1.720 €/mes', when: 'Hace 3 días',
      desc: 'Atención a clientes por teléfono y chat, y gestión de incidencias.', req: ['Habilidades de comunicación', 'Euskera y castellano'] } },
  { id: 'j4', icon: 'heart', tint: 't-green', match: 68,
    eu: { t: 'Sukalde-laguntzailea', org: 'Txoko Jatetxea (fikziozkoa)', place: 'Tolosa', type: 'Lanaldi partziala · Asteburuak', pay: '890 €/hil', when: 'Orain dela 5 egun',
      desc: 'Sukaldean laguntzea: prestaketak, garbiketa eta hornidura.', req: ['Elikagaien manipulatzaile-txartela'] },
    es: { t: 'Ayudante de cocina', org: 'Txoko Jatetxea (ficticio)', place: 'Tolosa', type: 'Media jornada · Fines de semana', pay: '890 €/mes', when: 'Hace 5 días',
      desc: 'Apoyo en cocina: preparaciones, limpieza y reposición.', req: ['Carné de manipulador/a de alimentos'] } }
];

export const COURSES = [
  { id: 'c1', icon: 'grad', tint: 't-blue', eu: { t: 'Ofimatika eta administrazio digitala', d: '60 ordu · Online · Doakoa', s: 'Matrikula irekita' }, es: { t: 'Ofimática y administración digital', d: '60 horas · Online · Gratuito', s: 'Matrícula abierta' } },
  { id: 'c2', icon: 'grad', tint: 't-teal', eu: { t: 'Biltegi-kudeaketa eta karretila-txartela', d: '40 ordu · Aurrez aurre · Doakoa', s: 'Urtarrilean hasiko da' }, es: { t: 'Gestión de almacén y carné de carretillero', d: '40 horas · Presencial · Gratuito', s: 'Empieza en enero' } },
  { id: 'c3', icon: 'grad', tint: 't-cyan', eu: { t: 'Bezeroarentzako arreta digitala', d: '30 ordu · Online · Doakoa', s: 'Plaza gutxi' }, es: { t: 'Atención digital al cliente', d: '30 horas · Online · Gratuito', s: 'Pocas plazas' } }
];

export const PERSONAS = [
  { id: 'gaztea', icon: 'user', tint: 't-blue', eu: { n: 'Mikel, 24 urte', d: 'Lehen lana du eta alokairuan bizi nahi du.' }, es: { n: 'Mikel, 24 años', d: 'Tiene su primer empleo y quiere vivir de alquiler.' } },
  { id: 'familia', icon: 'users', tint: 't-teal', eu: { n: 'Leire eta Jon', d: 'Bi seme-alaba dituzte eta diru-sarrerak jaitsi zaizkie.' }, es: { n: 'Leire y Jon', d: 'Tienen dos hijos y sus ingresos han bajado.' } },
  { id: 'adinekoa', icon: 'cane', tint: 't-green', eu: { n: 'Josune, 78 urte', d: 'Bakarrik bizi da eta etxean laguntza behar du.' }, es: { n: 'Josune, 78 años', d: 'Vive sola y necesita ayuda en casa.' } },
  { id: 'langabea', icon: 'briefcase', tint: 't-cyan', eu: { n: 'Ane, 38 urte', d: 'Lana galdu berri du eta alokairuan bizi da.' }, es: { n: 'Ane, 38 años', d: 'Acaba de perder su empleo y vive de alquiler.' } }
];

export const FILTERS = [
  { id: 'alokairua', eu: 'Alokairuan bizi da', es: 'Vive de alquiler' },
  { id: 'dirusarrera', eu: 'Diru-sarrera baxuak', es: 'Ingresos bajos' },
  { id: 'mendekotasuna', eu: 'Mendekotasuna', es: 'Dependencia' },
  { id: 'umeak', eu: 'Seme-alabak ditu', es: 'Tiene hijos/as' }
];

const A = (id, icon, tint, who, f, eu, es) => ({ id, icon, tint, who, f, eu, es });
export const AIDS = [
  A('alokairua', 'home', 't-teal', { gaztea: 90, langabea: 86, familia: 80 }, ['alokairua', 'dirusarrera'],
    { t: 'Alokairurako laguntza', d: 'Etxebizitzaren errenta ordaintzeko hileko laguntza, diru-sarrerak muga jakin batetik behera dituztenentzat.', req: ['Alokairu-kontratua zure izenean', 'Etxebizitza ohiko bizilekua izatea', 'Diru-sarreren muga ez gainditzea'], docs: ['Alokairu-kontratua', 'Errolda-ziurtagiria', 'Diru-sarreren egiaztagiria'], when: 'Urte osoan eska daiteke (adibidea)' },
    { t: 'Ayuda al alquiler', d: 'Ayuda mensual para pagar la renta de la vivienda, para quienes tienen ingresos por debajo de cierto límite.', req: ['Contrato de alquiler a tu nombre', 'Que sea tu vivienda habitual', 'No superar el límite de ingresos'], docs: ['Contrato de alquiler', 'Certificado de empadronamiento', 'Justificante de ingresos'], when: 'Se puede pedir todo el año (ejemplo)' }),
  A('emantzipazioa', 'key', 't-blue', { gaztea: 88 }, ['alokairua'],
    { t: 'Emantzipaziorako laguntza gazteentzat', d: 'Gazteek etxebizitza propioa izan dezaten laguntzeko hileko diru-laguntza.', req: ['18 eta 35 urte artean izatea', 'Alokairu-kontratua izatea', 'Diru-sarrerak izatea, muga baten azpitik'], docs: ['NANa', 'Alokairu-kontratua', 'Lan-kontratua edo nominak'], when: 'Deialdi irekia (adibidea)' },
    { t: 'Ayuda a la emancipación juvenil', d: 'Ayuda mensual para que las personas jóvenes puedan tener su propia vivienda.', req: ['Tener entre 18 y 35 años', 'Tener contrato de alquiler', 'Tener ingresos por debajo de un límite'], docs: ['DNI', 'Contrato de alquiler', 'Contrato de trabajo o nóminas'], when: 'Convocatoria abierta (ejemplo)' }),
  A('dirusarrerak', 'euro', 't-cyan', { familia: 84, langabea: 78, adinekoa: 60 }, ['dirusarrera', 'umeak'],
    { t: 'Diru-sarrerak bermatzeko laguntza', d: 'Oinarrizko beharrak estaltzeko hileko prestazioa, diru-sarrera nahikorik ez dutenentzat.', req: ['Gutxieneko denbora bat erroldatuta egotea', 'Diru-sarrerak eta ondarea muga baten azpitik'], docs: ['Familia-unitatearen datuak', 'Banku-mugimenduak', 'Errolda-ziurtagiria'], when: 'Urte osoan (adibidea)' },
    { t: 'Ayuda de garantía de ingresos', d: 'Prestación mensual para cubrir necesidades básicas cuando no hay ingresos suficientes.', req: ['Llevar un tiempo mínimo empadronado/a', 'Ingresos y patrimonio por debajo de un límite'], docs: ['Datos de la unidad familiar', 'Movimientos bancarios', 'Certificado de empadronamiento'], when: 'Todo el año (ejemplo)' }),
  A('familia', 'baby', 't-green', { familia: 92 }, ['umeak'],
    { t: 'Seme-alabengatiko laguntza', d: 'Seme-alabak dituzten familientzako aldizkako diru-laguntza.', req: ['Seme-alaba adingabeak izatea', 'Familia-unitatearen diru-sarrerak muga baten azpitik'], docs: ['Familia-liburua', 'Diru-sarreren egiaztagiria'], when: 'Urteko deialdia (adibidea)' },
    { t: 'Ayuda por hijos e hijas', d: 'Ayuda económica periódica para familias con hijos e hijas.', req: ['Tener hijos/as menores de edad', 'Ingresos familiares por debajo de un límite'], docs: ['Libro de familia', 'Justificante de ingresos'], when: 'Convocatoria anual (ejemplo)' }),
  A('langabezia', 'briefcase', 't-blue', { langabea: 95 }, [],
    { t: 'Langabezia-prestazioa', d: 'Lana galdu ondoren, aurretik kotizatutako denboraren araberako hileko prestazioa.', req: ['Lana zure borondatez kanpo galtzea', 'Gutxieneko denbora kotizatuta izatea', 'Enplegu-eskatzaile gisa izena ematea'], docs: ['Enpresaren ziurtagiria', 'NANa', 'Banku-kontuaren datuak'], when: 'Lana galdu eta 15 lanegun barru (adibidea)' },
    { t: 'Prestación por desempleo', d: 'Prestación mensual tras perder el empleo, según el tiempo cotizado.', req: ['Perder el empleo de forma involuntaria', 'Tener un mínimo de tiempo cotizado', 'Inscribirse como demandante de empleo'], docs: ['Certificado de empresa', 'DNI', 'Datos de la cuenta bancaria'], when: 'En los 15 días hábiles tras perder el empleo (ejemplo)' }),
  A('etxezetxe', 'heart', 't-green', { adinekoa: 93 }, ['mendekotasuna'],
    { t: 'Etxez etxeko laguntza-zerbitzua', d: 'Profesional batek etxean laguntzen du eguneroko zereginetan: higienea, otorduak, etxeko lanak.', req: ['Autonomia mugatua izatea', 'Gizarte-zerbitzuen balorazioa'], docs: ['Osasun-txostena', 'Diru-sarreren egiaztagiria'], when: 'Urte osoan (adibidea)' },
    { t: 'Servicio de ayuda a domicilio', d: 'Una persona profesional ayuda en casa con las tareas diarias: higiene, comidas, tareas domésticas.', req: ['Tener autonomía limitada', 'Valoración de servicios sociales'], docs: ['Informe de salud', 'Justificante de ingresos'], when: 'Todo el año (ejemplo)' }),
  A('telelaguntza', 'bellRing', 't-cyan', { adinekoa: 89 }, ['mendekotasuna'],
    { t: 'Telelaguntza-zerbitzua', d: 'Botoi bat sakatuta, eguneko 24 orduetan arreta jasotzeko zerbitzua.', req: ['Bakarrik edo arrisku-egoeran bizitzea'], docs: ['Eskaera-orria', 'Errolda-ziurtagiria'], when: 'Urte osoan (adibidea)' },
    { t: 'Servicio de teleasistencia', d: 'Servicio de atención 24 horas pulsando un botón.', req: ['Vivir sola/o o en situación de riesgo'], docs: ['Formulario de solicitud', 'Certificado de empadronamiento'], when: 'Todo el año (ejemplo)' }),
  A('energia', 'zap', 't-teal', { familia: 82, adinekoa: 74, langabea: 70 }, ['dirusarrera'],
    { t: 'Energia-fakturarako laguntza', d: 'Argindarraren edo berogailuaren fakturan deskontua, egoera zaurgarrian daudenentzat.', req: ['Fakturaren titularra izatea', 'Diru-sarrerak muga baten azpitik'], docs: ['Azken faktura', 'Diru-sarreren egiaztagiria'], when: 'Urte osoan (adibidea)' },
    { t: 'Ayuda para la factura energética', d: 'Descuento en la factura de luz o calefacción para hogares en situación vulnerable.', req: ['Ser titular de la factura', 'Ingresos por debajo de un límite'], docs: ['Última factura', 'Justificante de ingresos'], when: 'Todo el año (ejemplo)' }),
  A('prestakuntza', 'grad', 't-blue', { langabea: 88, gaztea: 72 }, [],
    { t: 'Doako prestakuntza enplegurako', d: 'Lana aurkitzeko edo hobetzeko ikastaro ofizial doakoak.', req: ['Enplegu-eskatzaile gisa izena emanda egotea (askotan)'], docs: ['NANa'], when: 'Deialdi irekiak (adibidea)' },
    { t: 'Formación gratuita para el empleo', d: 'Cursos oficiales gratuitos para encontrar o mejorar el empleo.', req: ['Estar inscrito/a como demandante de empleo (a menudo)'], docs: ['DNI'], when: 'Convocatorias abiertas (ejemplo)' }),
  A('garraioa', 'route', 't-green', { gaztea: 70, adinekoa: 80 }, [],
    { t: 'Garraio publikoko hobaria', d: 'Autobusean eta trenean deskontuak gazteentzat eta adinekoentzat.', req: ['Adin-tarte jakin batean egotea'], docs: ['NANa', 'Argazkia'], when: 'Urte osoan (adibidea)' },
    { t: 'Bonificación del transporte público', d: 'Descuentos en autobús y tren para jóvenes y personas mayores.', req: ['Estar en determinada franja de edad'], docs: ['DNI', 'Fotografía'], when: 'Todo el año (ejemplo)' })
];

/* Cartas ficticias. {DATE} se sustituye por una fecha calculada respecto a hoy. */
export const LETTERS = [
  { id: 'errekerimendua', icon: 'alert', tint: 't-amber', deadline: { workdays: 10 },
    eu: { name: 'Errekerimendua: dokumentu bat falta da', org: 'ADMINISTRAZIO PUBLIKOA', unit: 'Prozeduren Kudeaketarako Zerbitzua', ref: 'Erreg. zk.: 2026/004417-B · Jakinarazpen elektronikoa', title: 'JAKINARAZPENA: ESKABIDEA ZUZENTZEKO ERREKERIMENDUA', stamp: 'JASOTA',
      p: ['39/2015 Legearen 68.1 artikuluan xedatutakoaren arabera, eta aurkeztutako eskabidea eta harekin batera doan dokumentazioa aztertu ondoren, egiaztatu da <mark>ez dela behar bezala justifikatu</mark> indarreko araudiak ezarritako baldintzetako bat betetzen dela.',
        'Horren ondorioz, <mark>hamar egun balioduneko epea</mark> ematen zaizu, jakinarazpen hau jaso eta biharamunetik aurrera zenbatuta, <mark>bizileku-egiaztagiria aurkez dezazun</mark>, erroldako datuekin bat datorrena.',
        'Era berean, ohartarazten zaizu adierazitako epean errekerimendua bete ezean <mark>eskabidean atzera egin duzula ulertuko dela</mark>, aldez aurretik horri buruzko ebazpena emanda, aipatutako legearen 21. artikuluan xedatutakoarekin bat etorriz.',
        'Errekerimendu honek ez du bide administratiboa amaitzen, eta, beraz, ezin izango da errekurtsorik jarri haren aurka, interesdunek egokitzat jotzen dituzten alegazioak aurkezteko duten eskubidea alde batera utzi gabe.'],
      means: 'Zure eskaerari dokumentu bat falta zaio: errolda-ziurtagiria.',
      todo: ['Eskatu errolda-ziurtagiria zure udalean (askotan online egin daiteke).', 'Bidali eskaera egin zenuen leku berera.', 'Gorde bidali izanaren frogagiria.'],
      risk: 'Epean bidaltzen ez baduzu, eskaera artxibatu egingo litzateke: atzera egin duzula ulertuko litzateke.',
      gloss: [['Errekerimendua', 'Zerbait zuzentzeko edo osatzeko eskaera ofiziala.'], ['Egun baliodunak', 'Lanegunak: larunbatak, igandeak eta jaiegunak ez dira zenbatzen.'], ['Atzera egitea', 'Zure eskaerari uko egin diozula ulertzea.'], ['Ez du bide administratiboa amaitzen', 'Oraindik ez da behin betiko erabakia.']] },
    es: { name: 'Requerimiento: falta un documento', org: 'ADMINISTRACIÓN PÚBLICA', unit: 'Servicio de Gestión de Procedimientos', ref: 'N.º reg.: 2026/004417-B · Notificación electrónica', title: 'NOTIFICACIÓN: REQUERIMIENTO DE SUBSANACIÓN DE LA SOLICITUD', stamp: 'RECIBIDO',
      p: ['De conformidad con el artículo 68.1 de la Ley 39/2015, una vez examinada la solicitud presentada y la documentación que la acompaña, se ha constatado que <mark>no ha quedado debidamente acreditado</mark> el cumplimiento de uno de los requisitos exigidos por la normativa vigente.',
        'En consecuencia, se le concede un <mark>plazo de diez días hábiles</mark>, a contar desde el día siguiente a la recepción de la presente, <mark>para que aporte certificado de empadronamiento</mark> coincidente con los datos del padrón.',
        'Asimismo, se le advierte de que, de no atender el requerimiento en dicho plazo, <mark>se le tendrá por desistido de su solicitud</mark>, previa resolución dictada al efecto, conforme al artículo 21 de la citada ley.',
        'El presente requerimiento no pone fin a la vía administrativa, por lo que no cabe recurso contra el mismo, sin perjuicio del derecho de las personas interesadas a formular las alegaciones que estimen oportunas.'],
      means: 'A tu solicitud le falta un documento: el certificado de empadronamiento.',
      todo: ['Pide el certificado de empadronamiento en tu ayuntamiento (a menudo se puede online).', 'Envíalo al mismo lugar donde hiciste la solicitud.', 'Guarda el justificante de envío.'],
      risk: 'Si no lo envías a tiempo, la solicitud se archivaría: se entendería que desistes.',
      gloss: [['Requerimiento', 'Petición oficial para corregir o completar algo.'], ['Días hábiles', 'Días laborables: no cuentan sábados, domingos ni festivos.'], ['Desistimiento', 'Entender que renuncias a tu solicitud.'], ['No pone fin a la vía administrativa', 'Todavía no es la decisión definitiva.']] } },
  { id: 'tasa', icon: 'euro', tint: 't-blue', deadline: { months: 1 },
    eu: { name: 'Ordainketa: hondakinak biltzeko tasa', org: 'ADMINISTRAZIO PUBLIKOA', unit: 'Diru-bilketa Zerbitzua', ref: 'Likidazio zk.: 2026/LQ-88213 · Ohiko posta', title: 'LIKIDAZIOAREN JAKINARAZPENA · HONDAKINAK BILTZEKO TASA', stamp: 'JASOTA',
      p: ['Indarreko ordenantza fiskalean xedatutakoarekin bat etorriz, jakinarazten zaizu 2026ko ekitaldiko hondakinak biltzeko tasaren likidazioa egin dela, zure izenean erregistratutako etxebizitzari dagokiona. <mark>Zenbatekoa: 84,60 euro.</mark>',
        'Zor hori <mark>borondatezko aldian ordaindu</mark> beharko da, jakinarazpen hau jaso eta <mark>hurrengo hilabeteko egun bera arte</mark>, edo, egun hori baliodun ez bada, hurrengo lehen egun baliodunera arte.',
        'Borondatezko aldian ordaindu ezean, premiamendu-aldia hasiko da, eta zorrari dagozkion <mark>errekarguak, berandutze-interesak</mark> eta, hala badagokio, kostuak eskatuko dira.',
        'Likidazio honen aurka <mark>berraztertzeko errekurtsoa</mark> aurkez daiteke, hilabeteko epean, jakinarazpena jaso eta biharamunetik aurrera.'],
      means: 'Etxebizitzaren zabor-bilketaren tasa ordaindu behar duzu: 84,60 €.',
      todo: ['Ordaindu 84,60 € epea amaitu aurretik (bankuan edo online).', 'Ados ez bazaude, hilabete duzu erreklamatzeko (berraztertzeko errekurtsoa).', 'Gorde ordainagiria.'],
      risk: 'Epez kanpo ordainduz gero, errekarguak eta interesak gehituko lirateke.',
      gloss: [['Likidazioa', 'Zenbat ordaindu behar duzun kalkulatzea.'], ['Borondatezko aldia', 'Errekargurik gabe ordaintzeko epea.'], ['Premiamendu-aldia', 'Zorra modu behartuan kobratzeko fasea, errekarguekin.'], ['Berraztertzeko errekurtsoa', 'Erabakia aldatzeko, erakunde berari egiten zaion erreklamazioa.']] },
    es: { name: 'Pago: tasa de recogida de residuos', org: 'ADMINISTRACIÓN PÚBLICA', unit: 'Servicio de Recaudación', ref: 'N.º liquidación: 2026/LQ-88213 · Correo ordinario', title: 'NOTIFICACIÓN DE LIQUIDACIÓN · TASA DE RECOGIDA DE RESIDUOS', stamp: 'RECIBIDO',
      p: ['De conformidad con lo dispuesto en la ordenanza fiscal vigente, se le notifica la liquidación de la tasa de recogida de residuos correspondiente al ejercicio 2026, relativa a la vivienda registrada a su nombre. <mark>Importe: 84,60 euros.</mark>',
        'Dicha deuda deberá abonarse <mark>en periodo voluntario</mark> hasta <mark>el mismo día del mes siguiente</mark> al de la recepción de la presente notificación o, si este no fuera hábil, hasta el inmediato hábil siguiente.',
        'En caso de no efectuarse el pago en periodo voluntario, se iniciará el periodo ejecutivo y se exigirán los <mark>recargos, intereses de demora</mark> y, en su caso, costas que correspondan.',
        'Contra la presente liquidación podrá interponerse <mark>recurso de reposición</mark> en el plazo de un mes a contar desde el día siguiente al de su notificación.'],
      means: 'Tienes que pagar la tasa de basuras de tu vivienda: 84,60 €.',
      todo: ['Paga 84,60 € antes de que acabe el plazo (en el banco u online).', 'Si no estás de acuerdo, tienes un mes para reclamar (recurso de reposición).', 'Guarda el justificante de pago.'],
      risk: 'Si pagas fuera de plazo, se añadirían recargos e intereses.',
      gloss: [['Liquidación', 'Cálculo de cuánto tienes que pagar.'], ['Periodo voluntario', 'Plazo para pagar sin recargos.'], ['Periodo ejecutivo', 'Fase de cobro forzoso, con recargos.'], ['Recurso de reposición', 'Reclamación ante el mismo organismo para que cambie su decisión.']] } },
  { id: 'zitazioa', icon: 'calendar', tint: 't-green', deadline: { workdays: 6, appointment: true },
    eu: { name: 'Zitazioa: jarraipen-elkarrizketa', org: 'ADMINISTRAZIO PUBLIKOA', unit: 'Gizarte Zerbitzuak', ref: 'Espediente zk.: GZ-2026-1187 · Jakinarazpen elektronikoa', title: 'ZITAZIOA: JARRAIPEN-ELKARRIZKETA', stamp: 'JASOTA',
      p: ['Tramitazioan dagoen espedientea ebazteko, interesduna jarraipen-elkarrizketa batera zitatzen da: <mark>{DATE}, 10:00etan</mark>, zerbitzuaren bulego nagusian.',
        'Bertaratzean, <mark>nortasun-agiri baliodun bat</mark> eta <mark>azken hiru hilabeteetako diru-sarrerak</mark> egiaztatzen dituen dokumentazioa aurkeztu beharko dira.',
        'Adierazitako egunean agertzerik ez badago, <mark>gutxienez 48 ordu lehenago jakinarazi</mark> beharko da, beste data bat emateko. Arrazoi justifikaturik gabe ez agertzeak espedientearen tramitazioa geldiaraz dezake.'],
      means: 'Gizarte-zerbitzuek elkarrizketa batera deitu zaituzte, zure espedientea aurrera eramateko.',
      todo: ['Joan {DATE} egunean, 10:00etan.', 'Eraman NANa eta azken 3 hilabeteetako diru-sarreren agiriak.', 'Ezin baduzu joan, abisatu 48 ordu lehenago.'],
      risk: 'Abisatu gabe joaten ez bazara, zure espedientea geldirik gera liteke.',
      gloss: [['Zitatu', 'Toki eta une jakin batera joateko deitu.'], ['Espedientea', 'Zure eskaeraren dokumentu eta urrats guztiak.'], ['Ebatzi', 'Behin betiko erabakia hartu.']] },
    es: { name: 'Citación: entrevista de seguimiento', org: 'ADMINISTRACIÓN PÚBLICA', unit: 'Servicios Sociales', ref: 'N.º expediente: GZ-2026-1187 · Notificación electrónica', title: 'CITACIÓN: ENTREVISTA DE SEGUIMIENTO', stamp: 'RECIBIDO',
      p: ['A efectos de resolver el expediente en tramitación, se cita a la persona interesada a una entrevista de seguimiento el <mark>{DATE}, a las 10:00</mark>, en la oficina principal del servicio.',
        'En la comparecencia deberá aportar <mark>documento de identidad en vigor</mark> y documentación acreditativa de los <mark>ingresos de los tres últimos meses</mark>.',
        'En caso de no poder comparecer en la fecha indicada, deberá <mark>comunicarlo con una antelación mínima de 48 horas</mark> a fin de asignar nueva fecha. La incomparecencia injustificada podrá paralizar la tramitación del expediente.'],
      means: 'Servicios Sociales te cita a una entrevista para avanzar con tu expediente.',
      todo: ['Acude el {DATE}, a las 10:00.', 'Lleva tu DNI y los justificantes de ingresos de los últimos 3 meses.', 'Si no puedes ir, avisa con 48 horas de antelación.'],
      risk: 'Si no acudes sin avisar, tu expediente podría quedar paralizado.',
      gloss: [['Citar', 'Convocar a un lugar y hora concretos.'], ['Expediente', 'Conjunto de documentos y pasos de tu solicitud.'], ['Resolver', 'Tomar la decisión definitiva.']] } }
];

export const BOOK_SERVICES = [
  { id: 'enplegua', icon: 'briefcase', tint: 't-blue', eu: 'Enplegurako orientazioa', es: 'Orientación para el empleo' },
  { id: 'gizarte', icon: 'users', tint: 't-teal', eu: 'Gizarte-zerbitzuak', es: 'Servicios sociales' },
  { id: 'etxebizitza', icon: 'home', tint: 't-cyan', eu: 'Etxebizitza-bulegoa', es: 'Oficina de vivienda' },
  { id: 'herritarrak', icon: 'building', tint: 't-green', eu: 'Herritarren arreta', es: 'Atención ciudadana' },
  { id: 'nan', icon: 'fingerprint', tint: 't-blue', eu: 'NANa berritzea', es: 'Renovación del DNI' }
];
export const OFFICES = [
  { id: 'nagusia', eu: 'Zerbitzu-gune nagusia', es: 'Centro de servicios principal', d: { eu: 'Erdialdea · fikziozkoa', es: 'Centro · ficticio' } },
  { id: 'auzoa', eu: 'Auzoko bulegoa', es: 'Oficina de barrio', d: { eu: 'Iparraldeko auzoa · fikziozkoa', es: 'Barrio norte · ficticio' } }
];
export const MODES = [
  { id: 'aurrez', icon: 'building', eu: 'Aurrez aurre', es: 'Presencial' },
  { id: 'bideo', icon: 'video', eu: 'Bideodeia', es: 'Videollamada' },
  { id: 'tel', icon: 'phone', eu: 'Telefonoz', es: 'Por teléfono' }
];

/* Pasos de los trámites en seguimiento */
export const STEPS = {
  laguntza: [{ eu: 'Aurkeztuta', es: 'Presentada' }, { eu: 'Jasota', es: 'Recibida' }, { eu: 'Aztertzen', es: 'En revisión' }, { eu: 'Ebazpena', es: 'Resolución' }, { eu: 'Ordainketa', es: 'Pago' }],
  hitzordua: [{ eu: 'Eskatuta', es: 'Solicitada' }, { eu: 'Baieztatuta', es: 'Confirmada' }, { eu: 'Bulegoan', es: 'En la oficina' }, { eu: 'Amaituta', es: 'Finalizada' }],
  ziurtagiria: [{ eu: 'Eskatuta', es: 'Solicitado' }, { eu: 'Prestatzen', es: 'En preparación' }, { eu: 'Eskuragarri', es: 'Disponible' }],
  langabezia: [{ eu: 'Prestatzen', es: 'Preparando' }, { eu: 'Izena emanda', es: 'Inscrita' }, { eu: 'Eskaera bidalita', es: 'Solicitud enviada' }, { eu: 'Ebazpena', es: 'Resolución' }]
};

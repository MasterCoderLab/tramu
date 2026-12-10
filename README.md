# TRAMU · Prototipo interaktiboa / Prototipo interactivo

**Tramite guztiak, aplikazio bakarrean · Todos los trámites, en una sola aplicación**

TRAMU herritarren eta administrazioen arteko zubia da: zure hitzekin esaten duzu zer behar duzun, eta aplikazioak zer tramite egin, zer dokumentu prestatu eta zein den hurrengo urratsa erakusten dizu.

TRAMU es el puente entre la ciudadanía y las administraciones: dices con tus palabras lo que necesitas y la aplicación te muestra qué trámite hacer, qué documentos preparar y cuál es el siguiente paso.

> ⚠️ **Proiektu kontzeptuala / Proyecto conceptual.** Demo honek datu fikziozkoak erabiltzen ditu: ez du benetako tramiterik egiten, ez du datu pertsonalik eskatzen eta ez dago inongo administraziorekin konektatuta. Laguntzailearen erantzunak simulatuak dira.
> Esta demo usa datos ficticios: no realiza trámites reales, no pide datos personales y no está conectada con ninguna administración. Las respuestas del asistente son simuladas.

## Edukia / Contenido

- Ongietorri-orria: hizkuntza-hautatzailea (euskara / castellano), bideo promozionala eta demoa.
- Demo interaktiboa: Enplegua, Laguntzak, Etxebizitza, Hitzorduak, Dokumentuak, Abisuak, Tramiteen jarraipena eta laguntzaile adimendun simulatua.
- Hiru kasu osoak: langabezia, laguntza publikoak eta administrazio-gutunen interpretazioa.
- Bideoak: `bideoak/TRAMU_Euskara.mp4` eta `bideoak/TRAMU_Castellano.mp4` (90 s, Full HD, azpitituluekin).

Página estática (HTML, CSS y JavaScript sin dependencias). Se puede abrir con cualquier servidor estático:

```bash
python3 -m http.server 8000   # y abrir http://localhost:8000
```

Las rutas de los vídeos y la URL pública se configuran en `config.js`.

## Kredituak / Créditos

- Logotipoa, gidoia, animazioa eta musika: TRAMU proiektua. / Logotipo, guion, animación y música: proyecto TRAMU.
- Tipografía [Figtree](https://github.com/erikdkennedy/figtree) — SIL Open Font License 1.1 (`assets/fonts/FIGTREE-LICENSE.txt`).
- Iconos [Lucide](https://lucide.dev) — licencia ISC.
- Voz del vídeo en euskera: Antton (HiTZ Zentroa – Aholab), CC BY 4.0, sintetizada con [Piper](https://github.com/OHF-Voice/piper1-gpl).
- Voz del vídeo en castellano: Davefx (modelo Piper `es_ES-davefx-medium`, conjunto de datos CC0).
- Todas las personas, empresas, ofertas, ayudas y cartas que aparecen son ficticias.

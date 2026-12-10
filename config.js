/* TRAMU · configuración editable sin tocar el código.
   - videos: rutas o URLs completas de los vídeos (pueden apuntar a YouTube/Vimeo/otro hosting si se prefiere).
   - publicUrl: URL pública definitiva (la usa la pantalla «Compartir» y el generador de QR).
   - qr: imagen del QR que se muestra en escritorio (vacío = no se muestra). */
window.TRAMU_CONFIG = {
  videos: {
    eu: { src: 'bideoak/TRAMU_Euskara.mp4', poster: 'bideoak/poster_eu.jpg', srt: 'bideoak/TRAMU_Euskara.srt' },
    es: { src: 'bideoak/TRAMU_Castellano.mp4', poster: 'bideoak/poster_es.jpg', srt: 'bideoak/TRAMU_Castellano.srt' }
  },
  publicUrl: 'https://mastercoderlab.github.io/tramu/',
  qr: 'assets/TRAMU_QR.svg'
};

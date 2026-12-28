// 1. Registrar Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(() => console.log('PWA lista para usar offline'))
    .catch((err) => console.error('Error:', err));
}

// 2. Datos de cada sigla de la medalla
const significados = {
  PAX: {
    titulo: 'PAX',
    latin: 'Pax (Paz)',
    desc: 'Es el lema de la Orden Benedictina. Representa la paz de Cristo que el creyente busca mantener en medio de las pruebas y tentaciones.'
  },
  CSPB: {
    titulo: 'C. S. P. B.',
    latin: 'Crux Sancti Patris Benedicti',
    desc: 'Cruz del Santo Padre Benito. Se ubica en las cuatro esquinas interiores alrededor de la cruz principal.'
  },
  CSSML: {
    titulo: 'C. S. S. M. L.',
    latin: 'Crux Sacra Sit Mihi Lux',
    desc: 'Que la Santa Cruz sea mi luz. Recorre el palo vertical de la cruz.'
  },
  NDSMD: {
    titulo: 'N. D. S. M. D.',
    latin: 'Non Draco Sit Mihi Dux',
    desc: 'Que el demonio (dragón) no sea mi guía. Recorre el brazo horizontal de la cruz.'
  },
  VRSNSMV: {
    titulo: 'V. R. S. N. S. M. V.',
    latin: 'Vade Retro Satana! Nunquam Suade Mihi Vana',
    desc: '¡Aléjate, Satanás! Nunca me aconsejes cosas vanas. Es la primera parte del borde derecho.'
  },
  SMQLIVB: {
    titulo: 'S. M. Q. L. I. V. B.',
    latin: 'Sunt Mala Quae Libas. Ipse Venena Bibas',
    desc: 'Es malo lo que me ofreces. Bebe tú mismo tu propio veneno. Cierra la oración en el borde izquierdo.'
  }
};

// 3. Interacción con los hotspots
const infoSigla = document.getElementById('infoSigla');
const infoLatin = document.getElementById('infoLatin');
const infoDesc = document.getElementById('infoDesc');

document.querySelectorAll('.hotspot').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = significados[btn.dataset.key];
    if (!data) return;
    infoSigla.textContent = data.titulo;
    infoLatin.textContent = data.latin;
    infoDesc.textContent = data.desc;
  });
});

// 4. Control de música de fondo
const bgMusic = document.getElementById('bgMusic');
const btnAudio = document.getElementById('btnAudio');
let isPlaying = false;

bgMusic.volume = 0.4; // Volumen suave al 40%

btnAudio.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    btnAudio.textContent = '🔇';
    isPlaying = false;
  } else {
    bgMusic.play().then(() => {
      btnAudio.textContent = '🔊';
      isPlaying = true;
    }).catch(err => console.log('No se pudo reproducir el audio:', err));
  }
});

// 5. Botón de instalación PWA
let deferredPrompt;
const btnInstalar = document.getElementById('btnInstalar');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  btnInstalar.style.display = 'inline-block';
});

btnInstalar.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    btnInstalar.style.display = 'none';
  }
});
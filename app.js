// 1. Registrar Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(() => console.log('PWA lista para usar offline'))
    .catch((err) => console.error('Error SW:', err));
}

// 2. Significados de las siglas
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
    desc: '¡Aléjate, Satanás! Nunca me aconsejes cosas vanas. Recorre el borde derecho de la medalla.'
  },
  SMQLIVB: {
    titulo: 'S. M. Q. L. I. V. B.',
    latin: 'Sunt Mala Quae Libas. Ipse Venena Bibas',
    desc: 'Es malo lo que me ofreces. Bebe tú mismo tu propio veneno. Cierra la oración en el borde izquierdo.'
  }
};

// 3. Elementos del DOM
const infoPanel = document.getElementById('infoPanel');
const infoSigla = document.getElementById('infoSigla');
const infoLatin = document.getElementById('infoLatin');
const infoDesc = document.getElementById('infoDesc');
const medallaCard = document.getElementById('medallaCard');
const btnFlip = document.getElementById('btnFlip');
const btnFlipText = document.getElementById('btnFlipText');

function actualizarPanel(titulo, latin, desc) {
  infoPanel.style.opacity = '0';
  setTimeout(() => {
    infoSigla.textContent = titulo;
    infoLatin.textContent = latin;
    infoDesc.textContent = desc;
    infoPanel.style.opacity = '1';
  }, 180);
}

// 4. Giro de la medalla y biografía
let isFlipped = false;

btnFlip.addEventListener('click', () => {
  isFlipped = !isFlipped;
  medallaCard.classList.toggle('is-flipped', isFlipped);

  if (isFlipped) {
    btnFlipText.textContent = 'Ver la Cruz';
    actualizarPanel(
      'San Benito de Nursia (480 – 547)',
      'Patriarca del monacato occidental y Patrono de Europa',
      'Nacido en Nursia, Italia, se retiró muy joven a una cueva en Subiaco para dedicarse a la oración y al silencio. Más tarde fundó el monasterio de Montecassino y escribió la famosa "Regla de San Benito", resumida en el lema Ora et Labora (reza y trabaja). Su vida se caracterizó por la humildad, la hospitalidad y una profunda fe frente a la adversidad.'
    );
  } else {
    btnFlipText.textContent = 'Ver a San Benito';
    actualizarPanel(
      'Tocá las letras de la medalla',
      '',
      'Presioná directamente sobre las letras de la cruz o el borde para conocer su significado en latín y español.'
    );
  }
});

// 5. Clic en las zonas de las letras
document.querySelectorAll('.zone').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = significados[btn.dataset.key];
    if (!data) return;
    actualizarPanel(data.titulo, data.latin, data.desc);
  });
});

// 6. Control de música con íconos SVG
const bgMusic = document.getElementById('bgMusic');
const btnAudio = document.getElementById('btnAudio');
const iconAudio = document.getElementById('iconAudio');
let isPlaying = false;

const svgMuted = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
const svgPlaying = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`;

bgMusic.volume = 0.4;

btnAudio.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    iconAudio.innerHTML = svgMuted;
    isPlaying = false;
  } else {
    bgMusic.play().then(() => {
      iconAudio.innerHTML = svgPlaying;
      isPlaying = true;
    }).catch(err => console.log('No se pudo reproducir el audio:', err));
  }
});

// 7. Botón de instalación PWA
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

// 8. Pestañas Medalla / Oraciones
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.remove('hidden');
  });
});

// 9. Lista de oraciones (agregá acá todas las que quieras)
const oraciones = [
  {
    titulo: 'Oración de la Medalla',
    texto: `La Santa Cruz sea mi luz; no sea el demonio mi guía.
¡Apártate, Satanás! No me sugieras cosas vanas;
es malo lo que me ofreces, bebe tú mismo tu propio veneno.

En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.`
  },
  {
    titulo: 'Oración a San Benito',
    texto: `Santísimo confesor del Señor, Padre y jefe de los monjes,
intercede por nuestra santidad, por nuestra salud del alma, cuerpo y mente.
Destierra de nuestra vida, de nuestra casa y de nuestro trabajo
toda asechanza del maligno espíritu.

Líbranos de todo mal y danos tu santa bendición. Amén.`
  },
  {
    titulo: 'Oración de protección (Ora et Labora)',
    texto: `Oh glorioso San Benito, modelo de vida entregada a la oración y al trabajo,
enséñanos a buscar siempre la paz de Cristo en medio de las dificultades diarias.
Guarda nuestros pensamientos, palabras y obras bajo el amparo de la Santa Cruz.
Por Jesucristo nuestro Señor. Amén.`
  }
];

const oracionesList = document.getElementById('oracionesList');
oraciones.forEach(o => {
  const details = document.createElement('details');
  details.className = 'oracion-item';
  details.innerHTML = `
    <summary>${o.titulo}</summary>
    <div class="oracion-body">${o.texto}</div>
  `;
  oracionesList.appendChild(details);
});
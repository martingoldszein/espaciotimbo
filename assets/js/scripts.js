/* ═══════════════════════════════════════════════════════════════
   ESPACIO TIMBÓ · scripts.js
   Versión unificada y ordenada
   ═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   1. DATOS · TALLERES Y EVENTOS
   ═══════════════════════════════════════════════════════════════ */
const TALLERES_EVENTOS = [

 /*  {
    tipo: "experiencia",
    titulo: "PAISAJISMO CON PLANTAS NATIVAS",
    desc: "¿Cómo podemos crear jardines y paisajes más vivos, diversos y conectados con nuestro territorio? Te invitamos a compartir una charla con Alejandro Fuster, paisajista y técnico forestal de Colonia, para acercarnos al mundo de las plantas nativas y sus posibilidades en el diseño del paisaje. Una oportunidad para aprender, intercambiar conocimientos y descubrir cómo las especies de nuestro territorio pueden convertirse en protagonistas de jardines que atraigan vida, biodiversidad y belleza. ",
    fecha: "Viernes 25 de Septiembre",
    hora: "17:00 hs — 18:00 hs",
    duracion: "1",
    cupos: "0",
    precio: "",
    precio_nota: "Entrada libre ",
    badge: "nuevo",
    agotado: false,
    linkURL: "https://www.instagram.com/p/DagfVcWlZD7/?img_index=1",
    imagen: "../assets/images/paisajismo.jpg",
    whatsapp: true
  }


  ,
  {
    tipo: "taller",
    titulo: "Bioconstrucción Natural",
    desc: "Aprendemos técnicas de construcción con barro, paja y materiales del entorno. Trabajamos directamente en una estructura del espacio. Apto para todo público, sin experiencia previa.",
    fecha: "5 y 6 de julio, 2025",
    hora: "9:00 – 16:00 hs",
    duracion: "2 días",
    cupos: 8,
    precio: "$ 2.000",
    precio_nota: "por persona · fin de semana completo",
    badge: null,
    agotado: false,
    imagen: "../assets/images/exposicion.jpg",
    whatsapp: true
  },
   Descomentá y editá estos talleres cuando quieras mostrarlos:*/
];

/* ═══════════════════════════════════════════════════════════════
   2. CONFIGURACIÓN iCAL (Airbnb)
   ═══════════════════════════════════════════════════════════════ */
const OCUPADOS_ICAL = {
  yurta1: [],
  yurta2: []
};
const ICAL_CARGADO = {
  yurta1: false,
  yurta2: false
};

/* ═══════════════════════════════════════════════════════════════
   3. DATOS · PRODUCTOS DEL CATÁLOGO
   ═══════════════════════════════════════════════════════════════ */
const PRODUCTOS_BASE = [
  {
    id: 1,
    nombre: 'Aceite de Cannabis',
    categoria: 'aceites',
    precio: 450,
    descripcion: 'Aceite macerado de caléndula, ideal para pieles sensibles y irritadas.',
    descripcionLarga: 'Aceite elaborado artesanalmente mediante maceración lenta de flores de caléndula y cannabis en aceite de oliva orgánico, durante al menos 40 días al sol.\n\nEs un aceite nutritivo y calmante, ideal para pieles sensibles, irritadas o con tendencia a la sequedad. Ayuda a reducir inflamaciones, calmar rojeces y promover la regeneración natural de la piel.\n\nModo de uso: aplicar unas gotas sobre la zona deseada con un suave masaje, hasta que se absorba por completo. Puede usarse en rostro, cuerpo y manos.\n\nIngredientes: aceite de oliva orgánico, flores de caléndula, flores de cannabis, vitamina E natural.\n\nContenido: 30 ml.',
    imagen: 'assets/images/productos/aceite-calendula.jpg',
    imagenes: [
      'assets/images/productos/aceite-calendula.jpg',
      'assets/images/productos/aceite-calendula-2.jpg',
      'assets/images/productos/aceite-calendula-3.jpg'
    ],
    stock: false
  },
  {
    id: 5,
    nombre: 'Pomada de Caléndula & Cannabis',
    categoria: 'pomadas',
    precio: 380,
    descripcion: 'Pomada cicatrizante con caléndula y propóleo, para heridas y rozaduras.',
    descripcionLarga: 'Pomada artesanal elaborada con cera de abejas, manteca de karité, aceite de caléndula y extracto de cannabis. Enriquecida con propóleo, conocido por sus propiedades antibacterianas y regeneradoras.\n\nEs un bálsamo protector y cicatrizante, ideal para heridas leves, rozaduras, piel agrietada, eccemas y picaduras de insectos. Su textura es densa pero se funde al contacto con la piel.\n\nModo de uso: aplicar una capa fina sobre la zona limpia y seca, 2 a 3 veces por día.\n\nIngredientes: cera de abejas, manteca de karité, aceite de oliva, caléndula, cannabis, propóleo, vitamina E.\n\nContenido: 50 g.',
    imagen: 'assets/images/productos/pomada-calendula.jpg',
    imagenes: [
      'assets/images/productos/pomada-calendula.jpg',
      'assets/images/productos/pomada-calendula-2.jpg',
      'assets/images/productos/pomada-calendula-3.jpg'
    ],
    stock: true
  },
  {
    id: 9,
    nombre: 'Jabón artesanal de Cannabis · Milenrama · Marcela',
    categoria: 'jabones',
    precio: 280,
    descripcion: 'Jabón artesanal con aceite de oliva y lavanda, suave y aromático.',
    descripcionLarga: 'Jabón elaborado por saponificación en frío, con aceite de oliva orgánico como base principal. Combina cannabis, milenrama y marcela, tres plantas con propiedades calmantes y regeneradoras para la piel.\n\nSu espuma es cremosa y suave, ideal para pieles sensibles o con tendencia a la irritación. El aroma es herbal y fresco, con un toque floral aportado por la milenrama.\n\nModo de uso: frotar entre las manos húmedas hasta obtener espuma, aplicar sobre la piel y enjuagar con abundante agua.\n\nIngredientes: aceite de oliva, aceite de coco, manteca de karité, cannabis, milenrama, marcela, aceites esenciales.\n\nContenido: 100 g.',
    imagen: 'assets/images/productos/jabon-lavanda.jpg',
    imagenes: [
      'assets/images/productos/jabon-lavanda.jpg',
      'assets/images/productos/jabon-lavanda-2.jpg',
      'assets/images/productos/jabon-lavanda-3.jpg'
    ],
    stock: true
  },
  {
    id: 13,
    nombre: 'Tintura de MBURUCUYÁ',
    categoria: 'tinturas',
    precio: 320,
    descripcion: 'Tintura madre de propóleo, antibacteriano y reforzador del sistema inmune.',
    descripcionLarga: 'Tintura madre de mburucuyá (passiflora), elaborada a partir de hojas y flores frescas maceradas en alcohol de cereal. Es conocida por sus propiedades ansiolíticas y sedantes suaves.\n\nAyuda a calmar estados de nerviosismo, ansiedad leve y dificultades para dormir. También se utiliza como relajante natural en momentos de estrés.\n\nModo de uso: 20 a 30 gotas, 2 o 3 veces por día, diluidas en agua o infusión. Consultar con un profesional antes de su uso en embarazo o lactancia.\n\nIngredientes: hojas y flores de mburucuyá, alcohol de cereal 60°, agua purificada.\n\nContenido: 30 ml.',
    imagen: 'assets/images/productos/tintura-mburucuya.jpg',
    imagenes: [
      'assets/images/productos/tintura-mburucuya-1.jpg',
      'assets/images/productos/tintura-mburucuya-2.jpg',
      'assets/images/productos/tintura-mburucuya-3.jpg'
    ],
    stock: true
  },
  {
    id: 14,
    nombre: 'Tintura de MILENRAMA',
    categoria: 'tinturas',
    precio: 350,
    descripcion: 'Tintura de equinácea para reforzar defensas.',
    descripcionLarga: 'Tintura madre de milenrama (achillea millefolium), elaborada con flores frescas maceradas en alcohol de cereal. Es una planta tradicionalmente utilizada por sus propiedades antiinflamatorias y digestivas.\n\nAyuda a regular el ciclo menstrual, aliviar cólicos y mejorar la digestión. También se usa como tónico circulatorio y para calmar inflamaciones internas.\n\nModo de uso: 20 a 30 gotas, 2 veces por día, diluidas en agua. Consultar con un profesional antes de su uso prolongado.\n\nIngredientes: flores de milenrama, alcohol de cereal 60°, agua purificada.\n\nContenido: 30 ml.',
    imagen: 'assets/images/productos/tintura-equipacea.jpg',
    imagenes: [
      'assets/images/productos/tintura-equipacea.jpg',
      'assets/images/productos/tintura-equipacea-2.jpg',
      'assets/images/productos/tintura-equipacea-3.jpg'
    ],
    stock: true
  },
  {
    id: 15,
    nombre: 'Tintura de ARTEMISIA',
    categoria: 'tinturas',
    precio: 310,
    descripcion: 'Tintura de ajo, antibiótico natural.',
    descripcionLarga: 'Tintura madre de artemisia (ajenjo), elaborada con hojas frescas maceradas en alcohol de cereal. Es una planta amarga con propiedades digestivas, antiparasitarias y tónicas del sistema digestivo.\n\nTradicionalmente utilizada para estimular el apetito, mejorar digestiones pesadas y como apoyo en procesos de limpieza intestinal.\n\nModo de uso: 15 a 20 gotas, 2 veces por día, diluidas en agua, preferentemente antes de las comidas. Consultar con un profesional antes de su uso.\n\nIngredientes: hojas de artemisia, alcohol de cereal 60°, agua purificada.\n\nContenido: 30 ml.',
    imagen: 'assets/images/productos/tintura-ajo.jpg',
    imagenes: [
      'assets/images/productos/tintura-ajo.jpg',
      'assets/images/productos/tintura-ajo-2.jpg',
      'assets/images/productos/tintura-ajo-3.jpg'
    ],
    stock: false
  },
  {
    id: 16,
    nombre: 'Sahúmo de Salvia',
    categoria: 'sahunos',
    precio: 250,
    descripcion: 'Sahúmo de salvia blanca para limpieza energética.',
    descripcionLarga: 'Sahúmo artesanal de salvia blanca, atado a mano con hilo de algodón. La salvia blanca es una planta tradicionalmente utilizada por pueblos originarios para la limpieza energética de espacios y personas.\n\nSu humo se utiliza para purificar ambientes, disipar energías densas y preparar el espacio para la meditación o el trabajo espiritual.\n\nModo de uso: encender un extremo, apagar la llama y dejar que el humo se disperse por el ambiente. Apagar sobre un recipiente resistente al calor.\n\nContenido: 1 atado de aproximadamente 10 cm de largo.',
    imagen: 'assets/images/productos/sahumo-salvia.jpg',
    imagenes: [
      'assets/images/productos/sahumo-salvia.jpg',
      'assets/images/productos/sahumo-salvia-2.jpg',
      'assets/images/productos/sahumo-salvia-3.jpg'
    ],
    stock: true
  },
  {
    id: 17,
    nombre: 'Sahúmo de Palo Santo',
    categoria: 'sahunos',
    precio: 300,
    descripcion: 'Palo Santo para aromaterapia y meditación.',
    descripcionLarga: 'Sahúmo elaborado con astillas de palo santo (bursera graveolens), recolectadas de árboles caídos naturalmente. Su aroma es dulce, amaderado y ligeramente cítrico.\n\nEs utilizado para limpiar energías, atraer buenas vibras y crear un ambiente sereno. Ideal para meditación, yoga o simplemente para perfumar el hogar.\n\nModo de uso: encender un extremo, apagar la llama y dejar que el humo se disperse. Apagar sobre un recipiente resistente al calor.\n\nContenido: 1 atado de aproximadamente 10 cm de largo.',
    imagen: 'assets/images/productos/sahumo-palo.jpg',
    imagenes: [
      'assets/images/productos/sahumo-palo.jpg',
      'assets/images/productos/sahumo-palo-2.jpg',
      'assets/images/productos/sahumo-palo-3.jpg'
    ],
    stock: true
  },
  {
    id: 18,
    nombre: 'Sahúmo de Romero',
    categoria: 'sahunos',
    precio: 230,
    descripcion: 'Sahúmo de romero para claridad mental.',
    descripcionLarga: 'Sahúmo artesanal de romero, atado a mano con hilo de algodón. El romero es una planta asociada a la claridad mental, la memoria y la protección.\n\nSu humo se utiliza para limpiar el ambiente, estimular la concentración y renovar la energía de un espacio antes de estudiar o trabajar.\n\nModo de uso: encender un extremo, apagar la llama y dejar que el humo se disperse por el ambiente. Apagar sobre un recipiente resistente al calor.\n\nContenido: 1 atado de aproximadamente 10 cm de largo.',
    imagen: 'assets/images/productos/sahumo-romero.jpg',
    imagenes: [
      'assets/images/productos/sahumo-romero.jpg',
      'assets/images/productos/sahumo-romero-2.jpg',
      'assets/images/productos/sahumo-romero-3.jpg'
    ],
    stock: false
  },
  {
    id: 19,
    nombre: 'Manzanilla',
    categoria: 'hierbas',
    precio: 180,
    descripcion: 'Flores de manzanilla secas, digestivas y relajantes.',
    descripcionLarga: 'Flores de manzanilla (matricaria chamomilla) cultivadas en nuestra huerta agroecológica y secadas a baja temperatura para conservar sus propiedades.\n\nEs una planta suave, ideal para calmar el sistema digestivo y favorecer el descanso. Su infusión es aromática, ligeramente dulce y muy reconfortante.\n\nModo de uso: 1 cucharada por taza de agua caliente, dejar reposar 5 a 7 minutos, colar y beber. Se puede tomar hasta 3 veces por día.\n\nPresentación: bolsa de 30 g de flores secas.',
    imagen: 'assets/images/productos/hierba-manzanilla.jpg',
    imagenes: [
      'assets/images/productos/hierba-manzanilla.jpg',
      'assets/images/productos/hierba-manzanilla-2.jpg',
      'assets/images/productos/hierba-manzanilla-3.jpg'
    ],
    stock: true
  },
  {
    id: 20,
    nombre: 'Menta',
    categoria: 'hierbas',
    precio: 160,
    descripcion: 'Hojas de menta secas, aromáticas y digestivas.',
    descripcionLarga: 'Hojas de menta (mentha spicata) cultivadas sin agroquímicos y secadas a la sombra para preservar su aroma fresco y sus aceites esenciales.\n\nEs una planta refrescante y digestiva, ideal para después de las comidas. Su infusión ayuda a aliviar la pesadez estomacal y refrescar el aliento.\n\nModo de uso: 1 cucharada por taza de agua caliente, dejar reposar 5 minutos, colar y beber.\n\nPresentación: bolsa de 30 g de hojas secas.',
    imagen: 'assets/images/productos/hierba-menta.jpg',
    imagenes: [
      'assets/images/productos/hierba-menta.jpg',
      'assets/images/productos/hierba-menta-2.jpg',
      'assets/images/productos/hierba-menta-3.jpg'
    ],
    stock: true
  },
  {
    id: 21,
    nombre: 'Hipérico',
    categoria: 'hierbas',
    precio: 200,
    descripcion: 'Planta de hipérico seca, para infusiones calmantes.',
    descripcionLarga: 'Hipérico (hypericum perforatum) cultivado en nuestra huerta y secado a baja temperatura. Es una planta tradicionalmente utilizada por sus propiedades antidepresivas suaves y calmantes.\n\nSu infusión ayuda a mejorar el ánimo, reducir la ansiedad y favorecer un descanso reparador. Se recomienda consultar con un profesional antes de su uso prolongado.\n\nModo de uso: 1 cucharada por taza de agua caliente, dejar reposar 7 minutos, colar y beber, preferentemente por la noche.\n\nPresentación: bolsa de 30 g de planta seca.',
    imagen: 'assets/images/productos/hierba-hiperico.jpg',
    imagenes: [
      'assets/images/productos/hierba-hiperico.jpg',
      'assets/images/productos/hierba-hiperico-2.jpg',
      'assets/images/productos/hierba-hiperico-3.jpg'
    ],
    stock: false
  },
  {
    id: 22,
    nombre: 'Romero',
    categoria: 'hierbas',
    precio: 170,
    descripcion: 'Romero seco, estimulante y antioxidante.',
    descripcionLarga: 'Romero (rosmarinus officinalis) cultivado en nuestra huerta agroecológica, cosechado a mano y secado a la sombra.\n\nEs una planta estimulante y antioxidante, ideal para infusiones que ayudan a mejorar la concentración, la circulación y la digestión. Su aroma es intenso y resinoso.\n\nModo de uso: 1 cucharada por taza de agua caliente, dejar reposar 5 a 7 minutos, colar y beber.\n\nPresentación: bolsa de 30 g de hojas secas.',
    imagen: 'assets/images/productos/hierba-romero.jpg',
    imagenes: [
      'assets/images/productos/hierba-romero.jpg',
      'assets/images/productos/hierba-romero-2.jpg',
      'assets/images/productos/hierba-romero-3.jpg'
    ],
    stock: true
  },
  {
    id: 23,
    nombre: 'Semillas de Aromáticas (mix)',
    categoria: 'semillas',
    precio: 220,
    descripcion: 'Mix de semillas de albahaca, perejil, cilantro y eneldo.',
    descripcionLarga: 'Mix de semillas de aromáticas seleccionadas para huerta o maceta: albahaca, perejil, cilantro y eneldo. Todas variedades de fácil germinación y rápido crecimiento.\n\nIdeal para empezar tu propio huerto de aromáticas en casa, balcón o terraza. Cada sobre contiene semillas suficientes para una temporada completa.\n\nModo de uso: sembrar en sustrato fértil y húmedo, a 0,5 cm de profundidad, en un lugar con buena luz. Mantener húmedo hasta la germinación (7 a 14 días).\n\nContenido: sobre con mix de semillas para aproximadamente 20 plantas.',
    imagen: 'assets/images/productos/semillas-aromaticas.jpg',
    imagenes: [
      'assets/images/productos/semillas-aromaticas.jpg',
      'assets/images/productos/semillas-aromaticas-2.jpg',
      'assets/images/productos/semillas-aromaticas-3.jpg'
    ],
    stock: true
  },
  {
    id: 24,
    nombre: 'Plantín de Lavanda',
    categoria: 'semillas',
    precio: 350,
    descripcion: 'Plantín de lavanda para tu jardín o maceta.',
    descripcionLarga: 'Plantín de lavanda (lavandula angustifolia) cultivado en maceta de vivero, listo para trasplantar a jardín o maceta definitiva.\n\nEs una planta perenne, aromática y muy resistente. Sus flores atraen polinizadores y pueden usarse frescas o secas para sahumerios, infusiones y aromaterapia.\n\nModo de uso: trasplantar en un lugar con buena exposición solar y suelo bien drenado. Regar con moderación, evitando encharcamientos.\n\nPresentación: plantín en maceta de 10 cm de diámetro.',
    imagen: 'assets/images/productos/plantin-lavanda.jpg',
    imagenes: [
      'assets/images/productos/plantin-lavanda.jpg',
      'assets/images/productos/plantin-lavanda-2.jpg',
      'assets/images/productos/plantin-lavanda-3.jpg'
    ],
    stock: true
  },
  {
    id: 25,
    nombre: 'Semillas de Caléndula',
    categoria: 'semillas',
    precio: 190,
    descripcion: 'Semillas de caléndula, flor medicinal y ornamental.',
    descripcionLarga: 'Semillas de caléndula (calendula officinalis), flor medicinal y ornamental de fácil cultivo. Florece durante gran parte del año y atrae abejas y mariposas al jardín.\n\nSus flores pueden usarse frescas o secas para elaborar aceites, pomadas e infusiones con propiedades calmantes y regeneradoras de la piel.\n\nModo de uso: sembrar directamente en tierra o maceta, a 1 cm de profundidad, en un lugar con buena luz. Germina en 7 a 14 días.\n\nContenido: sobre con aproximadamente 30 semillas.',
    imagen: 'assets/images/productos/semillas-calendula.jpg',
    imagenes: [
      'assets/images/productos/semillas-calendula.jpg',
      'assets/images/productos/semillas-calendula-2.jpg',
      'assets/images/productos/semillas-calendula-3.jpg'
    ],
    stock: false
  },
  {
    id: 26,
    nombre: 'Plantín de Romero',
    categoria: 'semillas',
    precio: 320,
    descripcion: 'Plantín de romero para cultivar en casa.',
    descripcionLarga: 'Plantín de romero (rosmarinus officinalis) cultivado en maceta de vivero, listo para trasplantar a jardín, huerta o maceta definitiva.\n\nEs una planta perenne, aromática y muy resistente, ideal para huertas urbanas y jardines de bajo mantenimiento. Puede usarse en la cocina, para infusiones o como planta ornamental.\n\nModo de uso: trasplantar en un lugar con buena exposición solar y suelo bien drenado. Regar con moderación, evitando encharcamientos.\n\nPresentación: plantín en maceta de 10 cm de diámetro.',
    imagen: 'assets/images/productos/plantin-romero.jpg',
    imagenes: [
      'assets/images/productos/plantin-romero.jpg',
      'assets/images/productos/plantin-romero-2.jpg',
      'assets/images/productos/plantin-romero-3.jpg'
    ],
    stock: true
  }
];

/* ═══════════════════════════════════════════════════════════════
   4. ESTADO GLOBAL
   ═══════════════════════════════════════════════════════════════ */
const filtros = {
  categoria: 'todos',
  texto: '',
  orden: 'relevancia'
};

let carrito = [];
let productosAdmin = [];
let adminLogueado = false;
let productoEditando = null;

const DIAS_SEMANA = {
  es: ['Lu','Ma','Mi','Ju','Vi','Sá','Do'],
  en: ['Mo','Tu','We','Th','Fr','Sa','Su']
};
const NOMBRES_YURTAS = { 1: 'Yurta Ceibo', 2: 'Yurta Canelón' };

/* ═══════════════════════════════════════════════════════════════
   5. HELPERS GENERALES
   ═══════════════════════════════════════════════════════════════ */
function normalizar(texto) {
  return (texto || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function fechaNorm(a, m, d) {
  const f = new Date(a, m, d);
  f.setHours(0, 0, 0, 0);
  return f;
}

function hoyNorm() {
  const h = new Date();
  h.setHours(0, 0, 0, 0);
  return h;
}

function localeCalendario() {
  return idiomaActual === 'en' ? 'en-US' : 'es';
}

function formatoFecha(f) {
  if (!f) return '—';
  return new Intl.DateTimeFormat(localeCalendario(), {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(f);
}

function formatoISO(f) {
  if (!f) return '';
  return `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
}

/* ═══════════════════════════════════════════════════════════════
   6. NAVEGACIÓN
   ═══════════════════════════════════════════════════════════════ */
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('#nav ul a');

if (document.getElementById('hamburger')) {
  document.getElementById('hamburger').addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

function cerrarMenuMovil() {
  if (nav && nav.classList.contains('open')) nav.classList.remove('open');
}

function activarLinkNav(link) {
  navLinks.forEach(a => a.classList.remove('active'));
  if (link) link.classList.add('active');
}

navLinks.forEach(link => {
  link.addEventListener('click', function () {
    activarLinkNav(this);
    cerrarMenuMovil();
  });
});

function activarLinkPorHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const link = document.querySelector(`#nav ul a[href="${hash}"]`);
  if (link) activarLinkNav(link);
}

function activarLinkPorSection(sectionId) {
  const link = document.querySelector(`#nav ul a[href="#${sectionId}"]`);
  if (link) activarLinkNav(link);
}

function setupScrollSpy() {
  const sectionLinks = Array.from(navLinks).filter(a => a.hash && a.hash.startsWith('#'));
  const sections = sectionLinks
    .map(a => document.getElementById(a.hash.slice(1)))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.sort((a, b) => a.target.offsetTop - b.target.offsetTop);
    entries.forEach(entry => {
      if (entry.isIntersecting) activarLinkPorSection(entry.target.id);
    });
  }, {
    rootMargin: '-35% 0px -55% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
}

function setupSectionTitleReveal() {
  const titles = document.querySelectorAll('.section-title');
  if (!titles.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-animated');
      obs.unobserve(entry.target);
    });
  }, {
    threshold: 0.25,
    rootMargin: '0px 0px -8% 0px'
  });

  titles.forEach(title => observer.observe(title));
}

window.addEventListener('load', () => {
  activarLinkPorHash();
  setupScrollSpy();
  setupSectionTitleReveal();
});
window.addEventListener('hashchange', activarLinkPorHash);

window.addEventListener('scroll', () => {
  if (!nav) return;
  nav.style.background = window.scrollY > 60
    ? 'rgba(242,234,216,0.97)'
    : 'rgba(242,234,216,0.92)';
});

/* ═══════════════════════════════════════════════════════════════
   7. SLIDESHOWS (HERO + GLAMPING + YURTAS)
   ═══════════════════════════════════════════════════════════════ */
/* ─── HERO SLIDESHOW CON DOTS + KEN BURNS ─── */
function setupHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let currentIndex = 0;
  let intervalId = null;
  let slideChangeRequest = 0;
  const pendingSlideLoads = new WeakMap();

  // Estado inicial
  slides.forEach((s, i) => s.classList.toggle('is-active', i === 0));
  dots.forEach((d, i) => d.classList.toggle('is-active', i === 0));

  function loadSlideImage(slide) {
    const background = slide.querySelector('.hero-slide-bg');
    const image = background?.querySelector('.hero-slide-image');
    if (!background || !image) return Promise.resolve(true);
    if (pendingSlideLoads.has(background)) return pendingSlideLoads.get(background);

    const loading = new Promise(resolve => {
      const onLoad = () => resolve(true);
      const onError = () => {
        console.error(`No se pudo cargar la imagen del hero: ${image.currentSrc || image.src}`);
        resolve(false);
      };

      image.addEventListener('load', onLoad, { once: true });
      image.addEventListener('error', onError, { once: true });
      image.loading = 'eager';

      if (image.complete) {
        image.removeEventListener('load', onLoad);
        image.removeEventListener('error', onError);
        if (image.naturalWidth > 0) {
          resolve(true);
        } else {
          onError();
        }
      }
    });

    pendingSlideLoads.set(background, loading);
    return loading;
  }

  function goToSlide(index) {
    const next = (index + slides.length) % slides.length;
    const request = ++slideChangeRequest;
    if (next === currentIndex) return;

    loadSlideImage(slides[next]).then(loaded => {
      if (!loaded || request !== slideChangeRequest) return;

      slides[currentIndex].classList.remove('is-active');
      dots[currentIndex]?.classList.remove('is-active');

      currentIndex = next;
      slides[currentIndex].classList.add('is-active');
      dots[currentIndex]?.classList.add('is-active');
      void slides[currentIndex].offsetWidth;
    });
  }

  function startAutoplay() {
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(() => goToSlide(currentIndex + 1), 6500);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAutoplay();
    });
  });

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const heroSlides = heroSection.querySelector('.hero-slides');
    let touchStartX = null;
    let touchStartY = null;

    heroSlides?.addEventListener('touchstart', event => {
      if (event.touches.length !== 1) return;
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });

    heroSlides?.addEventListener('touchend', event => {
      if (touchStartX === null || touchStartY === null) return;
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;

      if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
      goToSlide(currentIndex + (deltaX < 0 ? 1 : -1));
      startAutoplay();
    }, { passive: true });

    heroSlides?.addEventListener('touchcancel', () => {
      touchStartX = null;
      touchStartY = null;
    }, { passive: true });

    heroSection.addEventListener('mouseenter', () => {
      if (intervalId) clearInterval(intervalId);
      intervalId = null;
    });
    heroSection.addEventListener('mouseleave', startAutoplay);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (intervalId) clearInterval(intervalId);
      intervalId = null;
    } else {
      startAutoplay();
    }
  });

  startAutoplay();
}



function setupGlampingSlideshow() {
  const slides = document.querySelectorAll('.glamping-slide');
  if (!slides.length) return;
  let currentIndex = 0;
  slides[currentIndex].classList.add('is-active');
  setInterval(() => {
    slides[currentIndex].classList.remove('is-active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('is-active');
  }, 4200);
}

function activarSlide(slideshow, index) {
  const slides = slideshow.querySelectorAll('.yurta-slide');
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
}

function setupYurtaSlideshow(slideshow) {
  const slides = slideshow.querySelectorAll('.yurta-slide');
  if (!slides.length) return;

  let currentIndex = Number(slideshow.dataset.startIndex || 0);
  currentIndex = Math.max(0, Math.min(currentIndex, slides.length - 1));
  activarSlide(slideshow, currentIndex);

  const prevBtn = slideshow.querySelector('.yurta-slide-btn.prev');
  const nextBtn = slideshow.querySelector('.yurta-slide-btn.next');

  let touchStartX = 0;
  let touchEndX = 0;

  slideshow.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  slideshow.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].clientX;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) currentIndex = (currentIndex + 1) % slides.length;
    else currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    activarSlide(slideshow, currentIndex);
  }, { passive: true });

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    activarSlide(slideshow, currentIndex);
  });
  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    activarSlide(slideshow, currentIndex);
  });
}

function setupReviewSlideshow() {
  const slideshow = document.querySelector('.grid-resenas');
  if (!slideshow) return;

  const slides = Array.from(slideshow.querySelectorAll('.tarjeta-resena'));
  if (slides.length < 2) return;

  let currentIndex = slides.findIndex(slide => slide.classList.contains('is-active'));
  if (currentIndex < 0) currentIndex = 0;
  const mobileQuery = window.matchMedia('(max-width: 900px)');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let intervalId = null;

  function showSlide(index) {
    currentIndex = index;
    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
  }

  const startAutoplay = () => {
    if (mobileQuery.matches && !prefersReducedMotion && !intervalId && !document.hidden) {
      intervalId = window.setInterval(() => {
        showSlide((currentIndex + 1) % slides.length);
      }, 5000);
    }
  };
  const stopAutoplay = () => {
    window.clearInterval(intervalId);
    intervalId = null;
  };
  const updateLayout = () => {
    stopAutoplay();
    if (mobileQuery.matches) {
      showSlide(currentIndex);
    } else {
      slides.forEach(slide => slide.setAttribute('aria-hidden', 'false'));
    }
    startAutoplay();
  };

  mobileQuery.addEventListener('change', updateLayout);
  slideshow.addEventListener('mouseenter', stopAutoplay);
  slideshow.addEventListener('mouseleave', startAutoplay);
  slideshow.addEventListener('focusin', stopAutoplay);
  slideshow.addEventListener('focusout', event => {
    if (!slideshow.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  updateLayout();
}

window.addEventListener('load', setupHeroSlideshow);
window.addEventListener('load', setupGlampingSlideshow);
window.addEventListener('load', setupReviewSlideshow);
document.querySelectorAll('.yurta-slideshow').forEach(setupYurtaSlideshow);

/* ═══════════════════════════════════════════════════════════════
   8. TALLERES / EVENTOS
   ═══════════════════════════════════════════════════════════════ */
function renderEventos(filtro) {
  const grid = document.getElementById('talleres-grid');
  if (!grid) return;

  const items = filtro === 'todos'
    ? TALLERES_EVENTOS
    : TALLERES_EVENTOS.filter(e => e.tipo === filtro);

  if (!items.length) {
    const msg = (filtro === 'todos' || TALLERES_EVENTOS.length === 0)
      ? t('tall.empty')
      : t('tall.empty.cat');
    grid.innerHTML = `<div class="talleres-empty">${msg}</div>`;
    return;
  }

  const iconos = {
    fecha: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    hora:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    cupos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    dur:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/><path d="M12 8v4l3 3"/></svg>`
  };

  const badgeLabels = { nuevo: 'Nuevo', pronto: 'Próximamente' };
  const tipoLabels  = { taller: 'Taller', evento: 'Evento', experiencia: 'Experiencia' };

  grid.innerHTML = items.map(e => {
    const cuposText = e.cupos ? `${e.cupos} cupos` : '';
    const msgWA = encodeURIComponent(`Hola! Me interesa el taller "${e.titulo}" (${e.fecha}). ¿Hay lugares disponibles?`);
    const descHTML = (e.desc || '').replace(/\r?\n/g, '<br>');
    const linkHTML = e.linkURL
      ? `<a href="${e.linkURL}" target="_blank" rel="noopener noreferrer" class="evento-link"><i class="fa-solid fa-link"></i><span>Ver más información</span></a>`
      : '';
    const precioHTML = e.precio?.trim()
      ? `<p class="evento-precio">${e.precio} <span>${e.precio_nota || ''}</span></p>`
      : '';
    const cuposHTML = typeof e.cupos === 'number'
      ? `<div class="evento-meta-item">${iconos.cupos}<span>${cuposText}</span></div>`
      : '';
    const ctaHTML = e.agotado
      ? `<span class="evento-agotado">Cupos agotados</span>`
      : e.whatsapp
        ? `<a href="https://wa.me/59897328615?text=${msgWA}" target="_blank" class="evento-cta">Consultar por WhatsApp</a>`
        : `<a href="#glamping" class="evento-cta">Consultar</a>`;

    return `
    <div class="evento-card" data-tipo="${e.tipo}">
      ${e.imagen
        ? `<img class="evento-card-img" src="${e.imagen}" alt="${e.titulo}">`
        : `<div class="evento-card-img-placeholder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>`}
      <div class="evento-card-body">
        ${e.badge ? `<span class="evento-badge ${e.badge}">${badgeLabels[e.badge]}</span>` : ''}
        <p class="evento-tipo">${tipoLabels[e.tipo] || e.tipo}</p>
        <h3 class="evento-titulo">${e.titulo}</h3>
        <p class="evento-desc">${descHTML}</p>
        <div class="evento-meta">
          <div class="evento-meta-item">${iconos.fecha}<span>${e.fecha}</span></div>
          <div class="evento-meta-item">${iconos.hora}<span>${e.hora}</span></div>
          <div class="evento-meta-item">${iconos.dur}<span>${e.duracion}</span></div>
          ${cuposHTML}
        </div>
        ${precioHTML}
        ${linkHTML}
        ${ctaHTML}
      </div>
    </div>`;
  }).join('');
}

function filtrarEventos(filtro, btn) {
  document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderEventos(filtro);
}

/* ═══════════════════════════════════════════════════════════════
   9. CALENDARIO INTERACTIVO (RESERVAS)
   ═══════════════════════════════════════════════════════════════ */
const calStates = {
  1: { mes: new Date().getMonth(), anio: new Date().getFullYear(), inicio: null, fin: null, hover: null },
  2: { mes: new Date().getMonth(), anio: new Date().getFullYear(), inicio: null, fin: null, hover: null }
};
let yurtaReservaActiva = 1;

function parseICS(icsText) {
  const rangos = [];
  const eventos = icsText.split('BEGIN:VEVENT').slice(1);
  eventos.forEach(bloque => {
    const dtStartMatch = bloque.match(/DTSTART(?:;VALUE=DATE)?:(\d{8})/);
    const dtEndMatch   = bloque.match(/DTEND(?:;VALUE=DATE)?:(\d{8})/);
    if (!dtStartMatch || !dtEndMatch) return;
    const start = parseFechaICS(dtStartMatch[1]);
    const end   = parseFechaICS(dtEndMatch[1]);
    rangos.push({ start, end });
  });
  return rangos;
}

function parseFechaICS(str) {
  const anio = +str.slice(0, 4);
  const mes  = +str.slice(4, 6) - 1;
  const dia  = +str.slice(6, 8);
  const f = new Date(anio, mes, dia);
  f.setHours(0, 0, 0, 0);
  return f;
}

async function cargarICal(yurtaKey) {
  try {
    const proxyUrl = `/.netlify/functions/ics-proxy?yurta=${encodeURIComponent(yurtaKey)}`;
    const res = await fetch(proxyUrl);
    if (!res.ok) throw new Error(`No se pudo consultar el calendario (${res.status})`);
    const data = await res.text();
    OCUPADOS_ICAL[yurtaKey] = parseICS(data);
    ICAL_CARGADO[yurtaKey] = true;
    actualizarEstadoICal(yurtaKey, true);
    renderizarCalendarios();
  } catch (err) {
    console.error(`Error cargando ICS de ${yurtaKey}:`, err);
    actualizarEstadoICal(yurtaKey, false);
    renderizarCalendarios();
  }
}

cargarICal('yurta1');
cargarICal('yurta2');

function actualizarEstadoICal(yurtaKey, sincronizado) {
  const yurta = yurtaKey === 'yurta1' ? 1 : 2;
  const estado = document.getElementById(`cal-sync-${yurta}`);
  const error = document.getElementById(`cal-error-${yurta}`);

  if (estado) {
    const traduccion = sincronizado ? 'reservas.sync' : 'reservas.sync.error.short';
    estado.dataset.i18n = traduccion;
    estado.textContent = t(traduccion);
  }
  if (error) error.hidden = sincronizado;
}

function ocupadosDeYurta(y) {
  return (y === 1 ? OCUPADOS_ICAL.yurta1 : OCUPADOS_ICAL.yurta2) || [];
}

function esDiaOcupado(d, m, a, yurta) {
  const hoy = hoyNorm();
  const fecha = fechaNorm(a, m, d);
  if (fecha < hoy) return false;
  const rangos = ocupadosDeYurta(yurta);
  return rangos.some(r => fecha >= r.start && fecha < r.end);
}

function rangoTieneOcupados(ini, fin, yurta) {
  let cur = new Date(ini);
  cur.setDate(cur.getDate() + 1);
  cur.setHours(0, 0, 0, 0);
  while (cur < fin) {
    if (esDiaOcupado(cur.getDate(), cur.getMonth(), cur.getFullYear(), yurta)) return true;
    cur.setDate(cur.getDate() + 1);
  }
  return false;
}

function actualizarResumenCalendario(yurta) {
  const { inicio, fin } = calStates[yurta];
  const n = (inicio && fin) ? Math.round((fin - inicio) / 86400000) : null;

  const llegada = document.getElementById(`resumen-llegada-${yurta}`);
  const salida = document.getElementById(`resumen-salida-${yurta}`);
  const noches = document.getElementById(`resumen-noches-${yurta}`);
  if (llegada) llegada.textContent = formatoFecha(inicio);
  if (salida) salida.textContent = formatoFecha(fin);
  if (noches) {
    const unidad = idiomaActual === 'en'
      ? (n === 1 ? 'night' : 'nights')
      : (n === 1 ? 'noche' : 'noches');
    noches.textContent = n !== null ? `${n} ${unidad}` : '—';
  }
}

function renderCalendario(yurta) {
  const container = document.getElementById(`cal-yurta-${yurta}`);
  if (!container) return;

  const { mes, anio, inicio, fin, hover } = calStates[yurta];
  const primerDia = new Date(anio, mes, 1).getDay();
  const ajuste    = primerDia === 0 ? 6 : primerDia - 1;
  const diasMes   = new Date(anio, mes + 1, 0).getDate();
  const hoy       = hoyNorm();
  const locale    = localeCalendario();
  const nombreMes = new Intl.DateTimeFormat(locale, { month: 'long' })
    .format(new Date(anio, mes, 1));
  const mesLabel = nombreMes.charAt(0).toLocaleUpperCase(locale) + nombreMes.slice(1);
  const labelMesAnterior = t('reservas.mes.anterior');
  const labelMesSiguiente = t('reservas.mes.siguiente');
  const disponibilidadCargada = ICAL_CARGADO[`yurta${yurta}`];

  let html = `
    <div class="mini-cal-nav">
      <button type="button" data-nav="-1" aria-label="${labelMesAnterior}">‹</button>
      <span class="mini-cal-month">${mesLabel} ${anio}</span>
      <button type="button" data-nav="1" aria-label="${labelMesSiguiente}">›</button>
    </div>
    <div class="mini-cal-grid">
      ${DIAS_SEMANA[idiomaActual === 'en' ? 'en' : 'es'].map(d => `<div class="mini-cal-day-header">${d}</div>`).join('')}
      ${Array(ajuste).fill('<div class="mini-cal-day empty"></div>').join('')}`;

  for (let d = 1; d <= diasMes; d++) {
    const fecha   = fechaNorm(anio, mes, d);
    const pasado  = fecha < hoy;
    const ocupado = disponibilidadCargada && esDiaOcupado(d, mes, anio, yurta);
    const esHoy   = fecha.getTime() === hoy.getTime();
    const esInicio = inicio && fecha.getTime() === inicio.getTime();
    const esFin    = fin && fecha.getTime() === fin.getTime();

    const hoverValido = hover && inicio && hover > inicio;
    const esHoverFin = hoverValido && fecha.getTime() === hover.getTime();
    const limiteRango = hoverValido ? hover : fin;
    const enRango = inicio && limiteRango && fecha > inicio && fecha < limiteRango;

    let cls = 'mini-cal-day';
    if (pasado)          cls += ' pasado';
    else if (!disponibilidadCargada) cls += ' sin-disponibilidad';
    else if (ocupado)    cls += ' ocupado';
    else if (esInicio)   cls += ' inicio';
    else if (esFin)      cls += ' fin';
    else if (esHoverFin) cls += ' fin-preview';
    else if (enRango)    cls += ' rango';
    else                 cls += ' libre';

    if (esHoy && !esInicio && !esFin) cls += ' today';

    const attrs = (disponibilidadCargada && !pasado && !ocupado)
      ? `data-d="${d}" data-m="${mes}" data-a="${anio}"`
      : '';
    html += `<div class="${cls}" ${attrs}>${d}</div>`;
  }
  html += '</div>';
  container.innerHTML = html;
}

function renderizarCalendarios() {
  [1, 2].forEach(yurta => renderCalendario(yurta));
}

function initCalListeners(yurta) {
  const container = document.getElementById(`cal-yurta-${yurta}`);
  if (!container) return;

  container.addEventListener('click', function (e) {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) { calNavMes(+navBtn.dataset.nav, yurta); return; }

    const el = e.target.closest('[data-d]');
    if (!el) return;
    manejarClick(+el.dataset.d, +el.dataset.m, +el.dataset.a, yurta);
  });

  container.addEventListener('mouseover', function (e) {
    const state = calStates[yurta];
    if (!state.inicio) return;
    const el = e.target.closest('[data-d]');
    if (!el) return;
    const nueva = fechaNorm(+el.dataset.a, +el.dataset.m, +el.dataset.d);
    if (!state.hover || state.hover.getTime() !== nueva.getTime()) {
      state.hover = nueva;
      renderCalendario(yurta);
    }
  });

  container.addEventListener('mouseleave', function () {
    const state = calStates[yurta];
    if (state.hover) {
      state.hover = null;
      renderCalendario(yurta);
    }
  });
}

function manejarClick(d, m, a, yurta) {
  const state = calStates[yurta];
  const fecha = fechaNorm(a, m, d);
  const err = document.getElementById(`cal-error-${yurta}`);
  if (err) err.hidden = true;
  state.hover = null;

  if (!state.inicio) {
    state.inicio = fecha;
    state.fin = null;
    renderCalendario(yurta);
    actualizarResumenCalendario(yurta);
    return;
  }

  if (fecha.getTime() === state.inicio.getTime()) {
    state.inicio = null;
    state.fin = null;
    renderCalendario(yurta);
    actualizarResumenCalendario(yurta);
    return;
  }

  if (fecha < state.inicio) {
    state.inicio = fecha;
    state.fin = null;
    renderCalendario(yurta);
    actualizarResumenCalendario(yurta);
    return;
  }

  if (rangoTieneOcupados(state.inicio, fecha, yurta)) {
    if (err) {
      err.textContent = 'El rango incluye días no disponibles. Elegí otras fechas.';
      err.hidden = false;
    }
    renderCalendario(yurta);
    return;
  }

  const noches = Math.round((fecha - state.inicio) / 86400000);
  if (noches < 2) {
    if (err) {
      err.textContent = 'La estadía mínima es de 2 noches.';
      err.hidden = false;
    }
    renderCalendario(yurta);
    return;
  }

  state.fin = fecha;
  renderCalendario(yurta);
  actualizarResumenCalendario(yurta);
}

function calNavMes(dir, yurta) {
  const state = calStates[yurta];
  state.mes += dir;
  if (state.mes > 11) { state.mes = 0; state.anio++; }
  if (state.mes < 0)  { state.mes = 11; state.anio--; }
  renderCalendario(yurta);
}

function seleccionarYurta(n) {
  yurtaReservaActiva = n;
  const nombreYurta = NOMBRES_YURTAS[n] || `Yurta ${n}`;
  const inputYurta = document.getElementById('display-yurta');
  const hiddenYurta = document.getElementById('yurta');
  if (inputYurta) inputYurta.value = nombreYurta;
  if (hiddenYurta) hiddenYurta.value = nombreYurta;
  const state = calStates[n];
  const displayLlegada = document.getElementById('display-llegada');
  const displaySalida = document.getElementById('display-salida');
  const displayNoches = document.getElementById('display-noches');
  const llegada = document.getElementById('llegada');
  const salida = document.getElementById('salida');
  const noches = state.inicio && state.fin
    ? Math.round((state.fin - state.inicio) / 86400000)
    : null;
  if (displayLlegada) displayLlegada.value = state.inicio ? formatoFecha(state.inicio) : '';
  if (displaySalida) displaySalida.value = state.fin ? formatoFecha(state.fin) : '';
  if (displayNoches) displayNoches.value = noches !== null ? noches : '';
  if (llegada) llegada.value = formatoISO(state.inicio);
  if (salida) salida.value = formatoISO(state.fin);
}

function abrirModalReserva(yurta) {
  const state = calStates[yurta];
  const err = document.getElementById(`cal-error-${yurta}`);
  if (!state.inicio || !state.fin) {
    if (err) {
      err.textContent = 'Seleccioná las fechas de llegada y salida antes de reservar.';
      err.hidden = false;
    }
    if (err) err.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  seleccionarYurta(yurta);
  const modal = document.getElementById('reserva-modal');
  const success = document.getElementById('form-success');
  if (success) success.hidden = true;
  if (modal) {
    modal.hidden = false;
    document.body.classList.add('reserva-modal-open');
    if (window.lenis) window.lenis.stop();
    const closeButton = modal.querySelector('.reserva-modal-cerrar');
    if (closeButton) closeButton.focus();
  }
}

function cerrarModalReserva() {
  const modal = document.getElementById('reserva-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('reserva-modal-open');
  if (window.lenis) window.lenis.start();
  const trigger = document.querySelector(`[data-reservar-yurta="${yurtaReservaActiva}"]`);
  if (trigger) trigger.focus();
}

function initModalReserva() {
  document.querySelectorAll('[data-reservar-yurta]').forEach(button => {
    button.addEventListener('click', () => abrirModalReserva(+button.dataset.reservarYurta));
  });

  const modal = document.getElementById('reserva-modal');
  if (!modal) return;
  modal.addEventListener('click', event => {
    if (event.target.closest('[data-cerrar-reserva]')) cerrarModalReserva();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) cerrarModalReserva();
  });
}

/* ═══════════════════════════════════════════════════════════════
   10. CATÁLOGO · FILTROS + RENDER
   ═══════════════════════════════════════════════════════════════ */
function ordenarProductos(arr, orden) {
  const copia = [...arr];
  switch (orden) {
    case 'nombre-asc':  return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    case 'nombre-desc': return copia.sort((a, b) => b.nombre.localeCompare(a.nombre, 'es'));
    case 'precio-asc':  return copia.sort((a, b) => a.precio - b.precio);
    case 'precio-desc': return copia.sort((a, b) => b.precio - a.precio);
    default:            return copia;
  }
}
/* ═══════════════════════════════════════════════════════════════
   FILTRO DE CATEGORÍAS DINÁMICO
   Solo muestra categorías que tienen al menos un producto
   ═══════════════════════════════════════════════════════════════ */
function renderizarFiltroCategorias() {
  const select = document.getElementById('filtroCategoria');
  if (!select) return;

  const lista = (window.productos && window.productos.length) ? window.productos : PRODUCTOS_BASE;

  // Categorías que tienen al menos un producto
  const categoriasConProductos = [...new Set(lista.map(p => p.categoria).filter(Boolean))];

  // Filtrar las categorías administradas que tienen productos
  const categoriasVisibles = categoriasAdmin
    .filter(cat => categoriasConProductos.includes(cat.id))
    .sort((a, b) => (a.orden || 99) - (b.orden || 99));

  const seleccionActual = filtros.categoria || 'todos';

  const opciones = [
    `<option value="todos" data-i18n="cat.cat.todos">${t('cat.cat.todos')}</option>`,
    ...categoriasVisibles.map(cat => {
      const etiqueta = idiomaActual === 'en'
        ? (cat.label_en || cat.label_es)
        : cat.label_es;
      return `<option value="${cat.id}" data-i18n="cat.cat.${cat.id}">${etiqueta}</option>`;
    })
  ];

  select.innerHTML = opciones.join('');

  if (categoriasVisibles.some(c => c.id === seleccionActual) || seleccionActual === 'todos') {
    select.value = seleccionActual;
  } else {
    filtros.categoria = 'todos';
    select.value = 'todos';
    renderizarProductos();
  }
}


function renderizarProductos() {
  const grid = document.getElementById('catalogo-grid');
  const contador = document.getElementById('catalogoContador');
  const vacio = document.getElementById('catalogoVacio');
  const resetBtn = document.getElementById('catalogoReset');
  const limpiarBtn = document.getElementById('filtroLimpiar');

  if (!grid) return;

  const lista = (window.productos && window.productos.length) ? window.productos : PRODUCTOS_BASE;

  // Filtrar
  const textoNorm = normalizar(filtros.texto);
  let filtrados = lista.filter(p => {
    const coincideCat = filtros.categoria === 'todos' || p.categoria === filtros.categoria;
    const nombreNorm = normalizar(p.nombre);
    const descNorm = normalizar(p.descripcion || '');
    const coincideTexto = !textoNorm || nombreNorm.includes(textoNorm) || descNorm.includes(textoNorm);
    return coincideCat && coincideTexto;
  });

  // Ordenar
  filtrados = ordenarProductos(filtrados, filtros.orden);

  // Contador
  if (contador) {
    contador.textContent = filtrados.length === 1
      ? t('cat.contador.1')
      : t('cat.contador').replace('{n}', filtrados.length);
  }

  // Vacío
  if (vacio) vacio.hidden = filtrados.length > 0;
  grid.hidden = filtrados.length === 0;

  // Reset buttons
  const hayFiltros = filtros.texto || filtros.categoria !== 'todos' || filtros.orden !== 'relevancia';
  if (resetBtn) resetBtn.hidden = !hayFiltros;
  if (limpiarBtn) limpiarBtn.hidden = !filtros.texto;

  // Render
  if (filtrados.length === 0) {
    grid.innerHTML = '';
    return;
  }

  grid.innerHTML = filtrados.map(p => {
    const tieneStock = p.stock !== undefined ? p.stock : true;
    const stockClass = tieneStock ? '' : 'sin-stock';
    const stockBadge = tieneStock ? '' : `<span class="badge-sin-stock">${t('cat.stock')}</span>`;
    const botonAgregar = tieneStock
      ? `<button class="btn-agregar" onclick="agregarAlCarrito(${p.id})">
          <i class="fas fa-plus"></i> ${t('cat.agregar')}
        </button>`
      : `<button class="btn-agregar btn-sin-stock" disabled>
          <i class="fas fa-times"></i> ${t('cat.no.disponible')}
        </button>`;

    return `
      <div class="producto-card ${stockClass}" data-id="${p.id}"
        onclick="abrirModalProducto(${p.id})"
        role="button" tabindex="0"
        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();abrirModalProducto(${p.id});}">
        <div class="producto-imagen">
          <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.src='assets/images/productos/placeholder.jpg'">
          ${stockBadge}
        </div>
        <div class="producto-info">
          <span class="producto-categoria">${p.categoria}</span>
          <h3 class="producto-nombre">${p.nombre}</h3>
          <p class="producto-descripcion">${p.descripcion}</p>
          <div class="producto-footer">
            <span class="producto-precio">$${p.precio}</span>
            ${botonAgregar}
          </div>
        </div>
      </div>`;
  }).join('');
}

function filtrarProductos(categoria) {
  filtros.categoria = categoria;
  renderizarProductos();

  // Auto-cerrar sidebar en mobile (opcional)
  if (window.innerWidth <= 900) {
    const sidebar = document.getElementById('catalogoSidebar');
    if (sidebar) sidebar.classList.remove('is-open');
  }
}

function resetearFiltros() {
  filtros.categoria = 'todos';
  filtros.texto = '';
  filtros.orden = 'relevancia';

  const input = document.getElementById('filtroTexto');
  const selectOrden = document.getElementById('filtroOrden');
  const selectCat = document.getElementById('filtroCategoria');

  if (input) input.value = '';
  if (selectOrden) selectOrden.value = 'relevancia';
  if (selectCat) selectCat.value = 'todos';

  renderizarProductos();
}

/* ═══════════════════════════════════════════════════════════════
   11. CARRITO
   ═══════════════════════════════════════════════════════════════ */
function agregarAlCarrito(productoId) {
  const lista = (window.productos && window.productos.length) ? window.productos : PRODUCTOS_BASE;
  const producto = lista.find(p => p.id === productoId);
  if (!producto) return;

  if (producto.stock === false) {
    mostrarNotificacion('⚠️ Este producto no está disponible actualmente');
    return;
  }

  const existente = carrito.find(p => p.id === productoId);
  if (existente) existente.cantidad += 1;
  else carrito.push({ ...producto, cantidad: 1 });

  actualizarCarrito();
  mostrarNotificacion(`✅ ${producto.nombre} agregado al carrito`);
}

function actualizarCantidad(productoId, nuevaCantidad) {
  const item = carrito.find(p => p.id === productoId);
  if (!item) return;
  if (nuevaCantidad <= 0) { eliminarDelCarrito(productoId); return; }
  item.cantidad = nuevaCantidad;
  actualizarCarrito();
}

function eliminarDelCarrito(productoId) {
  carrito = carrito.filter(p => p.id !== productoId);
  actualizarCarrito();
}

function vaciarCarrito(event) {
  if (event) event.stopPropagation();
  if (carrito.length === 0) return;
  if (confirm('¿Vaciar todo el carrito?')) {
    carrito = [];
    actualizarCarrito();
    mostrarNotificacion('🔄 Carrito vaciado');
  }
}

function calcularTotal() {
  return carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
}

function calcularCantidadTotal() {
  return carrito.reduce((sum, p) => sum + p.cantidad, 0);
}

function actualizarCarrito() {
  const countEl = document.getElementById('nav-carrito-count');
  if (countEl) countEl.textContent = calcularCantidadTotal();

  const lista = document.getElementById('carrito-lista-header');
  const totalEl = document.getElementById('carrito-total-monto-header');
  if (!lista || !totalEl) return;

  if (carrito.length === 0) {
    lista.innerHTML = `<p class="carrito-vacio">${t('carrito.vacio')}</p>`;
    totalEl.textContent = '$0';
    return;
  }

  lista.innerHTML = carrito.map(p => `
    <div class="carrito-item">
      <div class="carrito-item-info">
        <span class="carrito-item-nombre">${p.nombre}</span>
        <span class="carrito-item-precio">$${p.precio}</span>
      </div>
      <div class="carrito-item-controls">
        <button class="carrito-qty-btn" onclick="event.stopPropagation(); actualizarCantidad(${p.id}, ${p.cantidad - 1})">−</button>
        <span class="carrito-item-qty">${p.cantidad}</span>
        <button class="carrito-qty-btn" onclick="event.stopPropagation(); actualizarCantidad(${p.id}, ${p.cantidad + 1})">+</button>
        <button class="carrito-eliminar" onclick="event.stopPropagation(); eliminarDelCarrito(${p.id})">✕</button>
      </div>
    </div>
  `).join('');

  totalEl.textContent = `$${calcularTotal()}`;
}

function cerrarCarrito(event) {
  if (event) { event.stopPropagation(); event.preventDefault(); }
  const panel = document.getElementById('carrito-panel-header');
  if (panel) panel.hidden = true;
}

function toggleCarrito(event) {
  if (event) { event.preventDefault(); event.stopPropagation(); }
  const panel = document.getElementById('carrito-panel-header');
  if (panel) {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) actualizarCarrito();
  }
}

function enviarPedido() {
  if (carrito.length === 0) {
    mostrarNotificacion('⚠️ El carrito está vacío');
    return;
  }

  const nombre  = (document.getElementById('carrito-nombre')?.value || '').trim();
  const email   = (document.getElementById('carrito-email')?.value || '').trim();
  const celular = (document.getElementById('carrito-celular')?.value || '').trim();

  // Validación básica
  if (!nombre) {
    mostrarNotificacion('⚠️ Por favor, ingresá tu nombre y apellido');
    document.getElementById('carrito-nombre')?.focus();
    return;
  }
  if (!email) {
    mostrarNotificacion('⚠️ Por favor, ingresá tu email');
    document.getElementById('carrito-email')?.focus();
    return;
  }
  // Validación simple de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    mostrarNotificacion('⚠️ El email no parece válido');
    document.getElementById('carrito-email')?.focus();
    return;
  }
  if (!celular) {
    mostrarNotificacion('⚠️ Por favor, ingresá tu celular');
    document.getElementById('carrito-celular')?.focus();
    return;
  }

  let mensaje = '📦 NUEVO PEDIDO - ESPACIO TIMBÓ\n';
  mensaje += '═'.repeat(40) + '\n\n';
  mensaje += '🔹 PRODUCTOS SOLICITADOS:\n';
  mensaje += '─'.repeat(30) + '\n';

  carrito.forEach((p, index) => {
    mensaje += `  ${index + 1}. ${p.nombre}\n`;
    mensaje += `     Cantidad: ${p.cantidad}\n`;
    mensaje += `     Precio unitario: $${p.precio}\n`;
    mensaje += `     Subtotal: $${p.precio * p.cantidad}\n\n`;
  });

  mensaje += '─'.repeat(30) + '\n';
  mensaje += `💰 TOTAL DEL PEDIDO: $${calcularTotal()}\n\n`;
  mensaje += '═'.repeat(40) + '\n';
  mensaje += '📋 DATOS DE CONTACTO:\n';
  mensaje += `  • Nombre y apellido: ${nombre}\n`;
  mensaje += `  • Email: ${email}\n`;
  mensaje += `  • Celular: ${celular}\n`;
  mensaje += '  • Método de pago preferido: \n\n';
  mensaje += '📝 OBSERVACIONES:\n  • \n\n';
  mensaje += '═'.repeat(40) + '\n';
  mensaje += '🌿 Gracias por elegir Espacio Timbó\n';
  mensaje += '📍 Santa Ana, Colonia, Uruguay\n';
  mensaje += '📧 espaciotimbo.uy@gmail.com\n';
  mensaje += '📱 +598 97 328 615';

  const asunto = encodeURIComponent('📦 Nuevo pedido de productos - Espacio Timbó');
  const cuerpo = encodeURIComponent(mensaje);
  const emailDestino = 'espaciotimbo.uy@gmail.com';

  window.location.href = `mailto:${emailDestino}?subject=${asunto}&body=${cuerpo}`;

  const panel = document.getElementById('carrito-panel-header');
  if (panel) panel.hidden = true;

  mostrarNotificacion('📨 Pedido enviado por email');
}

function mostrarNotificacion(mensaje) {
  document.querySelectorAll('.notificacion').forEach(n => n.remove());
  const notif = document.createElement('div');
  notif.className = 'notificacion';
  notif.textContent = mensaje;
  document.body.appendChild(notif);
  requestAnimationFrame(() => notif.classList.add('visible'));
  setTimeout(() => {
    notif.classList.remove('visible');
    setTimeout(() => notif.remove(), 400);
  }, 3000);
}

/* ═══════════════════════════════════════════════════════════════
   12. PAGO
   ═══════════════════════════════════════════════════════════════ */
function elegirPago(btn, metodo) {
  document.querySelectorAll('.pago-metodo-btn, .pago-form-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const input = document.getElementById('metodo-pago');
  if (input) input.value = metodo;
}

/* ═══════════════════════════════════════════════════════════════
   13. PANEL DE ADMINISTRACIÓN
   ═══════════════════════════════════════════════════════════════ */
function cargarProductosDesdeStorage() {
  const stored = localStorage.getItem('productos_timbo');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      productosAdmin = Array.isArray(parsed) && parsed.length ? parsed : [...PRODUCTOS_BASE];
    } catch (e) {
      productosAdmin = [...PRODUCTOS_BASE];
    }
  } else {
    productosAdmin = [...PRODUCTOS_BASE];
  }
  window.productos = [...productosAdmin];
}

function guardarProductosEnStorage() {
  localStorage.setItem('productos_timbo', JSON.stringify(productosAdmin));
  window.productos = [...productosAdmin];
  renderizarFiltroCategorias(); // ← NUEVO
  renderizarProductos();
}

function abrirAdmin() {
  if (!adminLogueado) return;
  cargarProductosDesdeStorage();
    cargarProductosDesdeStorage();
  cargarCategoriasDesdeStorage();        // ← NUEVO
  renderizarAdminCategorias();            // ← NUEVO
  renderizarSelectCategorias();           // ← NUEVO (opcional)
  const panel = document.getElementById('adminPanel');
  if (panel) {
    panel.hidden = false;
    renderizarAdmin();
    panel.scrollIntoView({ behavior: 'smooth' });
  }
}

function cerrarAdmin() {
  const panel = document.getElementById('adminPanel');
  if (panel) panel.hidden = true;
  adminLogueado = false;
  mostrarNotificacion('🔒 Sesión cerrada');
}

function renderizarAdmin() {
  const tbody = document.getElementById('adminTableBody');
  if (!tbody) return;

  const search = (document.getElementById('adminSearch')?.value || '').toLowerCase();
  const filtrados = productosAdmin.filter(p =>
    p.nombre.toLowerCase().includes(search) ||
    p.categoria.toLowerCase().includes(search)
  );

  const adminTotal = document.getElementById('adminTotal');
  const adminStock = document.getElementById('adminStock');
  const adminSinStock = document.getElementById('adminSinStock');
  if (adminTotal) adminTotal.textContent = productosAdmin.length;
  if (adminStock) adminStock.textContent = productosAdmin.filter(p => p.stock !== false).length;
  if (adminSinStock) adminSinStock.textContent = productosAdmin.filter(p => p.stock === false).length;

  tbody.innerHTML = filtrados.map(p => `
    <tr>
      <td>${p.id}</td>
      <td><img src="${p.imagen}" alt="${p.nombre}" class="admin-img" onerror="this.src='assets/images/productos/placeholder.jpg'"></td>
      <td><strong>${p.nombre}</strong></td>
      <td><span class="admin-categoria">${p.categoria}</span></td>
      <td>$${p.precio}</td>
      <td>
        <span class="admin-stock-badge ${p.stock !== false ? 'stock-ok' : 'stock-no'}">
          ${p.stock !== false ? '✅ Disponible' : '❌ Sin stock'}
        </span>
      </td>
      <td>
        <button class="admin-action-btn edit" onclick="editarProducto(${p.id})" title="Editar">
          <i class="fas fa-edit"></i>
        </button>
        <button class="admin-action-btn delete" onclick="eliminarProducto(${p.id})" title="Eliminar">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');

  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="admin-empty">No hay productos que coincidan con la búsqueda</td></tr>`;
  }
}

function filtrarAdmin() {
  renderizarAdmin();
}

function agregarProducto() {
  productoEditando = null;
  const title = document.getElementById('editModalTitle');
  if (title) title.textContent = '➕ Nuevo Producto';
  const form = document.getElementById('editForm');
  if (form) form.reset();
  const idField = document.getElementById('editId');
  if (idField) idField.value = '';
  const modal = document.getElementById('editModal');
  if (modal) modal.hidden = false;
}

function editarProducto(id) {
  const producto = productosAdmin.find(p => p.id === id);
  if (!producto) return;

  productoEditando = producto;
  const title = document.getElementById('editModalTitle');
  if (title) title.textContent = `✏️ Editar: ${producto.nombre}`;
  const idField = document.getElementById('editId');
  if (idField) idField.value = producto.id;
  const nombre = document.getElementById('editNombre');
  if (nombre) nombre.value = producto.nombre;
  const cat = document.getElementById('editCategoria');
  if (cat) cat.value = producto.categoria;
  const precio = document.getElementById('editPrecio');
  if (precio) precio.value = producto.precio;
  const desc = document.getElementById('editDescripcion');
  if (desc) desc.value = producto.descripcion;
  const img = document.getElementById('editImagen');
  if (img) img.value = producto.imagen || '';
  const stock = document.getElementById('editStock');
  if (stock) stock.value = producto.stock !== false ? 'true' : 'false';

  const modal = document.getElementById('editModal');
  if (modal) modal.hidden = false;
}

function cerrarEdit() {
  const modal = document.getElementById('editModal');
  if (modal) modal.hidden = true;
  productoEditando = null;
}

function guardarProducto(event) {
  event.preventDefault();

  const id = parseInt(document.getElementById('editId').value) || null;
  const nombre = document.getElementById('editNombre').value.trim();
  const categoria = document.getElementById('editCategoria').value;
  const precio = parseInt(document.getElementById('editPrecio').value);
  const descripcion = document.getElementById('editDescripcion').value.trim();
  const imagen = document.getElementById('editImagen').value.trim() || 'assets/images/productos/placeholder.jpg';
  const stock = document.getElementById('editStock').value === 'true';

  if (!nombre || !descripcion || !precio) {
    mostrarNotificacion('⚠️ Todos los campos obligatorios deben estar completos');
    return;
  }

  if (id) {
    const index = productosAdmin.findIndex(p => p.id === id);
    if (index !== -1) {
      productosAdmin[index] = { ...productosAdmin[index], nombre, categoria, precio, descripcion, imagen, stock };
    }
    mostrarNotificacion(`✅ Producto "${nombre}" actualizado`);
  } else {
    const newId = Math.max(...productosAdmin.map(p => p.id), 0) + 1;
    productosAdmin.push({ id: newId, nombre, categoria, precio, descripcion, imagen, stock });
    mostrarNotificacion(`✅ Producto "${nombre}" creado`);
  }

  guardarProductosEnStorage();
  renderizarAdmin();
  cerrarEdit();
}

function eliminarProducto(id) {
  const producto = productosAdmin.find(p => p.id === id);
  if (!producto) return;
  if (confirm(`¿Eliminar definitivamente "${producto.nombre}"?`)) {
    productosAdmin = productosAdmin.filter(p => p.id !== id);
    guardarProductosEnStorage();
    renderizarAdmin();
    mostrarNotificacion(`🗑️ Producto "${producto.nombre}" eliminado`);
  }
}

/* ═══════════════════════════════════════════════════════════════
   14. FORMULARIO DE RESERVAS
   ═══════════════════════════════════════════════════════════════ */
function initFormReservas() {
  const form = document.querySelector('form[name="contacto"]');
  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;
    }

    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());
    data.timestamp = new Date().toISOString();
    data.user_agent = navigator.userAgent;

    try {
      const response = await fetch('https://formtorch.com/f/pguw3euojn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        const success = document.getElementById('form-success');
        if (success) success.hidden = false;
        this.reset();

        // Limpiar campos del calendario
        ['display-yurta','display-noches','display-llegada','display-salida'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
        document.querySelectorAll('.pago-form-btn').forEach(btn => btn.classList.remove('active'));
        const metodo = document.getElementById('metodo-pago');
        if (metodo) metodo.value = '';

        calStates[yurtaReservaActiva].inicio = null;
        calStates[yurtaReservaActiva].fin = null;
        renderizarCalendarios();
        actualizarResumenCalendario(yurtaReservaActiva);
      } else {
        alert('Hubo un error al enviar el formulario. Por favor, intenta nuevamente.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión. Por favor, verifica tu internet y vuelve a intentar.');
    } finally {
      if (submitBtn) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    }
  });
}






/* ═══════════════════════════════════════════════════════════════
   15. INICIALIZACIÓN GENERAL
   ═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {
  initLangSelector({ renderComponents: false });

  // Productos: base o storage
  cargarProductosDesdeStorage();
  cargarCategoriasDesdeStorage();
  // Renderizar filtro de categorías dinámicamente
  renderizarFiltroCategorias();

  // Render catálogo + carrito
  renderizarProductos();
  actualizarCarrito();

  // Marcar "Todos" como activo
  const todosBtn = document.querySelector('.cat-btn[data-categoria="todos"]');
  if (todosBtn) todosBtn.classList.add('active');

  // Talleres
  renderEventos('todos');

  // Calendarios independientes por yurta
  renderizarCalendarios();
  [1, 2].forEach(yurta => {
    initCalListeners(yurta);
    actualizarResumenCalendario(yurta);
  });
  initModalReserva();
  seleccionarYurta(1);

  // Formulario de reservas
  initFormReservas();

  // modal productos
  initModalProductoListeners();

  // ── Listeners de filtros del catálogo ──
  const inputFiltro = document.getElementById('filtroTexto');
  const selectOrden = document.getElementById('filtroOrden');
  const limpiar = document.getElementById('filtroLimpiar');
  const reset1 = document.getElementById('catalogoReset');
  const reset2 = document.getElementById('catalogoReset2');

  let timeoutBusqueda;
  if (inputFiltro) {
    inputFiltro.addEventListener('input', function (e) {
      clearTimeout(timeoutBusqueda);
      timeoutBusqueda = setTimeout(() => {
        filtros.texto = e.target.value.trim();
        renderizarProductos();
      }, 200);
    });
  }

  if (limpiar) {
    limpiar.addEventListener('click', function () {
      filtros.texto = '';
      if (inputFiltro) { inputFiltro.value = ''; inputFiltro.focus(); }
      renderizarProductos();
    });
  }

  if (selectOrden) {
    selectOrden.addEventListener('change', function (e) {
      filtros.orden = e.target.value;
      renderizarProductos();
      // Auto-cerrar sidebar en mobile
      if (window.innerWidth <= 900) {
        const sidebar = document.getElementById('catalogoSidebar');
        if (sidebar) sidebar.classList.remove('is-open');
      }
    });
  }

  if (reset1) reset1.addEventListener('click', resetearFiltros);
  if (reset2) reset2.addEventListener('click', resetearFiltros);

  // ── Cerrar carrito al hacer clic fuera ──
  document.addEventListener('click', function (event) {
    const panel = document.getElementById('carrito-panel-header');
    const btn = document.querySelector('.nav-carrito');
    if (panel && !panel.hidden) {
      const isClickInside = panel.contains(event.target) || (btn && btn.contains(event.target));
      if (!isClickInside) panel.hidden = true;
    }
  });

  // ── Cerrar modales con ESC ──
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      const loginModal = document.getElementById('loginModal');
      if (loginModal) loginModal.hidden = true;
      const editModal = document.getElementById('editModal');
      if (editModal) editModal.hidden = true;
    }
  });

  // ── Modal de gracias (formulario reservas) ──
  const cerrarModalBtn = document.getElementById('cerrarModal');
  if (cerrarModalBtn) {
    cerrarModalBtn.addEventListener('click', function () {
      const modal = document.getElementById('modalGracias');
      if (modal) modal.hidden = true;
    });
  }

  window.addEventListener('click', function (event) {
    const modal = document.getElementById('modalGracias');
    if (modal && event.target === modal) modal.hidden = true;
  });

  console.log('🌿 Espacio Timbó · scripts.js cargado correctamente');
  console.log(`📦 ${(window.productos || []).length} productos en catálogo`);

  // Listener de categorías (dropdown)
  const selectCat = document.getElementById('filtroCategoria');
  if (selectCat) {
    selectCat.addEventListener('change', function (e) {
      filtros.categoria = e.target.value;
      renderizarProductos();

      // Auto-cerrar sidebar en mobile
      if (window.innerWidth <= 900) {
        const sidebar = document.getElementById('catalogoSidebar');
        if (sidebar) sidebar.classList.remove('is-open');
      }
    });
  }
});

/* ═══════════════════════════════════════════════════════════════
   16. ACCESO OCULTO AL ADMIN (Ctrl + Shift + A)
   ═══════════════════════════════════════════════════════════════ */
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey && e.shiftKey && (e.key === 'a' || e.key === 'A')) {
    e.preventDefault();
    window.location.href = 'admin.html';
  }
});

/* ─── TOGGLE DE FILTROS EN MOBILE ─── */
const sidebarToggle = document.getElementById('catalogoSidebarToggle');
const sidebar = document.getElementById('catalogoSidebar');
if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', function () {
    sidebar.classList.toggle('is-open');
  });
}

/* ═══════════════════════════════════════════════════════════════
   17. SCROLL SUAVE CON INERCIA (VERSIÓN AJUSTADA)
   ═══════════════════════════════════════════════════════════════ */
(function initLenisScroll() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReducedMotion || !hasFinePointer) return;

  // Evitar doble inicialización
  if (window.__lenisInitialized) return;
  window.__lenisInitialized = true;

  const script = document.createElement('script');
  script.src = 'https://unpkg.com/lenis@1.1.14/dist/lenis.min.js';
  script.onload = () => {
    // Desactivar el scroll-behavior smooth del CSS si existe
    document.documentElement.style.scrollBehavior = 'auto';

    const lenis = new Lenis({
      duration: 1.0,            // 🔽 Más bajo = menos "frenado", más respuesta directa
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.4,      // 🔼 Más sensibilidad: la rueda responde mejor
      touchMultiplier: 1.8,
      infinite: false,
      autoResize: true,
      lerp: 0.12,                // 🔽 Un poco más directo que el default (0.1)
      syncTouch: false,          // En táctil, dejar el scroll nativo
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    window.lenis = lenis;

    // ── Integrar anclas del nav ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      });
    });

    // ── Sincronizar el nav con Lenis SIN forzar repintados ──
    let navRaf = null;
    let lastScroll = 0;
    lenis.on('scroll', ({ scroll }) => {
      lastScroll = scroll;
      if (navRaf) return;
      navRaf = requestAnimationFrame(() => {
        navRaf = null;
        if (window.nav) {
          window.nav.style.background = lastScroll > 60
            ? 'rgba(242,234,216,0.97)'
            : 'rgba(242,234,216,0.92)';
        }
      });
    });
  };
  document.head.appendChild(script);
})();

/* ═══════════════════════════════════════════════════════════════
   18. SISTEMA DE IDIOMAS (ES / EN) — VERSIÓN CON URL
   ═══════════════════════════════════════════════════════════════ */

// ⚠️ GLOBAL: fuera de IIFE para que aplicarIdioma sea accesible
var TRADUCCIONES = {
  es: {
    "nav.proyecto": "El Proyecto",
    "nav.glamping": "Glamping",
    "nav.servicios": "Experiencias",
    "nav.talleres": "Talleres",
    "nav.catalogo": "Catálogo",
    "nav.quienes": "Quiénes somos",
    "nav.reservar": "Reservar",
    "hero.quote": '"Regenerar la tierra es también regenerar nuestra forma de habitarla."',
    "hero.cta1": "Reservar estadía",
    "hero.cta2": "Conocer el proyecto",
    "que.eyebrow": "— Qué es ESPACIO TIMBÓ",
    "que.title": "Un proyecto<br><em>regenerativo</em>",
    "que.p1": "Espacio Timbó es un proyecto regenerativo ubicado en la costa de Colonia, Uruguay, que integra alojamiento, educación, arte, permacultura y diseño ecológico. Nació con el propósito de contribuir a la regeneración ecosocial del territorio que habitamos, promoviendo formas de vida en armonía con la naturaleza y fortaleciendo el vínculo entre las personas y su entorno.",
    "que.p2": "Nuestro espacio está diseñado bajo principios de permacultura y regeneración, incorporando bioconstrucción, huerta orgánica, sistemas de saneamiento ecológico, manejo responsable de residuos y jardines que promueven la biodiversidad. Cada elemento del lugar busca demostrar que es posible habitar de manera consciente, reduciendo impactos y generando beneficios para la tierra y la comunidad.",
    "que.p3": "Entre el bosque, el río y la playa de Santa Ana, ofrecemos experiencias de alojamiento en yurtas construidas con materiales naturales, así como talleres, encuentros y actividades vinculadas al cuidado de la naturaleza, el aprendizaje comunitario y el bienestar integral.",
    "que.p4": "Más que un destino turístico, Espacio Timbó es una invitación a reconectar con los ritmos de la naturaleza, disfrutar de la simplicidad y participar activamente en la construcción de un futuro más regenerativo.",
    "frase": '"Ponemos la vida en el centro para regenerar el territorio que habitamos y el vínculo que tenemos con él."',
    "glamping.eyebrow": "- Habitar la naturaleza",
    "glamping.title": " Glamping<br><em>Regenerativo</em>",
    "glamping.p1": " Nuestro alojamiento ofrece la experiencia de habitar una yurta en un entorno natural diseñado desde la permacultura y que ha sido regenerado desde hace 7 años mediante jardines agroforestales, especies nativas y prácticas de restauración ecológica.",
    "glamping.p2": "Contamos con dos yurtas construidas artesanalmente con materiales naturales y reciclables, equipadas con cocina y baño privado, calefacción, ventilación y espacios exteriores para descansar, contemplar la naturaleza y compartir alrededor del fuego.",
    "glamping.p3": "Cada detalle ha sido pensado con cuidado, integrando artesanías locales y objetos elaborados a mano que reflejan nuestro compromiso con la belleza, la simplicidad y el consumo consciente.",
       "glamping.p4": "La experiencia incluye la posibilidad de recorrer el bosque y el río de Santa Ana, disfrutar de la playa, visitar la huerta agroecológica, participar en talleres y conocer prácticas regenerativas que forman parte de la vida cotidiana del proyecto.",
    "glamping.p5": "Más que un alojamiento, proponemos una experiencia de conexión profunda con la naturaleza, donde cada visita contribuye al cuidado y regeneración del lugar.",
    "glamping.cta": "Ver disponibilidad",
    "glamping.yurta1.title": "Yurta Ceibo",
    "glamping.yurta1.p1": "Un refugio circular, cálido y acogedor, construido artesanalmente con materiales naturales y detalles que celebran la belleza de lo hecho a mano.",
    "glamping.yurta1.p2": "Su claraboya móvil permite abrir el techo y contemplar el cielo y las estrellas desde el interior.",
    "glamping.yurta1.p3": "Un espacio para descansar, conectar con la naturaleza y disfrutar de una experiencia diferente.",
    "glamping.yurta1.li1": "Cocina y baño privado",
    "glamping.yurta1.li2": "Estufa a leña + aire acondicionado",
    "glamping.yurta1.li3": "Baño privado con atención al detalle",
    "glamping.yurta1.li4": "Claraboya para observar el cielo",
    "glamping.yurta1.li5": "Sistema ecológico de saneamiento de aguas",
    "glamping.yurta1.li6": "Zona de compostaje",
    "glamping.yurta1.li7": "Jardín con fogón y pérgola",
    "glamping.yurta1.li8": "Ropa de cama y toallas incluidas",
    "glamping.yurta2.title": "Yurta Canelón",
    "glamping.yurta2.p1": "Un refugio circular de espíritu rústico y sencillo, construido artesanalmente con materiales naturales y reciclados, en contacto directo con la naturaleza.",
    "glamping.yurta2.p2": "Capacidad hasta 4 personas.",
    "glamping.yurta2.li1": "Cocina y baño seco privado",
    "glamping.yurta2.li2": "Estufa a leña + ventilador",
    "glamping.yurta2.li3": "Claraboya para observar el cielo",
    "glamping.yurta2.li4": "Sistema ecológico de saneamiento de aguas",
    "glamping.yurta2.li5": "Zona de compostaje",
    "glamping.yurta2.li6": "Jardín exterior con parrilla y pérgola",
    "glamping.yurta2.li7": "Ropa de cama y toallas incluidas",

    "glamping.yurta2.p3": "Un lugar para bajar el ritmo, habitar con sencillez y disfrutar de la vida al aire libre.",




    "serv.eyebrow": "— Experiencias",
    "serv.title": "Un espacio vivo de<br><em>aprendizaje y cultura</em>",
    "serv.p": "Desarrollamos propuestas que integran naturaleza, regeneración, aprendizaje, cultura y bienestar, fortaleciendo el vínculo entre las personas y el territorio.",
    "serv.1.t": "Talleres & Experiencias Regenerativas",
    "serv.1.d": "Diseñamos y facilitamos talleres y experiencias inspirados en los diferentes pétalos de la Permacultura: bioconstrucción, huerta agroecológica, agricultura sintropica, saneamiento ecológico de aguas residuales, plantas medicinales, ecología de las relaciones y otros saberes que nos ayudan a vivir de manera más consciente y en vínculo con nuestro entorno.",
    "serv.2.t": "Actividades Culturales y Artísticas",
    "serv.2.d": "Creamos espacios para el encuentro entre arte, cultura y naturaleza. Organizamos talleres, exposiciones, encuentros y experiencias que despiertan la creatividad, fortalecen los vínculos y nos invitan a mirar el mundo desde nuevas perspectivas.",
    "serv.3.t": "Bosque-Huerta Agroecológica",
    "serv.3.d": "Nuestra huerta es también un espacio de aprendizaje. Podés recorrerla, conocer cómo cultivamos, cosechar alimentos y, cuando la propuesta lo permite, poner las manos en la tierra y participar activamente de sus procesos.",
    "serv.4.t": "Voluntariado",
    "serv.4.d": "Recibimos personas de diferentes lugares interesadas en compartir y aprender junto a nosotros. Buscamos especialmente voluntari@s con experiencia o interés en permacultura, bioconstrucción y huerta agroecológica, que quieran involucrarse en las distintas tareas y procesos del proyecto.",
    "serv.5.t": "Visitas guiadas",
    "serv.5.d": "Abrimos las puertas de Timbó para quienes quieran conocer de cerca nuestra experiencia. Realizamos recorridos por el espacio y conversaciones sobre permacultura, diseño regenerativo y las prácticas que hemos desarrollado a lo largo de estos años.",
    "serv.6.t": "Café & Tienda Consciente",
    "serv.6.d": "Próximamente inauguraremos nuestro café cultural: un nuevo espacio de encuentro y una plataforma para propuestas culturales y regenerativas. La tienda ofrecerá una selección de productos locales, artesanales y naturales, buscando promover formas de consumo más conscientes y responsables, al mismo tiempo que apoyamos la economía local y solidaria.",
    "tall.eyebrow": "— Talleres & Eventos",
    "tall.title": "Próximas<br><em>experiencias</em>",
    "tall.p": "Talleres, encuentros y experiencias para conectar con la tierra, los saberes y la comunidad. Cupos limitados.",
    "tall.filtro.todos": "Todos",
    "tall.filtro.taller": "Talleres",
    "tall.filtro.evento": "Eventos",
    "tall.filtro.experiencia": "Experiencias",
    "tall.empty": "Por el momento no hay talleres ni eventos programados. Seguinos en Instagram para enterarte de las próximas actividades.",
    "tall.empty.cat": "No hay actividades programadas en esta categoría por el momento.",
    "cat.eyebrow": "— HERBARIOS TIMBÓ",
    "cat.title": "Nuestro<br><em>catálogo</em>",
    "cat.p": "Productos elaborados con amor y respeto por la naturaleza. <br> Hechos a mano con plantas medicinales de nuestra huerta.",
    "cat.buscar": "Buscar:",
    "cat.buscar.ph": "Nombre o descripción...",
    "cat.categoria": "Categoría:",
    "cat.cat.todos": "Todas las categorías",
    "cat.cat.aceites": "Aceites",
    "cat.cat.pomadas": "Pomadas",
    "cat.cat.jabones": "Jabones",
    "cat.cat.tinturas": "Tinturas",
    "cat.cat.sahunos": "Sahúmos",
    "cat.cat.hierbas": "Hierbas Medicinales",
    "cat.cat.semillas": "Semillas y Plantines",
    "cat.orden": "Ordenar por:",
    "cat.orden.relevancia": "Relevancia",
    "cat.orden.nombre-asc": "Nombre (A–Z)",
    "cat.orden.nombre-desc": "Nombre (Z–A)",
    "cat.orden.precio-asc": "Precio (menor a mayor)",
    "cat.orden.precio-desc": "Precio (mayor a menor)",
    "cat.reset": "Limpiar filtros",
    "cat.contador": "Mostrando {n} productos",
    "cat.contador.1": "Mostrando 1 producto",
    "cat.vacio.t": "No encontramos productos",
    "cat.vacio.p": "Probá con otros filtros o limpiá la búsqueda.",
    "cat.vacio.btn": "Ver todos los productos",
    "cat.stock": "Sin stock",
    "cat.agregar": "Agregar",
    "cat.no.disponible": "No disponible",
    "quienes.eyebrow": "— Quiénes somos",
    "quienes.title": "Julia &<br><em>Martín</em>",
    "quienes.p1": "Espacio Timbó nació en 2019 como un proyecto de vida familiar impulsado por el deseo de encontrar formas más conscientes y regenerativas de habitar el mundo. Desde entonces, hemos dedicado nuestro tiempo y energía a diseñar, construir y cuidar este territorio, integrando permacultura, bioconstrucción, turismo regenerativo, educación ambiental y cultura.",
    "quienes.p2": "Creemos en una forma de vida basada en la simplicidad, la autosuficiencia, la recuperación de saberes y oficios tradicionales, y el aprendizaje continuo junto a la naturaleza. Espacio Timbó es un laboratorio vivo de experimentación, donde buscamos demostrar que es posible regenerar los ecosistemas mientras fortalecemos los vínculos humanos y comunitarios.",
    "quienes.quote": '"Un proyecto de vida que nace del deseo de vivir en coherencia con nuestros valores."',
    "bio.rol.julia": "Antropóloga · Permacultora · Fotógrafa",
    "bio.text.julia": "Antropóloga y politóloga graduada en la Universidad de los Andes (Colombia), con Maestría en Medio Ambiente en la Universidad Complutense de Madrid. Trabajó en investigación socioambiental con el Instituto Humboldt, FAO y el Programa Mundial de Alimentos. Desde 2019 impulsa Espacio Timbó integrando permacultura, bioconstrucción y diseño agroforestal.",
    "bio.rol.martin": "Permacultor · Carpintero · Diseñador",
    "bio.text.martin": "Permacultor, carpintero, herrero y constructor principal de la infraestructura de Espacio Timbó. Diseñador gráfico y programador web de formación, con experiencia en electricidad, sanitaria y soluciones para proyectos sustentables. Ha participado en voluntariados y aprendizajes vinculados a la permacultura en Latinoamérica.",


    "res.eyebrow": "— Reseñas",
    "res.title": " Lo que dicen nuestros <br><em>huéspedes</em>",
    "res.btn": "Ver todas las reseñas",
    "reservas.eyebrow": "— Reservas",
    "reservas.title": "Planificá<br><em>tu experiencia</em>",
    "reservas.checkin": "Check-in / Check-out",
    "reservas.min": "Estadía mínima",
    "reservas.p": "Verificá la disponibilidad de las yurtas y envianos tu solicitud.<br> Te respondemos en menos de 24 horas.",
    "reservas.yurta.eyebrow": "— Seleccione tu fecha de llegada y salida",
    "reservas.boton": "Reservar",
    "reservas.yurta1": "Yurta Ceibo",
    "reservas.yurta2": "Yurta Canelón",
    "reservas.personas": "2 personas",
    "reservas.sync": "Sincronizado",
    "reservas.sync.loading": "Sincronizando...",
    "reservas.sync.error.short": "Sin conexión",
    "reservas.sync.error": "No se pudo verificar la disponibilidad. Consultanos antes de enviar una solicitud.",
    "reservas.leyenda.libre": "Disponible",
    "reservas.leyenda.ocupado": "Ocupado",
    "reservas.leyenda.sel": "Seleccionado",
    "reservas.mes.anterior": "Mes anterior",
    "reservas.mes.siguiente": "Mes siguiente",
    "reservas.llegada": "Llegada",
    "reservas.salida": "Salida",
    "reservas.noches": "Noches",
    "reservas.form.eyebrow": "— Solicitud de reserva",
    "reservas.form.nombre": "Nombre completo *",
    "reservas.form.nombre.ph": "Tu nombre",
    "reservas.form.email": "Correo electrónico *",
    "reservas.form.email.ph": "tu@correo.com",
    "reservas.form.whatsapp": "WhatsApp / Teléfono",
    "reservas.form.personas": "Cantidad de personas",
    "reservas.form.personas.sel": "Seleccionar",
    "reservas.form.personas.1": "1 persona",
    "reservas.form.personas.2": "2 personas",
    "reservas.form.personas.3": "3–4 personas (2 yurtas)",
    "reservas.form.yurta": "Yurta seleccionada",
    "reservas.form.yurta.ph": "Elegí una yurta →",
    "reservas.form.noches": "Cantidad de noches",
    "reservas.form.llegada": "Fecha de llegada",
    "reservas.form.llegada.ph": "Seleccioná en el calendario",
    "reservas.form.salida": "Fecha de salida",
    "reservas.form.pago": "Método de pago para la seña",
    "reservas.form.mensaje": "Mensaje",
    "reservas.form.mensaje.ph": "Contanos sobre tu visita, preguntas o lo que necesites saber…",
    "reservas.form.submit": "Enviar reserva",
    "reservas.form.note": "Respondemos en menos de 24 horas por correo o WhatsApp.",
    "reservas.pago.t": "Seña para confirmar reserva",
    "reservas.pago.p": "Para confirmar tu reserva se requiere abonar el <strong>50% del total por adelantado</strong>. El saldo restante se abona al momento del check-in. Una vez recibida tu consulta te enviamos el monto y el link de pago correspondiente.",
    "reservas.pago.nota": "Podés indicar tu método preferido en el mensaje o seleccionarlo arriba, antes de enviar la solicitud.",
    "reservas.success": "¡Gracias por tu reserva! Te responderemos pronto para confirmar disponibilidad.",
    "contacto.eyebrow": "— Contacto",
    "contacto.title": "Hablemos",
        "contacto.map": "Estamos ubicados en Balneario Santa Ana, Colonia. </br>         A 20 km. de Colonia del Sacramento, a 1 hora de Buenos Aires y a 2 horas de Montevideo.6",
    "carrito.t": "🛒 Tu Carrito",
    "carrito.vacio": "El carrito está vacío",
    "carrito.total": "Total:",
    "carrito.enviar": "Enviar pedido por email",
    "carrito.nombre": "Nombre y apellido",
    "carrito.email": "Email",
    "carrito.celular": "Celular",
    "footer.copy": "© 2025 Espacio Timbó · Santa Ana, Colonia, Uruguay",

  },
   en: {
    "nav.proyecto": "The Project",
    "nav.glamping": "Glamping",
    "nav.servicios": "Experiences",
    "nav.talleres": "Workshops",
    "nav.catalogo": "Catalog",
    "nav.quienes": "About us",
    "nav.reservar": "Book now",

    "hero.quote": '"Regenerating the land is also regenerating the way we inhabit it."',
    "hero.cta1": "Book your stay",
    "hero.cta2": "Discover the project",

    "que.eyebrow": "— What is ESPACIO TIMBÓ",                          // ← ACTUALIZADO (antes: "— What is it")
    "que.title": "A <em>regenerative</em><br>project",
    "que.p1": "Espacio Timbó is a regenerative project located on the coast of Colonia, Uruguay, that integrates lodging, education, art, permaculture and ecological design. It was born with the purpose of contributing to the ecosocial regeneration of the territory we inhabit, promoting ways of life in harmony with nature and strengthening the bond between people and their environment.",  // ← ACTUALIZADO (agregado: "and strengthening the bond...")
    "que.p2": "Our space is designed under permaculture and regeneration principles, incorporating natural building, organic farming, ecological sanitation systems, responsible waste management and gardens that promote biodiversity. Every element of the place seeks to demonstrate that it is possible to inhabit consciously, reducing impacts and generating benefits for the land and the community.",  // ← ACTUALIZADO (fusionado p2+p3 del original)
    "que.p3": "Between the forest, the river and Santa Ana beach, we offer lodging experiences in yurts built with natural materials, as well as workshops, gatherings and activities related to caring for nature, community learning and integral well-being.",  // ← NUEVO
    "que.p4": "More than a tourist destination, Espacio Timbó is an invitation to reconnect with the rhythms of nature, enjoy simplicity and actively participate in building a more regenerative future.",  // ← NUEVO

    "frase": '"We put life at the center to regenerate the territory we inhabit and the bond we have with it."',

    "glamping.eyebrow": "— Inhabiting nature",                          // ← ACTUALIZADO (guión normal)
    "glamping.title": "Regenerative<br><em>Glamping</em>",              // ← ACTUALIZADO (sin espacio inicial)
    "glamping.p1": "Our lodging offers the experience of inhabiting a yurt in a natural environment designed from permaculture, regenerated over the past 7 years through agroforestry gardens, native species and ecological restoration practices.",  // ← ACTUALIZADO
    "glamping.p2": "We have two yurts handcrafted with natural and recyclable materials, equipped with a kitchen and private bathroom, heating, ventilation and outdoor spaces to rest, contemplate nature and share around the fire.",
    "glamping.p3": "Every detail has been thoughtfully designed, integrating local crafts and handmade objects that reflect our commitment to beauty, simplicity and conscious consumption.",  // ← NUEVO
    "glamping.p4": "The experience includes the possibility of exploring the forest and river of Santa Ana, enjoying the beach, visiting the agroecological garden, taking part in workshops and learning about regenerative practices that are part of the project's daily life.",  // ← NUEVO
    "glamping.p5": "More than a place to stay, we offer an experience of deep connection with nature, where every visit contributes to the care and regeneration of the place.",  // ← NUEVO
    "glamping.cta": "Check availability",

    "glamping.yurta1.title": "Ceibo Yurt",                              // ← ACTUALIZADO (era "Yurta Ceibo")
    "glamping.yurta1.p1": "A circular, warm and welcoming refuge, handcrafted with natural materials and details that celebrate the beauty of handmade things.",  // ← ACTUALIZADO
    "glamping.yurta1.p2": "Its movable skylight allows you to open the roof and contemplate the sky and the stars from inside.",  // ← ACTUALIZADO
    "glamping.yurta1.p3": "A space to rest, connect with nature and enjoy a different experience.",  // ← NUEVO
    "glamping.yurta1.li1": "Kitchen and private bathroom",              // ← ACTUALIZADO
    "glamping.yurta1.li2": "Wood stove + air conditioning",             // ← ACTUALIZADO
    "glamping.yurta1.li3": "Private bathroom with attention to detail",
    "glamping.yurta1.li4": "Skylight to observe the sky",               // ← ACTUALIZADO
    "glamping.yurta1.li5": "Ecological water sanitation system",        // ← NUEVO
    "glamping.yurta1.li6": "Composting area",                            // ← NUEVO
    "glamping.yurta1.li7": "Garden with fire pit and pergola",           // ← ACTUALIZADO
    "glamping.yurta1.li8": "Bedding and towels included",                // ← NUEVO

    "glamping.yurta2.title": "Canelón Yurt",                            // ← ACTUALIZADO
    "glamping.yurta2.p1": "A circular refuge with a rustic and simple spirit, handcrafted with natural and recycled materials, in direct contact with nature.",  // ← ACTUALIZADO
    "glamping.yurta2.p2": "Capacity up to 4 people.",                    // ← NUEVO
    "glamping.yurta2.li1": "Kitchen and private dry toilet",             // ← ACTUALIZADO
    "glamping.yurta2.li2": "Wood stove + fan",                           // ← ACTUALIZADO
    "glamping.yurta2.li3": "Skylight to observe the sky",                // ← NUEVO
    "glamping.yurta2.li4": "Ecological water sanitation system",         // ← NUEVO
    "glamping.yurta2.li5": "Composting area",                             // ← NUEVO
    "glamping.yurta2.li6": "Outdoor garden with grill and pergola",      // ← ACTUALIZADO
    "glamping.yurta2.li7": "Bedding and towels included",                 // ← NUEVO
    "glamping.yurta2.p3": "A place to slow down, live simply and enjoy outdoor life.",  // ← NUEVO

    /* ═══ EXPERIENCES · EN ═══ */
    "serv.eyebrow": "— Experiences",
    "serv.title": "A living space of<br><em>learning and culture</em>",
    "serv.p": "We develop proposals that integrate nature, regeneration, learning, culture and well-being, strengthening the bond between people and the territory.",

    "serv.1.t": "Regenerative Workshops & Experiences",
    "serv.1.d": "We design and facilitate workshops and experiences inspired by the different petals of Permaculture: natural building, agroecological gardening, syntropic agriculture, ecological wastewater sanitation, medicinal plants, the ecology of relationships and other knowledge that helps us live more consciously and in connection with our environment.",  // ← ACTUALIZADO (traducción completa)

    "serv.2.t": "Cultural and Artistic Activities",
    "serv.2.d": "We create spaces for the encounter between art, culture and nature. We organize workshops, exhibitions, gatherings and experiences that awaken creativity, strengthen bonds and invite us to look at the world from new perspectives.",  // ← ACTUALIZADO

    "serv.3.t": "Agroecological Forest-Garden",
    "serv.3.d": "Our garden is also a learning space. You can walk through it, learn how we grow, harvest food and, when the proposal allows, put your hands in the soil and actively take part in its processes.",  // ← ACTUALIZADO

    "serv.4.t": "Volunteering",
    "serv.4.d": "We welcome people from different places interested in sharing and learning alongside us. We especially look for volunteers with experience or interest in permaculture, natural building and agroecological gardening, who want to get involved in the different tasks and processes of the project.",  // ← ACTUALIZADO

    "serv.5.t": "Guided visits",
    "serv.5.d": "We open the doors of Timbó to those who want to learn about our experience up close. We lead tours of the space and conversations about permaculture, regenerative design and the practices we have developed over the years.",  // ← ACTUALIZADO

    "serv.6.t": "Conscious Café & Shop",
    "serv.6.d": "We will soon open our cultural café: a new meeting space and a platform for cultural and regenerative proposals. The shop will offer a selection of local, artisanal and natural products, seeking to promote more conscious and responsible forms of consumption, while supporting the local and solidarity economy.",  // ← ACTUALIZADO

    "tall.eyebrow": "— Workshops & Events",
    "tall.title": "Upcoming<br><em>experiences</em>",
    "tall.p": "Workshops, gatherings and experiences to connect with the land, knowledge and community. Limited spots.",
    "tall.filtro.todos": "All",
    "tall.filtro.taller": "Workshops",
    "tall.filtro.evento": "Events",
    "tall.filtro.experiencia": "Experiences",
    "tall.empty": "There are no workshops or events scheduled at the moment. Follow us on Instagram to find out about upcoming activities.",
    "tall.empty.cat": "No activities scheduled in this category at the moment.",

    "cat.eyebrow": "— TIMBÓ HERBARIUM",                                // ← ACTUALIZADO (era "— Products")
    "cat.title": "Our<br><em>catalog</em>",
    "cat.p": "Products made with love and respect for nature. <br> Handmade with medicinal plants from our garden.",  // ← ACTUALIZADO (era "natural ingredients and artisanal processes")
    "cat.buscar": "Search:",
    "cat.buscar.ph": "Name or description...",
    "cat.categoria": "Category:",
    "cat.cat.todos": "All categories",
    "cat.cat.aceites": "Oils",
    "cat.cat.pomadas": "Ointments",
    "cat.cat.jabones": "Soaps",
    "cat.cat.tinturas": "Tinctures",
    "cat.cat.sahunos": "Smudge sticks",
    "cat.cat.hierbas": "Medicinal Herbs",
    "cat.cat.semillas": "Seeds and Seedlings",
    "cat.orden": "Sort by:",
    "cat.orden.relevancia": "Relevance",
    "cat.orden.nombre-asc": "Name (A–Z)",
    "cat.orden.nombre-desc": "Name (Z–A)",
    "cat.orden.precio-asc": "Price (low to high)",
    "cat.orden.precio-desc": "Price (high to low)",
    "cat.reset": "Clear filters",
    "cat.contador": "Showing {n} products",
    "cat.contador.1": "Showing 1 product",
    "cat.vacio.t": "No products found",
    "cat.vacio.p": "Try other filters or clear the search.",
    "cat.vacio.btn": "See all products",
    "cat.stock": "Out of stock",
    "cat.agregar": "Add",
    "cat.no.disponible": "Not available",

    /* ═══ ABOUT US · EN ═══ */
    "quienes.eyebrow": "— About us",
    "quienes.title": "Julia &<br><em>Martín</em>",
    "quienes.p1": "Espacio Timbó was born in 2019 as a family life project driven by the desire to find more conscious and regenerative ways of inhabiting the world. Since then, we have dedicated our time and energy to designing, building and caring for this territory, integrating permaculture, natural building, regenerative tourism, environmental education and culture.",  // ← ACTUALIZADO
    "quienes.p2": "We believe in a way of life based on simplicity, self-sufficiency, the recovery of traditional knowledge and crafts, and continuous learning alongside nature. Espacio Timbó is a living laboratory of experimentation, where we seek to demonstrate that it is possible to regenerate ecosystems while strengthening human and community bonds.",  // ← ACTUALIZADO
    "quienes.quote": '"A life project born from the desire to live in coherence with our values."',
    "bio.rol.julia": "Anthropologist · Permaculturist · Photographer",
    "bio.text.julia": "Anthropologist and politologist graduated in the University of the Andes (Colombia), with a Master in Medio Ambiente in the Universidad Complutense de Madrid. Worked in socio-environmental research with the Instituto Humboldt, FAO and the Programa Mundial de Alimentos. Since 2019, he has been leading Espacio Timbó by integrating permaculture, bioconstruction and agroforestry design.",
    "bio.rol.martin": "Permaculturist · Carpenter · Designer",
    "bio.text.martin": "Permaculturist, carpenter, herdsman and main constructor of the infrastructure of Espacio Timbó. Graphic designer and web programmer with experience in electricity, sanitary and sustainable solutions for sustainable projects. He has participated in voluntary and learning activities linked to permaculture in Latin America.",
    "res.eyebrow": "— Reviews",
    "res.title": "What our<br><em>guests</em> say",
    "res.btn": "See all reviews",

    "reservas.eyebrow": "— Bookings",
    "reservas.title": "Plan<br><em>your experience</em>",
    "reservas.checkin": "Check-in / Check-out",
    "reservas.min": "Minimum stay",
    "reservas.p": "Check yurt availability and send us your request.<br> We reply in less than 24 hours.",
    "reservas.yurta.eyebrow": "— Select your check-in and check-out dates",
    "reservas.boton": "Book now",
    "reservas.yurta1": "Ceibo Yurt",
    "reservas.yurta2": "Canelón Yurt",
    "reservas.personas": "2 people",
    "reservas.sync": "Synced",
    "reservas.sync.loading": "Syncing...",
    "reservas.sync.error.short": "Offline",
    "reservas.sync.error": "Availability could not be verified. Please contact us before submitting a request.",
    "reservas.leyenda.libre": "Available",
    "reservas.leyenda.ocupado": "Booked",
    "reservas.leyenda.sel": "Selected",
    "reservas.mes.anterior": "Previous month",
    "reservas.mes.siguiente": "Next month",
    "reservas.llegada": "Arrival",
    "reservas.salida": "Departure",
    "reservas.noches": "Nights",
    "reservas.form.eyebrow": "— Booking request",
    "reservas.form.nombre": "Full name *",
    "reservas.form.nombre.ph": "Your name",
    "reservas.form.email": "Email *",
    "reservas.form.email.ph": "you@email.com",
    "reservas.form.whatsapp": "WhatsApp / Phone",
    "reservas.form.personas": "Number of guests",
    "reservas.form.personas.sel": "Select",
    "reservas.form.personas.1": "1 person",
    "reservas.form.personas.2": "2 people",
    "reservas.form.personas.3": "3–4 people (2 yurts)",
    "reservas.form.yurta": "Selected yurt",
    "reservas.form.yurta.ph": "Choose a yurt →",
    "reservas.form.noches": "Number of nights",
    "reservas.form.llegada": "Arrival date",
    "reservas.form.llegada.ph": "Select on the calendar",
    "reservas.form.salida": "Departure date",
    "reservas.form.pago": "Payment method for the deposit",
    "reservas.form.mensaje": "Message",
    "reservas.form.mensaje.ph": "Tell us about your visit, questions or anything you need to know…",
    "reservas.form.submit": "Send booking",
    "reservas.form.note": "We reply in less than 24 hours by email or WhatsApp.",
    "reservas.pago.t": "Deposit to confirm booking",
    "reservas.pago.p": "To confirm your booking, a <strong>50% deposit in advance</strong> is required. The remaining balance is paid at check-in. Once we receive your request, we will send you the amount and the corresponding payment link.",
    "reservas.pago.nota": "You can indicate your preferred method in the message or select it above, before sending the request.",
    "reservas.success": "Thank you for your booking! We will reply soon to confirm availability.",

    "contacto.eyebrow": "— Contact",
    "contacto.title": "Let's talk",
    "contacto.map": "We are located in Balneario Santa Ana, Colonia. </br> A 20 km. from Colonia del Sacramento, 1 hour from Buenos Aires and 2 hours from Montevideo.",
    "carrito.t": "🛒 Your Cart",
    "carrito.vacio": "Your cart is empty",
    "carrito.total": "Total:",
    "carrito.enviar": "Send order by email",
    "carrito.nombre": "Full name",
    "carrito.email": "Email",
    "carrito.celular": "Phone",

    "footer.copy": "© 2025 Espacio Timbó · Santa Ana, Colonia, Uruguay"
  }
};

var idiomaActual = localStorage.getItem('timbo_idioma') || 'es';

function t(key) {
  return (TRADUCCIONES[idiomaActual] && TRADUCCIONES[idiomaActual][key]) || TRADUCCIONES.es[key] || key;
}

function detectarIdiomaPorURL() {
  const path = window.location.pathname;
  if (path.startsWith('/en')) return 'en';
  if (path.startsWith('/es')) return 'es';
  return null;
}

function aplicarIdioma(lang, { renderComponents = true } = {}) {
  idiomaActual = lang;
  localStorage.setItem('timbo_idioma', lang);

  document.documentElement.lang = lang;

  // Cambiar la URL para que sea compartible
  let basePath = window.location.pathname
    .replace(/\/en\/?$/, '')
    .replace(/\/es\/?$/, '')
    .replace(/\/$/, ''); // quitar slash final si quedó uno

  const newPath = lang === 'en' ? `${basePath}/en` : (basePath || '/');

  if (window.location.pathname !== newPath) {
    window.history.pushState({ lang }, '', newPath);
  }

  // Actualizar todos los elementos con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (translation) el.innerHTML = translation;
  });

  // Actualizar placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translation = t(key);
    if (translation) el.placeholder = translation;
  });

  // Actualizar el botón del selector
  const langBtn = document.getElementById('navLangCurrent');
  if (langBtn) langBtn.textContent = lang.toUpperCase();

  // Actualizar opciones activas del menú
  document.querySelectorAll('.nav-lang-opt').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  if (renderComponents) {
    if (typeof renderEventos === 'function') renderEventos('todos');
    if (typeof renderizarProductos === 'function') renderizarProductos();
    if (typeof actualizarCarrito === 'function') actualizarCarrito();
    if (typeof renderizarFiltroCategorias === 'function') renderizarFiltroCategorias();
    if (typeof renderizarCalendarios === 'function') renderizarCalendarios();
    if (typeof actualizarResumenCalendario === 'function') {
      [1, 2].forEach(actualizarResumenCalendario);
    }
  }

  // Cerrar menú
  const langWrapper = document.getElementById('navLang');
  if (langWrapper) langWrapper.classList.remove('open');
}

function initLangSelector({ renderComponents = true } = {}) {
  const langWrapper = document.getElementById('navLang');
  const langBtn = document.getElementById('navLangBtn');
  const langMenu = document.getElementById('navLangMenu');
  if (!langWrapper || !langBtn || !langMenu) return;

  // Toggle del menú de idiomas — independiente del hamburger
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    const isOpen = langWrapper.classList.toggle('open');
    langBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Selección de idioma
  langMenu.querySelectorAll('.nav-lang-opt').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      const lang = btn.dataset.lang;
      langWrapper.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
      aplicarIdioma(lang);
    });
  });

  // Cerrar al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (!langWrapper.contains(e.target)) {
      langWrapper.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Cerrar con ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      langWrapper.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Prioridad: URL > localStorage > español
  const urlLang = detectarIdiomaPorURL();
  const langFinal = urlLang || localStorage.getItem('timbo_idioma') || 'es';
  aplicarIdioma(langFinal, { renderComponents });

  // Botón atrás del navegador
  window.addEventListener('popstate', () => {
    const urlLang = detectarIdiomaPorURL();
    if (urlLang) aplicarIdioma(urlLang);
  });
}
// Cerrar el menú de idioma al hacer scroll en móvil
window.addEventListener('scroll', () => {
  const langWrapper = document.getElementById('navLang');
  if (langWrapper && langWrapper.classList.contains('open')) {
    langWrapper.classList.remove('open');
    const btn = document.getElementById('navLangBtn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}, { passive: true });

// Exponer globalmente por si se llama desde HTML
window.aplicarIdioma = aplicarIdioma;
window.t = t;
window.initLangSelector = initLangSelector;
window.detectarIdiomaPorURL = detectarIdiomaPorURL;

/* ─── MODAL DE PEDIDO ─── */
function abrirModalPedido() {
  if (carrito.length === 0) {
    mostrarNotificacion('⚠️ El carrito está vacío');
    return;
  }
  // Cerrar el carrito
  const panel = document.getElementById('carrito-panel-header');
  if (panel) panel.hidden = true;

  // Abrir el modal
  const modal = document.getElementById('modal-pedido');
  if (modal) modal.hidden = false;

  // Focus en el primer campo
  setTimeout(() => {
    const input = document.getElementById('carrito-nombre');
    if (input) input.focus();
  }, 100);
}

function cerrarModalPedido() {
  const modal = document.getElementById('modal-pedido');
  if (modal) modal.hidden = true;
}

// Cerrar modal con ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const modal = document.getElementById('modal-pedido');
    if (modal && !modal.hidden) {
      modal.hidden = true;
    }
  }
});





/* ═══════════════════════════════════════════════════════════════
   MODAL DE PRODUCTO · Slideshow manual + Add to cart
   ═══════════════════════════════════════════════════════════════ */
const modalProdState = {
  producto: null,
  slideActual: 0,
  totalSlides: 0
};

function abrirModalProducto(productoId) {
  const lista = (window.productos && window.productos.length) ? window.productos : PRODUCTOS_BASE;
  const producto = lista.find(p => p.id === productoId);
  if (!producto) return;

  modalProdState.producto = producto;
  modalProdState.slideActual = 0;

  // Imágenes: si tiene array `imagenes`, usarlas; si no, solo la principal
  const imagenes = (producto.imagenes && producto.imagenes.length)
    ? producto.imagenes
    : [producto.imagen];

  modalProdState.totalSlides = imagenes.length;

  // ── Render slides ──
  const slidesEl = document.getElementById('modal-prod-slides');
  if (slidesEl) {
    slidesEl.innerHTML = imagenes.map((src, i) => `
      <div class="modal-prod-slide ${i === 0 ? 'is-active' : ''}" data-index="${i}">
        <img src="${src}" alt="${producto.nombre} - imagen ${i + 1}"
             onerror="this.src='assets/images/productos/placeholder.jpg'">
      </div>
    `).join('');
  }

  // ── Render dots ──
  const dotsEl = document.getElementById('modal-prod-dots');
  if (dotsEl) {
    if (imagenes.length > 1) {
      dotsEl.hidden = false;
      dotsEl.innerHTML = imagenes.map((_, i) => `
        <button class="modal-prod-dot ${i === 0 ? 'is-active' : ''}"
                type="button" data-dot="${i}" aria-label="Ir a imagen ${i + 1}"></button>
      `).join('');
    } else {
      dotsEl.hidden = true;
      dotsEl.innerHTML = '';
    }
  }

  // ── Mostrar/ocultar flechas si hay 1 sola imagen ──
  const prevBtn = document.getElementById('modal-prod-prev');
  const nextBtn = document.getElementById('modal-prod-next');
  const mostrarNav = imagenes.length > 1;
  if (prevBtn) prevBtn.hidden = !mostrarNav;
  if (nextBtn) nextBtn.hidden = !mostrarNav;

  // ── Rellenar info ──
  document.getElementById('modal-prod-categoria').textContent = producto.categoria || '';
  document.getElementById('modal-prod-nombre').textContent = producto.nombre || '';
  document.getElementById('modal-prod-precio').textContent = `$${producto.precio}`;

  // Descripción larga si existe, si no la corta
  const descLarga = producto.descripcionLarga || producto.descripcion || '';
  document.getElementById('modal-prod-descripcion').textContent = descLarga;

  // ── Stock / botón agregar ──
  const btnAgregar = document.getElementById('modal-prod-agregar');
  const stockEl = document.getElementById('modal-prod-stock');
  const tieneStock = producto.stock !== false;

  if (btnAgregar) {
    btnAgregar.disabled = !tieneStock;
    btnAgregar.innerHTML = tieneStock
      ? '<i class="fas fa-plus"></i> Agregar al carrito'
      : '<i class="fas fa-times"></i> No disponible';
    btnAgregar.onclick = () => {
      agregarAlCarrito(producto.id);
    };
  }

  if (stockEl) {
    stockEl.textContent = tieneStock ? '✓ Disponible' : 'Sin stock';
    stockEl.classList.toggle('ok', tieneStock);
  }

  // ── Abrir modal ──
  const modal = document.getElementById('modal-producto');
  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
}

function cerrarModalProducto() {
  const modal = document.getElementById('modal-producto');
  if (modal) modal.hidden = true;
  document.body.style.overflow = '';
  modalProdState.producto = null;
  modalProdState.slideActual = 0;
}

function irASlideModal(index) {
  const slides = document.querySelectorAll('#modal-prod-slides .modal-prod-slide');
  const dots = document.querySelectorAll('#modal-prod-dots .modal-prod-dot');
  if (!slides.length) return;

  const total = slides.length;
  const nuevo = (index + total) % total;

  slides[modalProdState.slideActual]?.classList.remove('is-active');
  dots[modalProdState.slideActual]?.classList.remove('is-active');

  modalProdState.slideActual = nuevo;

  slides[nuevo]?.classList.add('is-active');
  dots[nuevo]?.classList.add('is-active');
}
function initModalProductoListeners() {
  // ── Cerrar modal: click en cualquier elemento con [data-cerrar-modal] ──
  document.addEventListener('click', (e) => {
    // Cerrar con botón ✕, overlay, o cualquier [data-cerrar-modal]
    if (e.target.closest('[data-cerrar-modal]')) {
      cerrarModalProducto();
      return;
    }

    // Flechas y dots del modal (delegación)
    const modal = document.getElementById('modal-producto');
    if (!modal || modal.hidden) return;

    if (e.target.closest('#modal-prod-prev')) {
      irASlideModal(modalProdState.slideActual - 1);
      return;
    }
    if (e.target.closest('#modal-prod-next')) {
      irASlideModal(modalProdState.slideActual + 1);
      return;
    }
    const dot = e.target.closest('[data-dot]');
    if (dot) {
      irASlideModal(parseInt(dot.dataset.dot));
      return;
    }

    // Cerrar si hacen click en el overlay (fuera del contenido)
    if (e.target.classList.contains('modal-producto-overlay')) {
      cerrarModalProducto();
    }
  });

  // ── Teclado: ESC cierra, ← → navegan ──
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('modal-producto');
    if (!modal || modal.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      cerrarModalProducto();
    }
    if (e.key === 'ArrowLeft')  irASlideModal(modalProdState.slideActual - 1);
    if (e.key === 'ArrowRight') irASlideModal(modalProdState.slideActual + 1);
  });

  // ── Swipe táctil ──
  let touchStartX = 0;
  document.addEventListener('touchstart', (e) => {
    const modal = document.getElementById('modal-producto');
    if (!modal || modal.hidden) return;
    if (!e.target.closest('.modal-prod-slideshow')) return;
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const modal = document.getElementById('modal-producto');
    if (!modal || modal.hidden) return;
    if (!e.target.closest('.modal-prod-slideshow')) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) irASlideModal(modalProdState.slideActual + 1);
    else irASlideModal(modalProdState.slideActual - 1);
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════════
   19. ADMINISTRACIÓN DE CATEGORÍAS
   ═══════════════════════════════════════════════════════════════ */

// Categorías por defecto (para primera vez)
const CATEGORIAS_BASE = [
  { id: 'aceites',   label_es: 'Aceites',               label_en: 'Oils',              orden: 1 },
  { id: 'pomadas',   label_es: 'Pomadas',               label_en: 'Ointments',         orden: 2 },
  { id: 'jabones',   label_es: 'Jabones',               label_en: 'Soaps',             orden: 3 },
  { id: 'tinturas',  label_es: 'Tinturas',              label_en: 'Tinctures',         orden: 4 },
  { id: 'sahunos',   label_es: 'Sahúmos',               label_en: 'Smudge sticks',     orden: 5 },
  { id: 'hierbas',   label_es: 'Hierbas Medicinales',   label_en: 'Medicinal Herbs',   orden: 6 },
  { id: 'semillas',  label_es: 'Semillas y Plantines',  label_en: 'Seeds and Seedlings', orden: 7 }
];

let categoriasAdmin = [];

/* ─── Cargar categorías desde localStorage ─── */
function cargarCategoriasDesdeStorage() {
  const stored = localStorage.getItem('categorias_timbo');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      categoriasAdmin = Array.isArray(parsed) && parsed.length ? parsed : [...CATEGORIAS_BASE];
    } catch (e) {
      categoriasAdmin = [...CATEGORIAS_BASE];
    }
  } else {
    categoriasAdmin = [...CATEGORIAS_BASE];
  }
  // Ordenar por campo orden
  categoriasAdmin.sort((a, b) => (a.orden || 99) - (b.orden || 99));
}

/* ─── Guardar categorías en localStorage ─── */
function guardarCategoriasEnStorage() {
  localStorage.setItem('categorias_timbo', JSON.stringify(categoriasAdmin));
  renderizarFiltroCategorias();   // Actualiza el filtro del catálogo
  renderizarAdminCategorias();    // Actualiza la lista del admin
}

/* ─── Generar un ID a partir del nombre ─── */
function generarIdCategoria(label) {
  return label
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // Quitar acentos
    .replace(/[^a-z0-9]+/g, '-')       // Reemplazar no-alfanuméricos por guiones
    .replace(/^-+|-+$/g, '');          // Quitar guiones extremos
}

/* ─── Renderizar la lista de categorías en el admin ─── */
function renderizarAdminCategorias() {
  const list = document.getElementById('adminCategoriasList');
  if (!list) return;

  if (!categoriasAdmin.length) {
    list.innerHTML = '<p style="color:#8a7a6a;font-size:0.85rem;">No hay categorías. Creá la primera.</p>';
    return;
  }

  list.innerHTML = categoriasAdmin.map(cat => `
    <div class="admin-categoria-chip">
      <span>${cat.label_es}</span>
      <span class="chip-id">(${cat.id})</span>
      <div class="chip-actions">
        <button onclick="editarCategoria('${cat.id}')" title="Editar">
          <i class="fas fa-edit"></i>
        </button>
        <button class="delete" onclick="eliminarCategoria('${cat.id}')" title="Eliminar">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
}

/* ─── Abrir modal para nueva categoría ─── */
function agregarCategoria() {
  const title = document.getElementById('editCategoriaTitle');
  if (title) title.textContent = '➕ Nueva categoría';
  const form = document.getElementById('editCategoriaForm');
  if (form) form.reset();
  const idField = document.getElementById('editCategoriaId');
  if (idField) idField.value = '';
  const ordenField = document.getElementById('editCategoriaOrden');
  if (ordenField) ordenField.value = (categoriasAdmin.length + 1);
  const modal = document.getElementById('editCategoriaModal');
  if (modal) modal.hidden = false;
}

/* ─── Abrir modal para editar categoría existente ─── */
function editarCategoria(id) {
  const cat = categoriasAdmin.find(c => c.id === id);
  if (!cat) return;

  const title = document.getElementById('editCategoriaTitle');
  if (title) title.textContent = `✏️ Editar: ${cat.label_es}`;
  const idField = document.getElementById('editCategoriaId');
  if (idField) idField.value = cat.id;
  const esField = document.getElementById('editCategoriaEs');
  if (esField) esField.value = cat.label_es || '';
  const enField = document.getElementById('editCategoriaEn');
  if (enField) enField.value = cat.label_en || '';
  const ordenField = document.getElementById('editCategoriaOrden');
  if (ordenField) ordenField.value = cat.orden || 99;

  const modal = document.getElementById('editCategoriaModal');
  if (modal) modal.hidden = false;
}

/* ─── Guardar categoría (nueva o editada) ─── */
function guardarCategoria(event) {
  event.preventDefault();

  const idOriginal = document.getElementById('editCategoriaId').value.trim();
  const label_es = document.getElementById('editCategoriaEs').value.trim();
  const label_en = document.getElementById('editCategoriaEn').value.trim();
  const orden = parseInt(document.getElementById('editCategoriaOrden').value) || 99;

  if (!label_es) {
    mostrarNotificacion('⚠️ El nombre en español es obligatorio');
    return;
  }

  if (idOriginal) {
    // Editar existente
    const index = categoriasAdmin.findIndex(c => c.id === idOriginal);
    if (index !== -1) {
      categoriasAdmin[index] = { ...categoriasAdmin[index], label_es, label_en, orden };
      // Actualizar también las traducciones en memoria
      actualizarTraduccionesCategoria(idOriginal, label_es, label_en);
    }
    mostrarNotificacion(`✅ Categoría "${label_es}" actualizada`);
  } else {
    // Crear nueva
    const idNuevo = generarIdCategoria(label_es);
    if (categoriasAdmin.some(c => c.id === idNuevo)) {
      mostrarNotificacion('⚠️ Ya existe una categoría con ese nombre');
      return;
    }
    categoriasAdmin.push({ id: idNuevo, label_es, label_en, orden });
    actualizarTraduccionesCategoria(idNuevo, label_es, label_en);
    mostrarNotificacion(`✅ Categoría "${label_es}" creada`);
  }

  // Ordenar por orden
  categoriasAdmin.sort((a, b) => (a.orden || 99) - (b.orden || 99));

  guardarCategoriasEnStorage();
  cerrarEditCategoria();
}

/* ─── Eliminar categoría ─── */
function eliminarCategoria(id) {
  const cat = categoriasAdmin.find(c => c.id === id);
  if (!cat) return;

  // Verificar si hay productos en esa categoría
  const lista = (window.productos && window.productos.length) ? window.productos : PRODUCTOS_BASE;
  const productosEnCat = lista.filter(p => p.categoria === id);

  let mensaje = `¿Eliminar la categoría "${cat.label_es}"?`;
  if (productosEnCat.length > 0) {
    mensaje += `\n\n⚠️ Hay ${productosEnCat.length} producto(s) en esta categoría. Se quedarán sin categoría asignada.`;
  }

  if (!confirm(mensaje)) return;

  // Quitar categoría del array
  categoriasAdmin = categoriasAdmin.filter(c => c.id !== id);

  // Quitar la categoría de los productos que la tenían
  if (productosEnCat.length > 0) {
    productosAdmin = productosAdmin.map(p =>
      p.categoria === id ? { ...p, categoria: '' } : p
    );
    window.productos = [...productosAdmin];
    localStorage.setItem('productos_timbo', JSON.stringify(productosAdmin));
  }

  guardarCategoriasEnStorage();
  mostrarNotificacion(`🗑️ Categoría "${cat.label_es}" eliminada`);
}

/* ─── Cerrar modal de categoría ─── */
function cerrarEditCategoria() {
  const modal = document.getElementById('editCategoriaModal');
  if (modal) modal.hidden = true;
}

/* ─── Actualizar traducciones en memoria ─── */
function actualizarTraduccionesCategoria(id, label_es, label_en) {
  const clave = `cat.cat.${id}`;
  if (!TRADUCCIONES.es[clave]) TRADUCCIONES.es[clave] = label_es;
  else TRADUCCIONES.es[clave] = label_es;

  if (!TRADUCCIONES.en) TRADUCCIONES.en = {};
  TRADUCCIONES.en[clave] = label_en || label_es;
}
function renderizarSelectCategorias() {
  const selects = [
    document.getElementById('editCategoria'),
    document.getElementById('filtroCategoria')
  ];
  // Solo el del modal de edición
  const editSelect = document.getElementById('editCategoria');
  if (!editSelect) return;

  editSelect.innerHTML = categoriasAdmin
    .sort((a, b) => (a.orden || 99) - (b.orden || 99))
    .map(cat => `<option value="${cat.id}">${cat.label_es}</option>`)
    .join('');
}
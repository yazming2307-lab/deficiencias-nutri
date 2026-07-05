/* =========================================================
   DATOS DE CASOS CLÍNICOS
   Basado en hallazgos de exploración física clásicamente
   asociados a deficiencias nutrimentales. Contenido educativo,
   redactado de forma independiente (no reproduce ningún texto
   ni imagen de fuentes protegidas).
   ========================================================= */
const DEFICIENCIES = [
  "Hierro",
  "Proteína",
  "Energía-proteína",
  "Ácidos grasos esenciales",
  "Vitamina A",
  "Vitamina C",
  "Vitamina K",
  "Riboflavina (B2)",
  "Niacina (B3)",
  "Piridoxina (B6)",
  "Vitamina B12",
  "Ácido fólico (folatos)",
  "Zinc",
  "Yodo",
  "Biotina",
  "Exceso de carotenos"
];

const CASES = [
    /* ================= OJOS (caso 1) ================= */
  {
    room: "301",
    name: "Paciente femenina, 8 años",
    meta: "Referida por oftalmología",
    region: "Ojos",
    icon: "👧🏻",
    images: ["imagen1.png", "imagen2.png"],
    findings: ["Cambios en la visión, especialmente con poca luz"],
    confounders: "Otras causas no nutrimentales de alteración visual, como defectos de refracción, deben descartarse.",
    answer: ["Vitamina A"]
  },
  /* ================= BOCA (caso 1) ================= */
  {
    room: "302",
    name: "Paciente masculino, 41 años",
    meta: "Hospitalizado · Cirugía general",
    region: "Boca",
    icon: "👨🏻",
    images: ["imagen3.png", "imagen4.png"],
    findings: ["Queilosis: labios secos, con presencia de úlceras y lesiones en sentido vertical"],
    confounders: "El herpes labial, la deshidratación y otras causas medioambientales pueden producir lesiones similares en los labios.",
    answer: ["Piridoxina (B6)", "Niacina (B3)", "Riboflavina (B2)"]
  },
    /* ================= TÓRAX (1 caso) ================= */
  {
    room: "303",
    name: "Paciente masculino, 66 años",
    meta: "Hospitalizado · Nutrición enteral prolongada",
    region: "Tórax",
    icon: "👴🏻",
    images: ["imagen5.png", "imagen6.png"],
    findings: ["Reservas de músculo y grasa desgastadas en deltoides, trapecio, bíceps, tríceps, escápula y costillas"],
    confounders: "Los sujetos de complexión delgada pueden presentar una apariencia similar sin que exista una desnutrición asociada.",
    answer: ["Energía-proteína"]
  },
  /* ================= PIEL (caso 1) ================= */
  {
    room: "304",
    name: "Paciente masculino, 54 años",
    meta: "Ingreso por anemia sintomática · Sala general",
    region: "Piel",
    icon: "🧓🏻",
    images: ["imagen7.png", "imagen8.png"],
    findings: ["Piel pálida generalizada"],
    confounders: "La pérdida de sangre aguda y la falla renal también pueden producir palidez cutánea sin relación con el estado nutrimental.",
    answer: ["Hierro"]
  },
  /* ================= CUELLO (1 caso) ================= */
  {
    room: "305",
    name: "Paciente femenina, 35 años",
    meta: "Consulta externa · Endocrinología",
    region: "Cuello",
    icon: "👩🏻‍🦰",
    images: ["imagen9.png", "imagen10.png"],
    findings: ["Cuello distendido, con tiroides engrandecida a la palpación"],
    confounders: "El cáncer de tiroides puede producir un aumento de volumen localizado que debe diferenciarse de un crecimiento difuso de la glándula.",
    answer: ["Yodo"]
  },
  /* ================= OJOS (caso 2) ================= */
  {
    room: "306",
    name: "Paciente masculino, 5 años",
    meta: "Consulta externa · Pediatría",
    region: "Ojos",
    icon: "👦🏻",
    images: ["imagen11.png", "imagen12.png"],
    findings: ["Manchas de Bitot en la conjuntiva"],
    confounders: "Pueden confundirse con manchas conjuntivales de otro origen no nutrimental.",
    answer: ["Vitamina A"]
  },
  /* ================= BOCA (caso 2) ================= */
  {
    room: "307",
    name: "Paciente femenina, 52 años",
    meta: "Consulta externa · Medicina interna",
    region: "Boca",
    icon: "👵🏼",
    images: ["imagen13.png", "imagen14.png"],
    findings: ["Estomatitis angular: lesiones en las comisuras labiales"],
    confounders: "El herpes labial, la deshidratación y causas medioambientales pueden producir fisuras similares en las comisuras.",
    answer: ["Riboflavina (B2)", "Niacina (B3)", "Ácido fólico (folatos)", "Hierro", "Proteína"]
  },
  /* ================= PIEL (caso 2) ================= */
  {
    room: "308",
    name: "Paciente femenina, 38 años",
    meta: "Consulta externa · Dermatología",
    region: "Piel",
    icon: "👩🏻",
    images: ["imagen15.png", "imagen16.png"],
    findings: ["Piel descamada"],
    confounders: "Las causas medioambientales, como climas fríos o secos, pueden producir descamación cutánea similar.",
    answer: ["Ácidos grasos esenciales"]
  },
   /* ================= MÚSCULO ESQUELÉTICO (extremidades inferiores) (1 caso) ================= */
  {
    room: "309",
    name: "Paciente femenina, 79 años",
    meta: "Postrada · Cuidados prolongados",
    region: "Músculo esquelético (extremidades inferiores)",
    icon: "👩🏻‍🦳",
    images: ["imagen17.png", "imagen18.png"],
    findings: ["Reservas de masa magra y grasa desgastadas en cuádriceps y gastrocnemio, con baja movilidad"],
    confounders: "Los sujetos postrados o con baja movilidad pueden presentar depleción muscular sin que esto se asocie necesariamente a desnutrición.",
    answer: ["Energía-proteína"]
  },
  /* ================= BOCA (caso 3) ================= */
  {
    room: "310",
    name: "Paciente masculino, 63 años",
    meta: "Hospitalizado · Baja ingesta oral prolongada",
    region: "Boca",
    icon: "👨🏻‍🦳",
    images: ["imagen19.png", "imagen20.png", "imagen21.png"],
    findings: ["Glositis: lengua de color rojo carne, dolorosa; mucosas labiales de color rojo brillante; atrofia papilar y edema"],
    confounders: "Los estados de uremia, la baja higiene bucal y ciertos fármacos contra el cáncer pueden alterar la apariencia de la lengua de forma similar.",
    answer: ["Riboflavina (B2)", "Niacina (B3)", "Ácido fólico (folatos)", "Hierro", "Proteína"]
  },
   /* ================= PIEL (caso 3) ================= */
  {
    room: "311",
    name: "Paciente masculino, 47 años",
    meta: "Hospitalizado · Sangrado cutáneo espontáneo",
    region: "Piel",
    icon: "🧔🏻‍♂️",
    images: ["imagen22.png", "imagen23.png"],
    findings: ["Petequias en extremidades"],
    confounders: "Los estados de trombosis y otros trastornos de coagulación no nutrimentales deben descartarse ante este hallazgo.",
    answer: ["Vitamina C", "Vitamina K"]
  },
  /* ================= UÑAS (caso 1) ================= */
  {
    room: "312",
    name: "Paciente femenina, 44 años",
    meta: "Consulta externa · Fatiga crónica",
    region: "Uñas",
    icon: "👩🏽",
    images: ["imagen24.png", "imagen25.png"],
    findings: ["Coiloniquia: uñas en forma de cuchara"],
    confounders: "Ciertos tratamientos estéticos recientes en las uñas pueden simular esta alteración sin relación nutrimental.",
    answer: ["Hierro"]
  },
  /* ================= BOCA (caso 4) ================= */
  {
    room: "313",
    name: "Paciente femenina, 70 años",
    meta: "Hospitalizada · Pérdida de apetito",
    region: "Boca",
    icon: "👵🏻",
    images: ["imagen27.png", "imagen26.png"],
    findings: ["Cambio notorio en la percepción de los sabores"],
    confounders: "Ciertos antibióticos y fármacos contra el cáncer pueden causar alteración en la percepción de sabores.",
    answer: ["Zinc"]
  },
  /* ================= CABELLO (caso 1) ================= */
  {
    room: "314",
    name: "Niño, 6 años",
    meta: "Consulta externa · Pediatría",
    region: "Cabello",
    icon: "👦🏼",
    images: ["imagen28.png", "imagen29.png"],
    findings: ["Signo de bandera: bandas de cambio de coloración a lo largo del cabello, principalmente en niños"],
    confounders: "La quimioterapia reciente, los tintes o tratamientos de coloración capilar y causas medioambientales pueden producir cambios similares.",
    answer: ["Energía-proteína", "Biotina"]
  },
  /* ================= UÑAS (caso 2) ================= */
  {
    room: "315",
    name: "Paciente masculino, 50 años",
    meta: "Hospitalizado · Pérdida de peso reciente",
    region: "Uñas",
    icon: "👴🏽",
    images: ["imagen30.png", "imagen31.png"],
    findings: ["Rayas transversales en las uñas"],
    confounders: "Ciertos tratamientos estéticos recientes en las uñas pueden simular esta alteración sin relación nutrimental.",
    answer: ["Proteína"]
  },
  /* ================= OJOS (caso 3) ================= */
  {
    room: "316",
    name: "Paciente femenina, 6 años",
    meta: "Hospitalizada · Deterioro visual progresivo",
    region: "Ojos",
    icon: "👧🏼",
    images: ["imagen32.png", "imagen33.png"],
    findings: ["Queratomalacia: reblandecimiento de la córnea"],
    confounders: "Debe diferenciarse de otras causas de opacidad u ablandamiento corneal no relacionadas con la nutrición.",
    answer: ["Vitamina A"]
  },
  /* ================= PIEL (caso 4) ================= */
  {
    room: "317",
    name: "Paciente femenina, 61 años",
    meta: "Hospitalizada · Lesiones cutáneas difusas",
    region: "Piel",
    icon: "👵🏽",
    images: ["imagen34.jpeg", "imagen35.jpeg"],
    findings: ["Hiperqueratosis folicular / dermatitis, con posible aspecto pelagroso"],
    confounders: "Puede confundirse con dermatitis de causas medioambientales o dermatológicas no relacionadas con la nutrición.",
    answer: ["Niacina (B3)", "Riboflavina (B2)", "Piridoxina (B6)", "Vitamina A", "Zinc"]
  },
  /* ================= BOCA (caso 5) ================= */
  {
    room: "318",
    name: "Paciente masculino, 58 años",
    meta: "Consulta externa · Sequedad oral persistente",
    region: "Boca",
    icon: "👨🏻‍🦳",
    images: ["imagen36.jpeg", "imagen37.jpeg"],
    findings: ["Xerostomía: boca seca de forma persistente"],
    confounders: "Ciertos antibióticos y fármacos contra el cáncer pueden causar alteración en la percepción de sabores y sequedad similar.",
    answer: ["Zinc"]
  },
  /* ================= OJOS (caso 4) ================= */
  {
    room: "319",
    name: "Paciente masculino, 68 años",
    meta: "Consulta externa · Fatiga y palidez",
    region: "Ojos",
    icon: "👴🏾",
    images: ["imagen38.jpeg", "imagen39.jpeg"],
    findings: ["Conjuntiva pálida"],
    confounders: "La deshidratación y otras causas de anemia no nutrimental pueden producir palidez conjuntival similar.",
    answer: ["Hierro", "Ácido fólico (folatos)", "Vitamina B12"]
  },
  /* ================= CABELLO (caso 3) ================= */
  {
    room: "320",
    name: "Paciente masculino, 49 años",
    meta: "Hospitalizado · Cabello quebradizo",
    region: "Cabello",
    icon: "🧔🏽",
    images: ["imagen40.jpeg", "imagen41.jpeg"],
    findings: ["Cabello que se desprende con facilidad"],
    confounders: "La quimioterapia y los tratamientos de coloración capilar pueden producir desprendimiento similar sin relación nutrimental.",
    answer: ["Energía-proteína", "Biotina"]
  },

  /* ================= BOCA (caso 6) ================= */
  {
    room: "321",
    name: "Paciente masculino, 29 años",
    meta: "Posoperatorio · Cicatrización lenta",
    region: "Boca",
    icon: "👨🏼",
    images: ["imagen42.jpeg", "imagen43.jpeg"],
    findings: ["Encías sangrantes (escorbuto)"],
    confounders: "El retraso en la cicatrización de heridas también puede deberse a problemas de coagulación de otro origen, que deben descartarse.",
    answer: ["Vitamina C"]
  },
  /* ================= CABELLO (caso 4) ================= */
  {
    room: "323",
    name: "Paciente femenina, 8 años",
    meta: "Consulta externa · Pediatría",
    region: "Cabello",
    icon: "👧🏻",
    images: ["imagen44.png", "imagen45.png"],
    findings: ["Vello ensortijado, en forma de destapacorchos"],
    confounders: "Los tratamientos de alaciado o permanente del cabello y causas medioambientales pueden producir un aspecto similar del vello.",
    answer: ["Vitamina C"]
  },
   /* ================= UÑAS (caso 3) ================= */
  {
    room: "324",
    name: "Paciente femenina, 27 años",
    meta: "Consulta externa · Palidez referida",
    region: "Uñas",
    icon: "👱🏼‍♀️",
    images: ["imagen46.png", "imagen47.png"],
    findings: ["Uñas pálidas"],
    confounders: "Ciertos tratamientos estéticos recientes en las uñas pueden simular esta alteración sin relación nutrimental.",
    answer: ["Hierro"]
  },
  /* ================= OJOS (caso 6) ================= */
  {
    room: "325",
    name: "Paciente femenina, 55 años",
    meta: "Consulta externa · Irritación palpebral",
    region: "Ojos",
    icon: "👩🏻‍🦳",
    images: ["imagen48.png", "imagen49.png"],
    findings: ["Cuarteaduras en los ángulos de los párpados (blefaritis angular)"],
    confounders: "La blefaritis de causas infecciosas o alérgicas no nutrimentales puede producir un cuadro similar.",
    answer: ["Riboflavina (B2)", "Niacina (B3)"]
  },
  /* ================= BOCA (caso 7) ================= */
  {
    room: "326",
    name: "Paciente femenina, 45 años",
    meta: "Consulta externa · Antecedente de alcoholismo",
    region: "Boca",
    icon: "👩🏼‍🦰",
    images: ["imagen50.jpeg", "imagen51.jpeg"],
    findings: ["Estomatitis aftosa: úlceras dolorosas recurrentes en la mucosa oral"],
    confounders: "El alcoholismo, el cáncer y la enfermedad renal también se asocian a la aparición de estomatitis aftosa.",
    answer: ["Vitamina B12"]
  },
  /* ================= CABELLO (caso 2) ================= */
  {
    room: "327",
    name: "Paciente femenina, 33 años",
    meta: "Consulta externa · Caída de cabello",
    region: "Cabello",
    icon: "👱🏻‍♀️",
    images: ["imagen52.jpeg", "imagen53.jpeg"],
    findings: ["Alopecia (caída del cabello)"],
    confounders: "La quimioterapia, los tratamientos de coloración capilar y causas medioambientales pueden producir alopecia sin relación nutrimental.",
    answer: ["Energía-proteína", "Biotina"]
  },
  /* ================= OJOS (caso 7) ================= */
  {
    room: "328",
    name: "Paciente masculino, 39 años",
    meta: "Consulta externa · Cambio de coloración cutánea y ocular",
    region: "Ojos",
    icon: "🧑🏻‍🦰",
    images: ["imagen54.jpeg", "imagen55.jpeg"],
    findings: ["Color amarillo-anaranjado en piel y esclera"],
    confounders: "La hiperbilirrubinemia (ictericia) es el principal diagnóstico diferencial de este hallazgo y debe descartarse.",
    answer: ["Exceso de carotenos"]
  }
];

/* =========================================================
   CARPETA DE IMÁGENES
   Coloca tus fotos clínicas reales en una carpeta "images/"
   junto a index.html, usando estos mismos nombres de archivo
   (imagen1.jpg, imagen2.jpg, ...). Si un archivo no existe
   todavía, se muestra automáticamente un marcador de posición.
   ========================================================= */
const IMAGES_PATH = "images/";

/* =========================================================
   ESTADO DEL JUEGO
   ========================================================= */
const state = {
  solved: {},   // room -> boolean (correcta)
  streak: 0,
  completed: false
};

let carouselIndex = 0;
let currentCase = null;

const els = {
  lobby: document.getElementById('lobby-screen'),
  wardView: document.getElementById('ward-view'),
  startBtn: document.getElementById('start-round'),

  hallway: document.getElementById('hallway'),
  scoreDone: document.getElementById('score-done'),
  scoreTotal: document.getElementById('score-total'),
  scoreCorrect: document.getElementById('score-correct'),
  scorePartial: document.getElementById('score-partial'),
  scoreStreak: document.getElementById('score-streak'),
  overlay: document.getElementById('chart-overlay'),
  close: document.getElementById('chart-close'),
  room: document.getElementById('chart-room'),
  status: document.getElementById('chart-status'),
  name: document.getElementById('chart-patient-name'),
  meta: document.getElementById('chart-meta'),
  regionIcon: document.getElementById('chart-region-icon'),
  region: document.getElementById('chart-region'),
  findings: document.getElementById('chart-findings'),
  confounders: document.getElementById('chart-confounders'),
  options: document.getElementById('chart-options'),
  submit: document.getElementById('chart-submit'),
  feedback: document.getElementById('chart-feedback'),
  turno: document.getElementById('turno-hora'),

  carouselTrack: document.getElementById('carousel-track'),
  carouselPrev: document.getElementById('carousel-prev'),
  carouselNext: document.getElementById('carousel-next'),
  carouselCounter: document.getElementById('carousel-counter'),
  carouselDots: document.getElementById('carousel-dots'),

  completeOverlay: document.getElementById('complete-overlay'),
  completeCorrect: document.getElementById('complete-correct'),
  completeTotal: document.getElementById('complete-total'),
  completePercent: document.getElementById('complete-percent'),
  completeMessage: document.getElementById('complete-message'),
  completeRetry: document.getElementById('complete-retry'),
  completeClose: document.getElementById('complete-close')
};

/* =========================================================
   INICIALIZACIÓN
   ========================================================= */
function init(){
  els.scoreTotal.textContent = CASES.length;
  renderHallway();
  updateScoreboard();
  setTurno();

  els.startBtn.addEventListener('click', enterWard);

  els.close.addEventListener('click', closeChart);
  els.overlay.addEventListener('click', (e) => {
    if(e.target === els.overlay) closeChart();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
      closeChart();
      hideCompletion();
    }
  });

  els.completeRetry.addEventListener('click', () => {
    hideCompletion();
    resetGame(true);
  });
  els.completeClose.addEventListener('click', hideCompletion);
  els.completeOverlay.addEventListener('click', (e) => {
    if(e.target === els.completeOverlay) hideCompletion();
  });

  els.carouselPrev.addEventListener('click', () => moveCarousel(-1));
  els.carouselNext.addEventListener('click', () => moveCarousel(1));

  els.options.addEventListener('change', updateSubmitState);
  els.submit.addEventListener('click', () => {
    if(!currentCase || state.solved[currentCase.room]) return;
    const selected = Array.from(els.options.querySelectorAll('input[type="checkbox"]:checked'))
      .map(input => input.value);
    if(selected.length === 0) return;
    handleAnswer(currentCase, selected);
  });
}

function updateSubmitState(){
  if(!currentCase || state.solved[currentCase.room]){
    els.submit.disabled = true;
    return;
  }
  const anyChecked = Array.from(els.options.querySelectorAll('input[type="checkbox"]')).some(i => i.checked);
  els.submit.disabled = !anyChecked;
}

function enterWard(){
  els.lobby.classList.add('is-hidden');
  els.wardView.classList.remove('is-hidden');
  els.wardView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function shuffleArray(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function resetGame(shuffle){
  state.solved = {};
  state.streak = 0;
  state.completed = false;
  if(shuffle) shuffleArray(CASES);
  renderHallway();
  updateScoreboard();
  els.wardView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setTurno(){
  const hour = new Date().getHours();
  els.turno.textContent = hour < 15 ? "TURNO MATUTINO" : "TURNO VESPERTINO";
}

function renderHallway(){
  els.hallway.innerHTML = '';
  CASES.forEach(c => {
    const door = document.createElement('button');
    door.className = 'room-door';
    door.setAttribute('data-room', c.room);

    const result = state.solved[c.room];
    const badgeText = result === undefined
      ? 'PENDIENTE'
      : { correct: 'RESUELTO', partial: 'PARCIAL', incorrect: 'REVISAR' }[result.status];

    if(result !== undefined){
      door.classList.add('is-solved');
      door.classList.add(
        result.status === 'correct' ? 'is-correct' :
        result.status === 'partial' ? 'is-partial' : 'is-incorrect'
      );
    }

    door.innerHTML = `
      <span class="room-door__badge">${badgeText}</span>
      <div class="room-door__plate">
        <span>HAB. ${c.room}</span>
        <span>◍</span>
      </div>
      <div class="room-door__window">${c.icon}</div>
      <div class="room-door__info">
        <div class="room-door__name">${c.name}</div>
        <div class="room-door__region">Explorar: ${c.region}</div>
      </div>
    `;

    door.addEventListener('click', () => openChart(c));
    els.hallway.appendChild(door);
  });
}

/* =========================================================
   MODAL DE EXPEDIENTE
   ========================================================= */
function openChart(c){
  currentCase = c;
  els.room.textContent = `HAB. ${c.room}`;
  els.status.textContent = state.solved[c.room] === undefined ? 'EN ESPERA' : 'REVISADO';
  els.name.textContent = c.name;
  els.meta.textContent = c.meta;
  els.regionIcon.textContent = c.icon;
  els.region.textContent = c.region;

  els.findings.innerHTML = '';
  c.findings.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    els.findings.appendChild(li);
  });

  els.confounders.textContent = c.confounders;

  buildCarousel(c.images);
  buildOptions(c);
  updateSubmitState();

  els.feedback.className = 'chart__feedback';
  els.feedback.textContent = '';

  els.overlay.classList.add('is-open');
  els.overlay.setAttribute('aria-hidden', 'false');
}

function closeChart(){
  const wasOpen = els.overlay.classList.contains('is-open');
  els.overlay.classList.remove('is-open');
  els.overlay.setAttribute('aria-hidden', 'true');

  if(wasOpen) checkCompletion();
}

function checkCompletion(){
  const done = Object.keys(state.solved).length;
  if(done === CASES.length && !state.completed){
    state.completed = true;
    showCompletion();
  }
}

function showCompletion(){
  const done = Object.keys(state.solved).length;
  const results = Object.values(state.solved);
  const correct = results.filter(r => r.status === 'correct').length;
  const partial = results.filter(r => r.status === 'partial').length;
  const percent = done ? Math.round(((correct + partial * 0.5) / done) * 100) : 0;

  els.completeCorrect.textContent = correct;
  els.completeTotal.textContent = done;
  els.completePercent.textContent = `${percent}%`;

  let message;
  if(percent >= 80){
    message = "Excelente ojo clínico. Reconoces con precisión los signos de deficiencia nutrimental.";
  } else if(percent >= 50){
    message = "Buen trabajo en la ronda. Repasa los casos parciales o incorrectos para afinar el diagnóstico.";
  } else {
    message = "Vale la pena repasar los hallazgos clínicos antes de la siguiente ronda.";
  }
  els.completeMessage.textContent = message;

  els.completeOverlay.classList.add('is-open');
  els.completeOverlay.setAttribute('aria-hidden', 'false');
}

function hideCompletion(){
  els.completeOverlay.classList.remove('is-open');
  els.completeOverlay.setAttribute('aria-hidden', 'true');
}

function buildOptions(c){
  els.options.innerHTML = '';

  const correctSet = new Set(c.answer);
  const distractorPool = shuffleArray(DEFICIENCIES.filter(d => !correctSet.has(d)));
  const distractorCount = Math.min(4, distractorPool.length);
  const options = shuffleArray([...c.answer, ...distractorPool.slice(0, distractorCount)]);

  const result = state.solved[c.room];

  options.forEach(opt => {
    const label = document.createElement('label');
    label.className = 'chart__option';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = opt;

    const span = document.createElement('span');
    span.textContent = opt;

    label.appendChild(input);
    label.appendChild(span);

    if(result){
      input.disabled = true;
      const wasSelected = result.selected.includes(opt);
      input.checked = wasSelected;
      if(correctSet.has(opt) && wasSelected) label.classList.add('is-correct');
      else if(correctSet.has(opt) && !wasSelected) label.classList.add('is-missed');
      else if(!correctSet.has(opt) && wasSelected) label.classList.add('is-wrong');
    }

    els.options.appendChild(label);
  });

  els.submit.style.display = result ? 'none' : '';
}

/* =========================================================
   CARRUSEL DE IMÁGENES CLÍNICAS
   Cada caso trae una lista de nombres de archivo de referencia
   (imagen1.jpg, imagen2.jpg, ...). Si el archivo existe dentro
   de la carpeta "images/", se muestra la foto real. Si no,
   se muestra un marcador de posición con el nombre esperado.
   ========================================================= */
function buildCarousel(images){
  carouselIndex = 0;
  els.carouselTrack.innerHTML = '';
  els.carouselDots.innerHTML = '';

  images.forEach((filename, i) => {
    const slide = document.createElement('div');
    slide.className = 'carousel__slide';
    slide.appendChild(createSlideContent(filename, i));
    els.carouselTrack.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'carousel__dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ir a imagen ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    els.carouselDots.appendChild(dot);
  });

  renderCarouselState(images.length);
}

function createSlideContent(filename, index){
  const img = document.createElement('img');
  img.src = IMAGES_PATH + filename;
  img.alt = `Imagen clínica ${index + 1}`;
  img.loading = 'lazy';

  img.addEventListener('error', () => {
    const placeholder = document.createElement('div');
    placeholder.className = 'carousel__placeholder';
    placeholder.innerHTML = `
      <span class="carousel__placeholder-icon">🖼️</span>
      <span class="carousel__placeholder-label">${filename}</span>
      <span class="carousel__placeholder-hint">Coloca este archivo en la carpeta "images/" para mostrar la foto real.</span>
    `;
    img.replaceWith(placeholder);
  }, { once: true });

  return img;
}

function moveCarousel(direction){
  const total = els.carouselTrack.children.length;
  carouselIndex = (carouselIndex + direction + total) % total;
  renderCarouselState(total);
}

function goToSlide(index){
  carouselIndex = index;
  renderCarouselState(els.carouselTrack.children.length);
}

function renderCarouselState(total){
  els.carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`;
  els.carouselCounter.textContent = `${carouselIndex + 1} / ${total}`;

  Array.from(els.carouselDots.children).forEach((dot, i) => {
    dot.classList.toggle('is-active', i === carouselIndex);
  });

  els.carouselPrev.disabled = total <= 1;
  els.carouselNext.disabled = total <= 1;
}

function handleAnswer(c, selected){
  const correctSet = new Set(c.answer);
  const selectedSet = new Set(selected);

  const allCorrectSelected = c.answer.every(a => selectedSet.has(a));
  const noWrongSelected = selected.every(s => correctSet.has(s));

  let status;
  if(allCorrectSelected && noWrongSelected) status = 'correct';
  else if(selected.some(s => correctSet.has(s))) status = 'partial';
  else status = 'incorrect';

  state.solved[c.room] = { status, selected };

  if(status === 'correct'){
    state.streak += 1;
    els.feedback.classList.add('ok');
    els.feedback.textContent = `Correcto. El hallazgo es característico de una deficiencia de ${c.answer.join(', ')}.`;
  } else if(status === 'partial'){
    state.streak = 0;
    els.feedback.classList.add('partial');
    els.feedback.textContent = `Parcialmente correcto. Identificaste parte del cuadro, pero la respuesta completa es: ${c.answer.join(', ')}.`;
  } else {
    state.streak = 0;
    els.feedback.classList.add('bad');
    els.feedback.textContent = `No es la deficiencia esperada. La respuesta correcta es: ${c.answer.join(', ')}.`;
  }
  els.feedback.classList.add('is-visible');

  els.status.textContent = 'REVISADO';
  updateScoreboard();
  renderHallway();
  buildOptions(c);
}

function updateScoreboard(){
  const done = Object.keys(state.solved).length;
  const results = Object.values(state.solved);
  const correct = results.filter(r => r.status === 'correct').length;
  const partial = results.filter(r => r.status === 'partial').length;
  els.scoreDone.textContent = done;
  els.scoreCorrect.textContent = correct;
  els.scorePartial.textContent = partial;
  els.scoreStreak.textContent = state.streak;
}

init();

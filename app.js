// Travel QUIZ
// 100% static app (HTML/CSS/JS). No backend needed.

const $ = (sel) => {
  const el = document.querySelector(sel);
  if(!el) console.warn(`Element not found: ${sel}`);
  return el;
};

const screens = {
  intro: $("#screen-intro"),
  quiz: $("#screen-quiz"),
  result: $("#screen-result"),
};

const progressBar = $("#progress-bar");
const qnumEl = $("#qnum");
const qtitleEl = $("#qtitle");
const answersEl = $("#answers");

const btnStart = $("#btn-start");
const btnBack = $("#btn-back");
const btnNext = $("#btn-next");
const btnReset = $("#btn-reset");
const btnRestart = $("#btn-restart");

const btnHow = $("#btn-how");
const modal = $("#modal");
const btnCloseModal = $("#btn-close-modal");

const btnShowAnswers = $("#btn-show-answers");
const modalAnswers = $("#modal-answers");
const answersContent = $("#answers-content");
const btnCloseAnswers = $("#btn-close-answers");

const modalTiebreaker = $("#modal-tiebreaker");
const tiebreakerTitle = $("#tiebreaker-title");
const tiebreakerAnswers = $("#tiebreaker-answers");

const destTitle = $("#dest-title");
const destSubtitle = $("#dest-subtitle");
const destTiles = $("#dest-tiles");

// Main categories
const CATS = {
  MAR: "MAR",
  MONTAÑA: "MONTAÑA",
  CIUDAD: "CIUDAD",
  RURAL: "RURAL",
};

// Quiz data
const QUESTIONS = [
  {
    id: "env",
    title: "¿Qué entorno te atrae más ahora mismo?",
    answers: [
      { key: "A", icon: "🌊", main: "Mar", sub: "Luz y horizonte abierto", cat: CATS.MAR },
      { key: "B", icon: "⛰️", main: "Montaña", sub: "Aire puro y naturaleza", cat: CATS.MONTAÑA },
      { key: "C", icon: "🏛️", main: "Ciudad con historia", sub: "Calles preciosas y cultura", cat: CATS.CIUDAD },
      { key: "D", icon: "🌿", main: "Rural o pueblo con encanto", sub: "Tranquilidad y autenticidad", cat: CATS.RURAL },
    ],
  },
  {
    id: "pace",
    title: "¿Qué ritmo te apetece este fin de semana?",
    answers: [
      { key: "A", icon: "🧖", main: "Relax total", sub: "Desconectar de todo", tag: "RELAX" },
      { key: "B", icon: "🚶", main: "Pasear sin prisa", sub: "Descubrir con calma", tag: "SUAVE" },
      { key: "C", icon: "🧗", main: "Actividad", sub: "Moverme y explorar", tag: "AVENTURA" },
      { key: "D", icon: "🎉", main: "Ambiente", sub: "Hacer vida en la calle", tag: "FIESTA" },
    ],
  },
  {
    id: "why",
    title: "¿Qué es lo más importante para ti en esta escapada?",
    answers: [
      { key: "A", icon: "🍷", main: "Gastronomía", sub: "Comer y beber muy bien", tag: "GASTRO" },
      { key: "B", icon: "🧘", main: "Cuidarme", sub: "Spa, calma, silencio", tag: "WELLNESS" },
      { key: "C", icon: "🏞️", main: "Paisajes", sub: "Ver cosas increíbles", tag: "PAISAJE" },
      { key: "D", icon: "✨", main: "Algo diferente", sub: "Una experiencia especial", tag: "DIFERENTE" },
    ],
  },
  {
    id: "sleep",
    title: "¿Dónde te apetece dormir?",
    answers: [
      { key: "A", icon: "🏨", main: "Hotel boutique", sub: "Cuidado y especial", tag: "HOTEL" },
      { key: "B", icon: "🏡", main: "Casa rural", sub: "Encanto y tranquilidad", tag: "RURALHOUSE" },
      { key: "C", icon: "🏰", main: "Edificio histórico", sub: "Parador o palacio", tag: "HISTORICO" },
      { key: "D", icon: "🏖️", main: "Hotel moderno", sub: "Vistas y spa", tag: "VISTAS" },
    ],
  },
  {
    id: "sat",
    title: "Tu sábado ideal sería…",
    answers: [
      { key: "A", icon: "☕", main: "Plan tranquilo", sub: "Desayuno, paseo y siesta", tag: "SIESTA" },
      { key: "B", icon: "🥾", main: "Explorar y moverse", sub: "Ruta corta y buena comida", tag: "RUTA" },
      { key: "C", icon: "🗺️", main: "Plan organizado", sub: "Cata, excursión, experiencia", tag: "GUIADA" },
      { key: "D", icon: "🍸", main: "Tardeito", sub: "Tapas y paseo con ambiente", tag: "NOCHE" },
      
    ],
  },
];

// Tie-breaker question (only shown when Cádiz and San Sebastián are tied)
const TIEBREAKER_QUESTION = {
  id: "tiebreaker",
  title: "Para desempatar: ¿Norte o Sur?",
  answers: [
    { key: "A", icon: "🏔️", main: "Norte", tag: "NORTE" },
    { key: "B", icon: "☀️", main: "Sur", tag: "SUR" },
  ],
};

// Catalog of destinations/experiences by "profile".
// Note: Toledo replaces Córdoba as a quiet and romantic city.
const EXPERIENCES = [
  // SEA
  {
    id: "altea_javea",
    cat: CATS.MAR,
    match: { pace: ["RELAX", "SUAVE"], why: ["WELLNESS", "PAISAJE"], sleep: ["HOTEL", "VISTAS"], sat: ["SIESTA", "RUTA"] },
    title: "Altea / Jávea (Costa Blanca)",
    subtitle: "Mar, calma y un hotel bonito para desconectar y relajarnos.",
    tiles: [
      { t: "Plan estrella", d: "Hotel con spa y paseo al atardecer por el casco antiguo." },
      { t: "Extra", d: "Cena con vistas." },
      { t: "Ritmo", d: "Cero prisas: descanso, paseo, y masaje si apetece." },
      { t: "Por qué encaja", d: "Porque has elegido relajarte junto al mar." },
    ],
  },
  {
    id: "sanse",
    cat: CATS.MAR,
    match: { pace: ["SUAVE", "FIESTA"], why: ["GASTRO", "DIFERENTE"], sleep: ["HOTEL", "HISTORICO"], sat: ["NOCHE", "RUTA"] },
    title: "San Sebastián",
    subtitle: "Playa, pintxos y paseos románticos con ambiente. Este me gusta.",
    tiles: [
      { t: "Plan estrella", d: "Ruta de pintxos y paseo por La Concha." },
      { t: "Extra", d: "Subida suave a un mirador para ver la ciudad." },
      { t: "Ritmo", d: "Tranquilo de día, con vida por la tarde-noche." },
      { t: "Por qué encaja", d: "Porque buscas gastronomía y una ciudad con encanto." },
    ],
  },
  {
    id: "tarifa",
    cat: CATS.MAR,
    match: { pace: ["AVENTURA", "SUAVE"], why: ["PAISAJE", "DIFERENTE"], sleep: ["HOTEL", "VISTAS"], sat: ["RUTA", "GUIADA"] },
    title: "Tarifa",
    subtitle: "Paisajes extremos, viento, dunas y con vista a África.",
    tiles: [
      { t: "Plan estrella", d: "Explorar la Duna de Bolonia o senderos del Parque Natural del Estrecho" },
      { t: "Extra", d: "Visita a las ruinas de Baelo Claudia frente al mar." },
      { t: "Ritmo", d: "Activo y diferente." },
      { t: "Por qué encaja", d: "Porque buscas una aventura con vistas increíbles al mar." },
    ],
  },
  {
    id: "menorca",
    cat: CATS.MAR,
    match: { pace: ["RELAX", "SUAVE"], why: ["WELLNESS", "PAISAJE"], sleep: ["HOTEL", "VISTAS"], sat: ["SIESTA", "RUTA"]
    },
    title: "Menorca",
    subtitle: "Calas de agua turquesa, caminos junto al mar y desconexión.",
    tiles: [
      { t: "Plan estrella", d: "Rutita corta por el Camí de Cavalls y cala tranquila."},
      { t: "Extra", d: "Atardecer en una cala y cena relajada."},
      { t: "Ritmo", d: "Tranquilo, natural y sin agobios."},
      { t: "Por qué encaja", d: "Porque has elegido paisajes marítimos y relax."}
    ],
  },
  

  // MOUNTAIN / NATURE
  {
    id: "aran",
    cat: CATS.MONTAÑA,
    match: { pace: ["SUAVE", "RELAX"], why: ["PAISAJE", "WELLNESS"], sleep: ["RURALHOUSE", "HISTORICO"], sat: ["RUTA", "SIESTA"] },
    title: "Valle de Arán",
    subtitle: "Pueblos de postal, aire puro y chimenea.",
    tiles: [
      { t: "Plan estrella", d: "Sendero fácil y comida de montaña." },
      { t: "Extra", d: "Paseo por pueblos y chocolate caliente." },
      { t: "Ritmo", d: "Suave, natural y romántico." },
      { t: "Por qué encaja", d: "Porque buscas paisajes, tranquilidad y montaña." },
    ],
  },
  {
    id: "pirineos",
    cat: CATS.MONTAÑA,
    match: { pace: ["AVENTURA"], why: ["PAISAJE", "DIFERENTE"], sleep: ["RURALHOUSE", "HOTEL"], sat: ["GUIADA", "RUTA"] },
    title: "Pirineos",
    subtitle: "Naturaleza a lo grande y actividad guiada.",
    tiles: [
      { t: "Plan estrella", d: "Actividad organizada donde esperemos no matarnos." },
      { t: "Extra", d: "Cena contundente y descanso." },
      { t: "Ritmo", d: "Activo, pero con recompensa." },
      { t: "Por qué encaja", d: "Porque has elegido vivir una aventura en paisajes únicos." },
    ],
  },
  {
    id: "asturias",
    cat: CATS.MONTAÑA,
    match: { pace: ["RELAX", "SUAVE"], why: ["WELLNESS", "GASTRO"], sleep: ["RURALHOUSE", "HOTEL"], sat: ["SIESTA", "RUTA"] },
    title: "Asturias",
    subtitle: "Verde infinito, hotel rural con encanto y comida espectacular.",
    tiles: [
      { t: "Plan estrella", d: "Hotel rural con spa y paseos cortos." },
      { t: "Extra", d: "Sidrería o cena típica asturiana." },
      { t: "Ritmo", d: "Tranquilo y relajante, como a mi me gusta." },
      { t: "Por qué encaja", d: "Porque has elegido la tranquilidad y la buena comida de la montaña." },
    ],
  },

  // HISTORICAL CITY (Toledo / Granada / Sevilla)
  {
    id: "toledo",
    cat: CATS.CIUDAD,
    match: { pace: ["RELAX", "SUAVE"], why: ["PAISAJE", "DIFERENTE"], sleep: ["HISTORICO", "HOTEL"], sat: ["RUTA", "SIESTA"] },
    title: "Toledo",
    subtitle: "Ciudad histórica, miradores al atardecer y un ritmo tranquilo.",
    tiles: [
      { t: "Plan estrella", d: "Paseo por el casco antiguo y mirador al atardecer." },
      { t: "Extra", d: "Hotel con encanto dentro de muralla." },
      { t: "Ritmo", d: "Sin prisas: callejear, descubrir y parar a tomar algo." },
      { t: "Por qué encaja", d: "Porque has elegido una ciudad con historia, relax y algo único." },
    ],
  },
  {
    id: "granada",
    cat: CATS.CIUDAD,
    match: { pace: ["SUAVE"], why: ["DIFERENTE", "PAISAJE"], sleep: ["HISTORICO", "HOTEL"], sat: ["NOCHE", "RUTA"] },
    title: "Granada",
    subtitle: "Albaicín, teterías y una ciudad con magia nocturna.",
    tiles: [
      { t: "Plan estrella", d: "Paseo por Albaicín y mirador por la tarde." },
      { t: "Extra", d: "Tetería y cena tranquila." },
      { t: "Ritmo", d: "Cultural y romántico." },
      { t: "Por qué encaja", d: "Porque has elegido una ciudad con historia y un toque mágico." },
    ],
  },
  {
    id: "cadiz",
    cat: CATS.CIUDAD,
    match: { pace: ["FIESTA", "SUAVE"], why: ["GASTRO", "DIFERENTE"], sleep: ["HOTEL", "HISTORICO"], sat: ["NOCHE"] },
    title: "Cádiz",
    subtitle: "Historia, tapas y plazas con vida, con atardeceres espectaculares junto al mar.",
    tiles: [
      { t: "Plan estrella", d: "Tapas por el centro histórico y paseo por el casco antiguo." },
      { t: "Extra", d: "Atardecer por La Caleta o miradores del paseo marítimo." },
      { t: "Ritmo", d: "Animado y romántico: callejear, picar algo y vivir el ambiente." },
      { t: "Por qué encaja", d: "Porque buscas ciudad con historia, gastronomía y mucha vida, y Cádiz es la ciudad más antigua de Occidente aunque mi padre diga lo contrario." },
    ],
  },

  // RURAL / TOWNS
  {
    id: "rioja",
    cat: CATS.RURAL,
    match: { pace: ["RELAX", "SUAVE"], why: ["GASTRO", "DIFERENTE"], sleep: ["HOTEL", "HISTORICO"], sat: ["GUIADA", "RUTA"] },
    title: "La Rioja / Navarra",
    subtitle: "Cata de vinos y hotel",
    tiles: [
      { t: "Plan estrella", d: "Cata y visita a bodega." },
      { t: "Extra", d: "Comida larga con una buena botella de vino. Me alegro de que hayas elegido esta opción." },
      { t: "Ritmo", d: "Tranquilo, sensorial y romántico." },
      { t: "Por qué encaja", d: "Porque has elegido historia, gastronomía, relax y algo diferente." },
    ],
  },
  {
    id: "albarracin",
    cat: CATS.RURAL,
    match: { pace: ["RELAX", "SUAVE"], why: ["PAISAJE", "WELLNESS"], sleep: ["RURALHOUSE", "HISTORICO"], sat: ["RUTA", "SIESTA"] },
    title: "Albarracín",
    subtitle: "Un pueblo de fantasía para pasear y desconectar.",
    tiles: [
      { t: "Plan estrella", d: "Callejear, muralla y fotazas." },
      { t: "Extra", d: "Casa rural con chimenea." },
      { t: "Ritmo", d: "Muy tranquilo e ideal para desconectar y relajarnos." },
      { t: "Por qué encaja", d: "Porque te apetece un lugar con encanto rural y relajante." },
    ],
  },
  {
    id: "siurana",
    cat: CATS.RURAL,
    match: { pace: ["AVENTURA", "SUAVE"], why: ["PAISAJE", "DIFERENTE"], sleep: ["RURALHOUSE", "HOTEL"], sat: ["RUTA", "GUIADA"] },
    title: "Siurana",
    subtitle: "Vistas brutales y ‘wow’.",
    tiles: [
      { t: "Plan estrella", d: "Paseo por el pueblo y miradores." },
      { t: "Extra", d: "Ruta corta por la zona, pero suave para que no te quejes." },
      { t: "Ritmo", d: "Paisaje y desconexión con impacto visual." },
      { t: "Por qué encaja", d: "Porque has elegido vivir una aventura en paisajes únicos con un toque diferente." },
    ],
  },
];

// State
let state = {
  step: 0,
  picks: new Array(QUESTIONS.length).fill(null), // { qid, answer }
  tiebreakerAnswer: null, // For Cádiz vs San Sebastián tie-breaker
};

function showScreen(name){
  Object.values(screens).forEach(s => s.classList.add("hidden"));
  const targetScreen = screens[name];
  if(!targetScreen) return;
  targetScreen.classList.remove("hidden");
  
  // Focus management for accessibility
  if(name === "quiz") {
    setTimeout(() => {
      const firstAnswer = answersEl.querySelector(".answer");
      if(firstAnswer) firstAnswer.focus();
    }, 100);
  } else if(name === "result") {
    setTimeout(() => {
      destTitle.focus?.();
    }, 100);
  }
}

function reset(){
  state = { step: 0, picks: new Array(QUESTIONS.length).fill(null), tiebreakerAnswer: null };
  try {
    localStorage.removeItem("quiz_state_v1");
  } catch {}
  renderQuestion();
  showScreen("intro");
}

function renderQuestion(){
  const total = QUESTIONS.length;
  const q = QUESTIONS[state.step];

  qnumEl.textContent = `Pregunta ${state.step + 1}/${total}`;
  qtitleEl.textContent = q.title;

  const pct = Math.round(((state.step) / total) * 100);
  progressBar.style.width = `${pct}%`;

  answersEl.innerHTML = "";
  q.answers.forEach((a, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer";
    btn.dataset.key = a.key;
    btn.setAttribute("tabindex", "0");
    btn.setAttribute("aria-label", `${a.main}. ${a.sub}`);

    const left = document.createElement("div");
    left.className = "left";

    const icon = document.createElement("div");
    icon.className = "icon";
    icon.textContent = a.icon;

    const txt = document.createElement("div");
    txt.className = "txt";

    const main = document.createElement("div");
    main.className = "main";
    main.textContent = a.main;

    const sub = document.createElement("div");
    sub.className = "sub";
    sub.textContent = a.sub;

    txt.appendChild(main);
    txt.appendChild(sub);
    left.appendChild(icon);
    left.appendChild(txt);

    const chevron = document.createElement("div");
    chevron.textContent = "›";
    chevron.style.opacity = "0.35";
    chevron.style.fontSize = "20px";

    btn.appendChild(left);
    btn.appendChild(chevron);

    // Check if already selected
    const pick = state.picks[state.step];
    if(pick && pick.answer && pick.answer.key === a.key){
      btn.classList.add("selected");
    }

    const handleAnswer = () => {
      state.picks[state.step] = { qid: q.id, answer: a };
      [...answersEl.querySelectorAll(".answer")].forEach(x => x.classList.remove("selected"));
      btn.classList.add("selected");

      // Auto-advance to next question
      if(state.step < total - 1){
        state.step += 1;
        renderQuestion();
      }else{
        finalize();
      }
    };
    
    btn.addEventListener("click", handleAnswer);
    
    // Keyboard support: Enter/Space to select
    btn.addEventListener("keydown", (e) => {
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        handleAnswer();
      }
    });

    answersEl.appendChild(btn);
  });

  btnBack.disabled = state.step === 0;
  const hasAnswer = !!state.picks[state.step];
  btnNext.disabled = !hasAnswer;
  
  // Hide "Next"/"View result" button if no answer selected
  if(hasAnswer) {
    btnNext.removeAttribute("hidden");
  } else {
    btnNext.setAttribute("hidden", "true");
  }

  // Update button text: "View result" on last step, "Next" otherwise
  btnNext.textContent = (state.step === total - 1) ? "Ver resultado →" : "Siguiente →";
}

function getAnswerTag(qid){
  const p = state.picks.find(x => x?.qid === qid);
  return p?.answer?.tag ?? null;
}

function getMainCat(){
  // First question decides the base environment category
  const p0 = state.picks[0];
  return p0?.answer?.cat ?? null;
}

function scoreExperience(exp){
  // Soft scoring. Start with base category
  const baseCat = getMainCat();
  let score = 0;
  if(exp.cat === baseCat) score += 6;
  
  // Special case: Cádiz also gets points if MAR is chosen (it's a coastal city)
  if(exp.id === "cadiz" && baseCat === CATS.MAR) score += 6;

  // Compare tags
  const pace = getAnswerTag("pace");
  const why = getAnswerTag("why");
  const sleep = getAnswerTag("sleep");
  const sat = getAnswerTag("sat");

  const m = exp.match || {};
  if(m.pace?.includes(pace)) score += 3;
  if(m.why?.includes(why)) score += 3;
  if(m.sleep?.includes(sleep)) score += 2;
  if(m.sat?.includes(sat)) score += 2;

  // Tiny preference: if sleep is HISTORICO, bump historical destinations
  // Use a more maintainable approach: check if experience has historical tag
  if(sleep === "HISTORICO" && exp.match?.sleep?.includes("HISTORICO") && (exp.cat === CATS.CIUDAD || exp.cat === CATS.RURAL)) {
    score += 1;
  }

  return score;
}

function showTiebreakerModal(cadiz, sansebastian){
  tiebreakerTitle.textContent = TIEBREAKER_QUESTION.title;
  tiebreakerAnswers.innerHTML = "";
  
  TIEBREAKER_QUESTION.answers.forEach(a => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer";
    btn.dataset.key = a.key;
    btn.setAttribute("tabindex", "0");
    btn.setAttribute("aria-label", `${a.main}. ${a.sub}`);
    
    const left = document.createElement("div");
    left.className = "left";
    
    const icon = document.createElement("div");
    icon.className = "icon";
    icon.textContent = a.icon;
    
    const txt = document.createElement("div");
    txt.className = "txt";
    
    const main = document.createElement("div");
    main.className = "main";
    main.textContent = a.main;
    
    const sub = document.createElement("div");
    sub.className = "sub";
    sub.textContent = a.sub;
    
    txt.appendChild(main);
    txt.appendChild(sub);
    left.appendChild(icon);
    left.appendChild(txt);
    
    const chevron = document.createElement("div");
    chevron.textContent = "›";
    chevron.style.opacity = "0.35";
    chevron.style.fontSize = "20px";
    
    btn.appendChild(left);
    btn.appendChild(chevron);
    
    btn.addEventListener("click", () => {
      state.tiebreakerAnswer = a.tag;
      modalTiebreaker.close();
      finalize();
    });
    
    tiebreakerAnswers.appendChild(btn);
  });
  
  modalTiebreaker.showModal();
}

function finalize(){
  // Compute best experience by score, with gentle tie-break
  const scored = EXPERIENCES.map(exp => ({ exp, score: scoreExperience(exp) }))
    .sort((a,b) => b.score - a.score);

  let best = scored[0];

  // Check for tie between Cádiz and San Sebastián
  if(scored.length > 1 && scored[1].score === best.score){
    const tied = scored.filter(x => x.score === best.score).map(x => x.exp);
    const tiedIds = tied.map(e => e.id);
    const isCadizSanseTie = tiedIds.includes("cadiz") && tiedIds.includes("sanse") && tied.length === 2;
    
    if(isCadizSanseTie && !state.tiebreakerAnswer){
      // Show tiebreaker modal
      const cadiz = tied.find(e => e.id === "cadiz");
      const sanse = tied.find(e => e.id === "sanse");
      showTiebreakerModal(cadiz, sanse);
      return; // Exit early, will be called again after tiebreaker answer
    }
    
    if(isCadizSanseTie && state.tiebreakerAnswer){
      // Use tiebreaker answer to decide
      if(state.tiebreakerAnswer === "NORTE"){
        best = { exp: tied.find(e => e.id === "sanse"), score: best.score };
      } else if(state.tiebreakerAnswer === "SUR"){
        best = { exp: tied.find(e => e.id === "cadiz"), score: best.score };
      }
    } else {
      // Normal tie-break logic
      const why = getAnswerTag("why");
      const pace = getAnswerTag("pace");

      // prefer those matching "why"
      const whyPreferred = tied.filter(exp => exp.match?.why?.includes(why));
      if(whyPreferred.length === 1) best = { exp: whyPreferred[0], score: best.score };
      else if(whyPreferred.length > 1){
        const pacePreferred = whyPreferred.filter(exp => exp.match?.pace?.includes(pace));
        if(pacePreferred.length >= 1) best = { exp: pacePreferred[0], score: best.score };
        else best = { exp: whyPreferred[0], score: best.score };
      } else {
        const pacePreferred = tied.filter(exp => exp.match?.pace?.includes(pace));
        if(pacePreferred.length >= 1) best = { exp: pacePreferred[0], score: best.score };
        else best = { exp: tied[0], score: best.score };
      }
    }
  }

  const exp = best.exp;

  // UI fill
  destTitle.textContent = exp.title;
  destSubtitle.textContent = exp.subtitle;

  destTiles.innerHTML = "";
  exp.tiles.forEach(t => {
    const div = document.createElement("div");
    div.className = "tile";
    div.innerHTML = `<div class="t">${escapeHtml(t.t)}</div><div class="d">${escapeHtml(t.d)}</div>`;
    destTiles.appendChild(div);
  });

  progressBar.style.width = "100%";
  showScreen("result");

  // Confetti-ish micro animation (no libs)
  burst();
}

function burst(){
  // Create a small burst of emoji particles
  const emojis = ["✨","💛","🎁","🌿","🌊","⛰️","🍷"];
  for(let i=0;i<18;i++){
    const s = document.createElement("span");
    s.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    s.style.position = "fixed";
    s.style.left = (20 + Math.random()*60) + "vw";
    s.style.top = "25vh";
    s.style.fontSize = (14 + Math.random()*14) + "px";
    s.style.pointerEvents = "none";
    s.style.zIndex = "999";
    s.style.transition = "transform 900ms ease, opacity 900ms ease";
    document.body.appendChild(s);

    const dx = (-120 + Math.random()*240);
    const dy = (120 + Math.random()*260);
    const rot = (-120 + Math.random()*240);

    requestAnimationFrame(() => {
      s.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
      s.style.opacity = "0";
    });

    setTimeout(() => s.remove(), 950);
  }
}

function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

// Buttons
btnStart.addEventListener("click", () => {
  showScreen("quiz");
  renderQuestion();
});

btnBack.addEventListener("click", () => {
  if(state.step > 0){
    state.step -= 1;
    renderQuestion();
  }
});

btnNext.addEventListener("click", () => {
  const total = QUESTIONS.length;
  if(!state.picks[state.step]) return;
  if(state.step < total - 1){
    state.step += 1;
    renderQuestion();
  } else {
    finalize();
  }
});

btnReset.addEventListener("click", reset);
btnRestart.addEventListener("click", reset);

// Modal: How it works
btnHow.addEventListener("click", () => modal.showModal());
btnCloseModal.addEventListener("click", () => modal.close());

// Close modal with Escape key
modal.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && modal.open) {
    modal.close();
  }
});

// Modal: Show answers
function renderAnswers(){
  answersContent.innerHTML = "";
  
  QUESTIONS.forEach((q, idx) => {
    const pick = state.picks[idx];
    if(!pick || !pick.answer) return;
    
    const answerDiv = document.createElement("div");
    answerDiv.className = "answer-item";
    
    const questionDiv = document.createElement("div");
    questionDiv.className = "answer-question";
    questionDiv.textContent = `${idx + 1}. ${q.title}`;
    
    const answerContent = document.createElement("div");
    answerContent.className = "answer-selected";
    
    const answerIcon = document.createElement("span");
    answerIcon.className = "answer-icon";
    answerIcon.textContent = pick.answer.icon;
    
    const answerText = document.createElement("div");
    answerText.className = "answer-text";
    
    const answerMain = document.createElement("div");
    answerMain.className = "answer-main";
    answerMain.textContent = pick.answer.main;
    
    const answerSub = document.createElement("div");
    answerSub.className = "answer-sub";
    answerSub.textContent = pick.answer.sub;
    
    answerText.appendChild(answerMain);
    answerText.appendChild(answerSub);
    answerContent.appendChild(answerIcon);
    answerContent.appendChild(answerText);
    
    answerDiv.appendChild(questionDiv);
    answerDiv.appendChild(answerContent);
    answersContent.appendChild(answerDiv);
  });
}

btnShowAnswers.addEventListener("click", () => {
  renderAnswers();
  modalAnswers.showModal();
});

btnCloseAnswers.addEventListener("click", () => modalAnswers.close());

// Close answers modal with Escape key
modalAnswers.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && modalAnswers.open) {
    modalAnswers.close();
  }
});

// Close tiebreaker modal with Escape key (but it's required, so prevent default)
modalTiebreaker.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && modalTiebreaker.open) {
    e.preventDefault(); // Don't allow closing without answering
  }
});

// Persist minimal state (optional)
window.addEventListener("beforeunload", () => {
  try{
    localStorage.setItem("quiz_state_v1", JSON.stringify(state));
  }catch{}
});

window.addEventListener("load", () => {
  try{
    const raw = localStorage.getItem("quiz_state_v1");
    if(raw){
      const saved = JSON.parse(raw);
      if(saved?.picks?.length === QUESTIONS.length){
        state = saved;
        
        // Restore UI state: check if quiz is complete
        const allAnswered = state.picks.every(p => p !== null);
        if(allAnswered){
          // Quiz was completed, show result
          // Use setTimeout to ensure DOM is ready
          setTimeout(() => {
            finalize();
          }, 0);
          return;
        } else if(state.step > 0 || state.picks.some(p => p !== null)){
          // Quiz in progress, show quiz screen
          showScreen("quiz");
          renderQuestion();
          return;
        }
      }
    }
  }catch{}
  
  // Start in intro if no saved state
  showScreen("intro");
});

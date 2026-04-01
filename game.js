/* ===== EL TESORO QUE SIEMPRE ESTUVO — ZELDA EDITION ===== */
/* Character movement + zone collision system */
const DEV_MODE = true; // Cambiar a false para habilitar la espera de 24h entre misiones
const SUPABASE_URL = "https://kshaerozfrjrnhymopmm.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtzaGFlcm96ZnJqcm5oeW1vcG1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM3MTcxNDMsImV4cCI6MjA4OTI5MzE0M30.2cc8utZdAL5U3-Az-ycdCDPTRDrs8euY-flaMJeQ654";
const WHATSAPP_URL = "https://wa.me/50237157622?text=He%20terminado%20la%20aventura%20y%20le%C3%AD%20tu%20mensaje...%20💖";
const MUSIC_URL = "";

const USE_SUPABASE = true;
const supabaseFactory = globalThis.supabase;
const supabaseClient = USE_SUPABASE && supabaseFactory && typeof supabaseFactory.createClient === "function"
  ? supabaseFactory.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const GAME_KEY = "make-quest-zelda-v2";

// ===== NARRATIVES =====
const introNarrative = `Hay historias que comienzan
donde menos lo esperas...
y miradas que nunca se olvidan.

El tiempo ha pasado,
las estaciones han cambiado...
pero hay cosas que se quedan intactas.

Hoy te presento este mundo,
donde cada paso adelante
te acercará a descubrir...
todo lo que veo en ti.`;

const finalNarrative = `Llegaste al final de esta travesía...
Pero no es el final real.

En cada pista, en cada detalle,
traté de esconder palabras
que llevo tiempo guardando.

No quiero forzar al tiempo,
ni adelantar capítulos...
Pero quiero empezar a escribir
la mejor de las historias a tu lado.

Porque me gusta todo de ti...
y quiero seguir conociéndote.`;

const specialLetterText = `Esta aventura no la creé solo
por ser creativo.
La construí porque sentía que
una simple charla no era
suficiente para expresar
lo mucho que me importas.

Cada vez que te escucho hablar
o me detengo a mirar cómo sonríes,
confirmo que algo dentro de mí
está vibrando de una forma diferente.

No quiero presionar el mañana,
pero sí quiero disfrutar el hoy.
Me gustaría tener la suerte de
compartir mis días contigo, de
conocernos en cada versión y de
descubrir qué tan lejos podemos llegar.

Esto es solo un inicio, y si me
lo permites, me encantaría seguir
nuestra propia aventura en la vida real.`;

// ===== ZONES DATA =====
const zones = [
  {
    id: 1, key: "recuerdo", title: "Bosque del Primer Encuentro",
    short: "Todo empezó con una primera mirada.",
    fragment: "Recuerdo", icon: "🌲", heartIcon: "♥",
    description: "El fragmento que guarda el instante en que todo comenzó.",
    housePos: { x: 25, y: 80 },
    battlePrompts: [
      "¿Un pequeño detalle que te hace feliz en un día normal?",
      "¿Cualquier lugar en el mundo que mueras por visitar?",
      "¿Algo que te decepciona rápido en una persona?"
    ],
    narrative: `Todo comenzó en un momento
que parecía normal…
hasta que apareció alguien…
que lo cambió todo.

A veces el corazón recuerda
antes que la razón.

Busca la pista correcta para
recordar el origen de esta historia.`,
    choices: [
      { title: "Seguir la mirada", text: "Ir tras aquello que llamó tu atención desde el primer instante.", correct: true, response: "Fue el día que te vi por primera vez… y sin saber por qué… algo se quedó en mí." },
      { title: "Tomar el camino fácil", text: "Seguir de largo como si ese momento no significara nada.", correct: false, response: "A veces lo importante no está en el camino más fácil." },
      { title: "Ignorar la señal", text: "Hacer como si nada hubiera pasado.", correct: false, response: "Hay cosas que se pueden ignorar por un momento… pero no olvidar del todo." },
      { title: "Guardar el instante", text: "Aceptar que algo especial ocurrió justo ahí.", correct: true, response: "Exactamente así comenzó todo: en un instante sencillo que terminó siendo inolvidable." }
    ]
  },
  {
    id: 2, key: "admiracion", title: "Lago de los Detalles",
    short: "Lo que hace especial a una persona vive en sus detalles.",
    fragment: "Admiración", icon: "💧", heartIcon: "♥",
    description: "El fragmento que revela lo que más te gusta de ella.",
    housePos: { x: 75, y: 70 },
    battlePrompts: [
      "¿Cómo sería una velada perfecta o cita para ti?",
      "¿Cuál ha sido siempre tu sueño más bonito?",
      "¿Qué pequeño gesto te saca una sonrisa de verdad?"
    ],
    narrative: `En la superficie del lago aparecen
reflejos de aquello que deja huella.

Hay miradas que se olvidan…
pero tus ojos… no.

Hay sonrisas bonitas…
pero la tuya… se siente diferente.

Elige lo que hace inolvidable
este reflejo.`,
    requiredCorrect: 3,
    choices: [
      { title: "Sus ojos", text: "Una mirada que se quedó viva en tu memoria.", correct: true, response: "Hay miradas que pasan… pero tus ojos se quedaron conmigo." },
      { title: "Su sonrisa", text: "La forma en que su alegría cambia el momento.", correct: true, response: "Tu sonrisa no solo se ve bonita… también se siente." },
      { title: "Su personalidad", text: "Eso que la hace única, auténtica y diferente.", correct: true, response: "Tu personalidad tiene algo que atrae, calma y deja queriendo conocerte más." },
      { title: "Lo superficial", text: "Elegir solo lo que cualquiera podría notar sin realmente sentirlo.", correct: false, response: "Lo importante no siempre es lo primero que se ve." }
    ]
  },
  {
    id: 3, key: "persistencia", title: "Templo del Tiempo",
    short: "Hay sentimientos que no se van, aunque el tiempo pase.",
    fragment: "Persistencia", icon: "⏳", heartIcon: "♥",
    description: "El fragmento que demuestra que el sentimiento siguió vivo.",
    housePos: { x: 25, y: 50 },
    battlePrompts: [
      "¿Qué cosa nunca podrías perdonar o aguantar?",
      "¿Una película o canción que te hace llorar o sentir mucho?",
      "¿Una locura linda que te gustaría que hicieran por ti?"
    ],
    narrative: `El tiempo intentó llevarse aquello
que nació al principio…
pero no lo logró.

Algunas emociones se apagan.
Otras se transforman.
Y algunas, simplemente, permanecen.

Elige qué hizo el tiempo
con este sentimiento.`,
    requiredCorrect: 2,
    choices: [
      { title: "Lo borró todo", text: "Creer que el tiempo acabó con lo que se sintió.", correct: false, response: "No todo desaparece. Hay cosas que el tiempo no logra arrancar." },
      { title: "Lo escondió, pero siguió ahí", text: "Aceptar que el sentimiento permaneció, aunque en silencio.", correct: true, response: "Porque a pesar del tiempo… lo que sentí por ti… nunca se fue." },
      { title: "Lo volvió más claro", text: "Entender que el corazón aprende a reconocer lo real.", correct: true, response: "Con el tiempo no se apagó; entendí mejor lo que significabas para mí." },
      { title: "Lo hizo irrelevante", text: "Restarle valor a lo que nació en aquel primer encuentro.", correct: false, response: "Cuando algo importa de verdad, nunca se vuelve irrelevante." }
    ]
  },
  {
    id: 4, key: "destino", title: "Campo del Reencuentro",
    short: "Cuando la vida cruza caminos otra vez.",
    fragment: "Destino", icon: "🌻", heartIcon: "♥",
    description: "El fragmento del reencuentro y de la segunda oportunidad.",
    housePos: { x: 75, y: 40 },
    battlePrompts: [
      "¿Qué valor buscas sí o sí en tu compañero de vida?",
      "¿Una sorpresa que te gustaría recibir sin esperarlo?",
      "¿Cuál es tu postre o comida para sanar el corazón?"
    ],
    narrative: `Y entonces… sin buscarlo…
el destino volvió a cruzar caminos.

No siempre tenemos una segunda
oportunidad para mirar a alguien
y confirmar lo que sentimos.

Elige cómo interpretar
este reencuentro.`,
    requiredCorrect: 2,
    choices: [
      { title: "Solo coincidencia", text: "Pensar que volver a verla no significa nada.", correct: false, response: "Puede parecer coincidencia… hasta que el corazón reconoce que no quiere dejarla pasar." },
      { title: "Una señal", text: "Ver el reencuentro como una puerta abierta por la vida.", correct: true, response: "Y cuando te volví a ver… entendí que no era cualquier casualidad." },
      { title: "Una nueva oportunidad", text: "Entender que lo que quedó pendiente puede ahora decirse.", correct: true, response: "El reencuentro también puede ser una invitación a hablar con el corazón." },
      { title: "Mirar hacia otro lado", text: "Tener miedo y dejar pasar la oportunidad.", correct: false, response: "No todos los caminos vuelven a abrirse dos veces." }
    ]
  },
  {
    id: 5, key: "verdad", title: "Ruinas de la Verdad",
    short: "La parte más difícil: decir lo que realmente sientes.",
    fragment: "Sentimiento Real", icon: "🏛️", heartIcon: "♥",
    description: "El último fragmento, el que permite abrir el tesoro final.",
    housePos: { x: 50, y: 25 },
    battlePrompts: [
      "¿Te asusta o te emociona intentar cosas nuevas?",
      "¿Qué te hace sentir realmente valorada por alguien?",
      "¿Cuál es tu palabra favorita para pensar en el futuro?"
    ],
    narrative: `Toda aventura llega a un punto
donde ya no basta con sentir.
También hay que decir la verdad.

Aquí se enfrentan los miedos:
al rechazo, a la duda,
a no saber qué pasará.

Pero hay sentimientos
que merecen ser dichos.

Elige tu verdad.`,
    requiredCorrect: 2,
    choices: [
      { title: "Callarlo otra vez", text: "Guardar el sentimiento y dejar la historia incompleta.", correct: false, response: "Callarlo puede parecer seguro… pero deja preguntas que duelen." },
      { title: "Decir la verdad", text: "Hablar desde el corazón, aunque implique valentía.", correct: true, response: "Porque hay sentimientos que merecen ser dichos." },
      { title: "Esperar eternamente", text: "Confiar en que el tiempo hará el trabajo por ti.", correct: false, response: "El tiempo puede ayudar… pero no reemplaza el valor de decir lo que uno siente." },
      { title: "Elegir el corazón", text: "Aceptar que amar implica riesgo, pero también sentido.", correct: true, response: "Amar siempre implica riesgo… pero también es donde todo cobra sentido." }
    ]
  }
];

const FINAL_POS = { x: 50, y: 8 };

// ===== STATE =====
const defaultProgress = {
  userName: "Aventurera", currentZone: 1, fragments: [], completedZones: [],
  choices: {}, customAnswers: {}, lastCompletionTime: 0, introSeen: false, finalUnlocked: false
};

let state = {
  user: null, isGuest: false, progress: clone(defaultProgress),
  currentScreen: "authScreen", currentZoneId: null, musicOn: false,
  battleEnemyHp: 0, currentAnswers: []
};

// ===== CHARACTER STATE =====
const player = {
  x: 50, y: 90, // percentage of map
  speed: 0.35,
  dir: 'up', // down, up, left, right
  frame: 0,
  frameTimer: 0,
  nearZone: null
};
const keys = {};
let gameLoop = null;

// ===== HELPERS =====
function qs(id) { return document.getElementById(id) }
function clone(o) { return JSON.parse(JSON.stringify(o)) }
function getUnlockedZoneIds(p = state.progress) {
  const ids = [1];
  for (let i = 1; i <= 5; i++) {
    if (p.completedZones.includes(i) && i < 5) {
      if (DEV_MODE) {
        ids.push(i + 1);
      } else {
        if (!p.lastCompletionTime) {
          ids.push(i + 1);
        } else {
          // Check if 24h passed
          if (Date.now() - p.lastCompletionTime >= 86400000) {
            ids.push(i + 1);
          }
        }
      }
    }
  }
  return [...new Set(ids)].sort((a, b) => a - b);
}
function isZoneUnlocked(z) {
  const unlocked = getUnlockedZoneIds();
  // Only the highest available zone + previously completed ones are playable
  if (state.progress.completedZones.includes(z)) return true;
  return unlocked.includes(z);
}
function isZoneCompleted(z) { return state.progress.completedZones.includes(z) }
function getZoneById(z) { return zones.find(zone => zone.id === z) || null }
function getCorrectCount(zone, idx) { return idx.map(i => zone.choices[i]).filter(c => c && c.correct).length }
function canCompleteZone(zone, idx) { return getCorrectCount(zone, idx) >= (zone.requiredCorrect || 1) }

// ===== PIXEL SPRITE RENDERER =====
const COLORS = {
  skin: '#f2bd9b', skinDark: '#c98a6c',
  hair: '#1c1d1f', hairDark: '#0e0e0f',
  top: '#ffffff', topDark: '#e0e0e0',
  skirt: '#3c6e47', skirtDark: '#224a29',
  shoes: '#222222', belt: '#754a32',
  sunglasses: '#222222', rim: '#f4f4f4'
};

function drawCharSprite(dir, frame) {
  const c = qs('charCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 32, 44);
  ctx.imageSmoothingEnabled = false;

  const p = (x, y, w, h, color) => { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };

  // Common: Top of hair
  p(8, 0, 16, 6, COLORS.hair);
  p(6, 4, 20, 6, COLORS.hair);

  if (dir === 'down') {
    // Back hair flowing down
    p(4, 10, 24, 16, COLORS.hairDark);

    // Face
    p(8, 8, 16, 8, COLORS.skin);
    p(6, 10, 2, 4, COLORS.skin);
    p(24, 10, 2, 4, COLORS.skin);

    // Sunglasses (White rims, dark lenses)
    p(8, 9, 7, 6, COLORS.rim);
    p(17, 9, 7, 6, COLORS.rim);
    p(9, 10, 5, 4, COLORS.sunglasses);
    p(18, 10, 5, 4, COLORS.sunglasses);

    // Front hair overlay sides
    p(4, 8, 4, 14, COLORS.hair);
    p(24, 8, 4, 14, COLORS.hair);
  } else if (dir === 'up') {
    // Back of head/hair all black
    p(4, 8, 24, 18, COLORS.hair);
    p(6, 26, 20, 4, COLORS.hair);
  } else if (dir === 'left') {
    // Back hair flowing
    p(12, 8, 14, 18, COLORS.hair);
    p(16, 26, 8, 4, COLORS.hair);

    // face
    p(6, 8, 8, 8, COLORS.skin);

    // Sunglasses
    p(6, 9, 6, 6, COLORS.rim);
    p(6, 10, 5, 4, COLORS.sunglasses);

    // Front hair
    p(12, 8, 6, 14, COLORS.hair);
  } else {
    // Back hair flowing
    p(6, 8, 14, 18, COLORS.hair);
    p(8, 26, 8, 4, COLORS.hair);

    // face
    p(18, 8, 8, 8, COLORS.skin);

    // Sunglasses
    p(20, 9, 6, 6, COLORS.rim);
    p(21, 10, 5, 4, COLORS.sunglasses);

    // Front hair
    p(14, 8, 6, 14, COLORS.hair);
  }

  // Body - White crop top
  p(8, 16, 16, 7, COLORS.top);
  if (dir === 'down' || dir === 'up') {
    p(6, 18, 4, 5, COLORS.top);
    p(22, 18, 4, 5, COLORS.top);
  }

  // Belly (skin)
  p(8, 23, 16, 2, COLORS.skinDark);

  // Belt
  p(8, 25, 16, 3, COLORS.belt);

  // Skirt
  p(6, 28, 20, 6, COLORS.skirt);
  p(4, 34, 24, 4, COLORS.skirtDark); // pleats

  // Arms
  if (dir === 'left') {
    p(4, 18, 4, 8, COLORS.skin);
    p(4, 26, 4, 4, COLORS.skinDark);
  } else if (dir === 'right') {
    p(24, 18, 4, 8, COLORS.skin);
    p(24, 26, 4, 4, COLORS.skinDark);
  } else {
    p(4, 18, 4, 8, COLORS.skin);
    p(24, 18, 4, 8, COLORS.skin);
    p(4, 26, 4, 4, COLORS.skinDark);
    p(24, 26, 4, 4, COLORS.skinDark);
  }

  // Legs/shoes with walk frame
  const legOffset = frame === 1 ? 2 : frame === 3 ? -2 : 0;
  p(10 + legOffset, 38, 4, 4, COLORS.skinDark);
  p(10 + legOffset, 42, 5, 2, COLORS.shoes);
  p(18 - legOffset, 38, 4, 4, COLORS.skinDark);
  p(17 - legOffset, 42, 5, 2, COLORS.shoes);
}

// ===== MOVEMENT SYSTEM =====
function startGameLoop() {
  if (gameLoop) return;
  let last = performance.now();
  function tick(now) {
    const dt = (now - last) / 16.67; // normalize to ~60fps
    last = now;
    if (state.currentScreen === 'mapScreen') {
      updatePlayer(dt);
      renderCharacter();
      checkZoneProximity();
      checkCountdown();
    }
    gameLoop = requestAnimationFrame(tick);
  }
  gameLoop = requestAnimationFrame(tick);
}

function checkCountdown() {
  const p = qs("nextMissionTimer");
  if (!p) return;
  if (DEV_MODE || state.progress.fragments.length >= 5) { p.style.display = "none"; return; }

  const lastC = state.progress.completedZones.length;
  if (lastC > 0 && state.progress.lastCompletionTime) {
    const nextUnlock = state.progress.lastCompletionTime + 86400000;
    const left = nextUnlock - Date.now();
    if (left > 0) {
      p.style.display = "block";
      const h = Math.floor(left / 3600000).toString().padStart(2, '0');
      const m = Math.floor((left % 3600000) / 60000).toString().padStart(2, '0');
      const s = Math.floor((left % 60000) / 1000).toString().padStart(2, '0');
      p.textContent = `Siguiente misión habilitada en: ${h}:${m}:${s}`;
    } else {
      p.style.display = "none";
    }
  } else {
    p.style.display = "none";
  }
}

function stopGameLoop() {
  if (gameLoop) { cancelAnimationFrame(gameLoop); gameLoop = null; }
}

function updatePlayer(dt) {
  let dx = 0, dy = 0;
  if (keys['ArrowUp'] || keys['KeyW']) { dy = -1; player.dir = 'up'; }
  if (keys['ArrowDown'] || keys['KeyS']) { dy = 1; player.dir = 'down'; }
  if (keys['ArrowLeft'] || keys['KeyA']) { dx = -1; player.dir = 'left'; }
  if (keys['ArrowRight'] || keys['KeyD']) { dx = 1; player.dir = 'right'; }

  const moving = dx !== 0 || dy !== 0;
  const charEl = qs('mapCharacter');

  if (moving) {
    // Normalize diagonal
    if (dx !== 0 && dy !== 0) { dx *= 0.707; dy *= 0.707; }
    player.x = Math.max(3, Math.min(97, player.x + dx * player.speed * dt));
    player.y = Math.max(5, Math.min(95, player.y + dy * player.speed * dt));

    // Walk animation
    player.frameTimer += dt;
    if (player.frameTimer > 5) { player.frame = (player.frame + 1) % 4; player.frameTimer = 0; }
    if (charEl) charEl.classList.add('walking');
  } else {
    player.frame = 0;
    player.frameTimer = 0;
    if (charEl) charEl.classList.remove('walking');
  }
}

function renderCharacter() {
  const charEl = qs('mapCharacter');
  if (!charEl) return;
  charEl.style.left = player.x + '%';
  charEl.style.top = player.y + '%';
  drawCharSprite(player.dir, player.frame);
}

function checkZoneProximity() {
  const prompt = qs('interactPrompt');
  let closest = null;
  let closestDist = Infinity;
  const INTERACT_DIST = 8; // percentage distance

  // Check houses
  zones.forEach(zone => {
    const dist = Math.hypot(player.x - zone.housePos.x, player.y - zone.housePos.y);
    if (dist < INTERACT_DIST && dist < closestDist && isZoneUnlocked(zone.id)) {
      closest = { type: 'house', zone };
      closestDist = dist;
    }
  });

  // Check final castle/boss (in top of map)
  if (state.progress.fragments.length === 5) {
    const dist = Math.hypot(player.x - FINAL_POS.x, player.y - FINAL_POS.y);
    if (dist < INTERACT_DIST && dist < closestDist) {
      closest = { type: 'final' };
      closestDist = dist;
    }
  }

  player.nearZone = closest;
  if (prompt) {
    if (closest) {
      prompt.classList.add('visible');
      if (closest.type === 'house') {
        prompt.textContent = isZoneCompleted(closest.zone.id) ? `✓ MISIÓN COMPLETADA` : `ENTER ▶ ENTRAR A MISIÓN`;
      } else if (closest.type === 'final') {
        prompt.textContent = 'ENTER ▶ ABRIR TESORO';
      }
    } else {
      prompt.classList.remove('visible');
    }
  }
}

function interactWithZone() {
  if (!player.nearZone) return;
  if (player.nearZone.type === 'house') {
    const zid = player.nearZone.zone.id;
    if (isZoneCompleted(zid)) {
      openZone(zid);
    } else {
      openBattleScreen(zid);
    }
  } else if (player.nearZone.type === 'final') {
    openFinalScreen();
  }
}

// ===== KEYBOARD INPUT =====
function bindMovement() {
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
      e.preventDefault();
      keys[e.code] = true;
    }
    if (e.code === 'Enter' && state.currentScreen === 'mapScreen') {
      e.preventDefault();
      interactWithZone();
    }
    if (e.key === 'Escape' && qs('fragmentModal').classList.contains('active')) {
      closeFragmentModal();
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  // Mobile D-pad
  const dirs = { dpadUp: 'KeyW', dpadDown: 'KeyS', dpadLeft: 'KeyA', dpadRight: 'KeyD' };
  Object.entries(dirs).forEach(([id, code]) => {
    const btn = qs(id);
    if (!btn) return;
    const start = e => { e.preventDefault(); keys[code] = true; };
    const stop = e => { e.preventDefault(); keys[code] = false; };
    btn.addEventListener('pointerdown', start);
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointerleave', stop);
    btn.addEventListener('pointercancel', stop);
  });

  const actionBtn = qs('actionBtnMobile');
  if (actionBtn) {
    actionBtn.addEventListener('pointerdown', e => { e.preventDefault(); interactWithZone(); });
  }
}

// ===== SCREENS =====
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(e => e.classList.remove("active"));
  const t = qs(id); if (t) { t.classList.add("active"); state.currentScreen = id; }
  updateHudVisibility();
  if (id === 'mapScreen') { startGameLoop(); renderCharacter(); }
}
function updateHudVisibility() {
  const h = qs("hud"); if (h) h.classList.toggle("hidden", state.currentScreen === "authScreen");
}

// ===== HUD =====
function updateHud() {
  const bar = qs("fragmentBar");
  if (bar) {
    bar.innerHTML = "";
    zones.forEach(z => {
      const el = document.createElement("span");
      el.className = `heart ${state.progress.fragments.includes(z.key) ? "collected" : ""}`;
      el.textContent = "♥";
      el.title = z.fragment;
      bar.appendChild(el);
    });
  }
  const fc = qs("hudFragCount");
  if (fc) fc.textContent = state.progress.fragments.length;
  const ab = qs("btnAudio");
  if (ab) ab.classList.toggle("active", state.musicOn);
}
function updateProgressText() {
  const p = qs("progressText");
  if (p) p.textContent = `${state.progress.fragments.length}/5 fragmentos`;
}

// ===== SAVE / LOAD =====
function saveLocalProgress() { localStorage.setItem(GAME_KEY, JSON.stringify(state.progress)) }
async function saveProgress() {
  if (state.isGuest || !state.user || !USE_SUPABASE || !supabaseClient) { saveLocalProgress(); return }
  const payload = {
    user_id: state.user.id, user_name: state.progress.userName, current_zone: state.progress.currentZone,
    fragments: state.progress.fragments, completed_zones: state.progress.completedZones, choices: state.progress.choices,
    custom_answers: state.progress.customAnswers, last_completion_time: state.progress.lastCompletionTime,
    intro_seen: state.progress.introSeen, final_unlocked: state.progress.finalUnlocked, updated_at: new Date().toISOString()
  };
  const { error } = await supabaseClient.from("romantic_game_progress").upsert(payload, { onConflict: "user_id" });
  if (error) { console.error(error); saveLocalProgress() }
}
async function loadProgress() {
  if (state.isGuest || !state.user || !USE_SUPABASE || !supabaseClient) {
    const l = localStorage.getItem(GAME_KEY);
    state.progress = l ? { ...clone(defaultProgress), ...JSON.parse(l) } : clone(defaultProgress);
    if (!state.progress.customAnswers) state.progress.customAnswers = {};
    if (!state.progress.lastCompletionTime) state.progress.lastCompletionTime = 0;
    return;
  }
  const { data, error } = await supabaseClient.from("romantic_game_progress").select("*").eq("user_id", state.user.id).maybeSingle();
  if (error) { console.error(error); state.progress = clone(defaultProgress); return }
  if (!data) { state.progress = clone(defaultProgress); state.progress.userName = state.user.email ? state.user.email.split("@")[0] : "Aventurera"; await saveProgress(); return }
  state.progress = {
    userName: data.user_name || (state.user.email ? state.user.email.split("@")[0] : "Aventurera"),
    currentZone: data.current_zone || 1, fragments: Array.isArray(data.fragments) ? data.fragments : [],
    completedZones: Array.isArray(data.completed_zones) ? data.completed_zones : [],
    choices: data.choices && typeof data.choices === "object" ? data.choices : {},
    customAnswers: data.custom_answers && typeof data.custom_answers === "object" ? data.custom_answers : {},
    lastCompletionTime: data.last_completion_time || 0,
    introSeen: Boolean(data.intro_seen), finalUnlocked: Boolean(data.final_unlocked)
  };
}
async function resetProgress() {
  state.progress = clone(defaultProgress);
  state.progress.userName = state.user && state.user.email ? state.user.email.split("@")[0] : "Aventurera";
  player.x = 50; player.y = 90;
  await saveProgress(); renderAll(); showScreen("introScreen");
}

// ===== RENDER =====
function renderIntro() { const t = qs("introText"); if (t) t.textContent = introNarrative }

// Soldier NPC renderer
function drawSoldierSprite(ctx) {
  const p = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  ctx.clearRect(0, 0, 32, 44);
  const armor = '#9098d0', armorDark = '#6870a0', skin = '#f2bd9b',
    helm = '#a0a8e0', sword = '#e0e0e0', swordGlow = '#ffffaa';

  // Helm
  p(8, 4, 16, 10, helm);
  p(14, 0, 4, 6, armorDark); // crest
  p(6, 8, 20, 6, helm);
  p(10, 14, 12, 4, armorDark); // visor shadow
  p(12, 14, 2, 2, '#000'); p(18, 14, 2, 2, '#000'); // eyes

  // Body armor
  p(8, 18, 16, 12, armor);
  p(6, 20, 4, 8, armorDark); p(22, 20, 4, 8, armorDark); // arms

  // Sword (left arm area)
  p(4, 22, 2, 10, sword);
  p(2, 24, 6, 2, swordGlow); // crossguard

  // Legs
  p(10, 30, 4, 6, armorDark); p(18, 30, 4, 6, armorDark);
  p(8, 36, 6, 4, '#333'); p(18, 36, 6, 4, '#333'); // Boots
}

function drawSoldierSpriteBig(ctx) {
  ctx.save();
  ctx.scale(2, 2);
  drawSoldierSprite(ctx);
  ctx.restore();
}

function isValidAnswer(text) {
  if (text.length < 2) return false;
  if (/^([a-zA-Z])\1{3,}$/.test(text)) return false; // rechaza aaaa
  const vowels = text.match(/[aeiouyáéíóú]/gi);
  if (!vowels || vowels.length < 1) return false;
  return true;
}

function openBattleScreen(zoneId) {
  state.currentZoneId = zoneId;
  const zone = getZoneById(zoneId);
  if (!zone) return;

  state.battleEnemyHp = 3;
  state.currentAnswers = [];
  updateEnemyHpBar();
  qs("battleMessage").textContent = `¡Un guardián bloquea la misión de ${zone.title}! Faltan 3 respuestas.`;

  const qEl = qs("battleQuestion");
  if (qEl) qEl.textContent = zone.battlePrompts && zone.battlePrompts.length > 0 ? zone.battlePrompts[0] : "¿Algo que te guste mucho?";

  const iEl = qs("battleInput");
  if (iEl) {
    iEl.value = "";
    iEl.placeholder = "Respuesta (1 de 3)...";
  }

  const ctx = qs("enemyCanvas").getContext("2d");
  drawSoldierSpriteBig(ctx);

  qs("enemyContainer").classList.remove("hit");
  const btn = qs("btnAttack");
  if (btn) {
    btn.disabled = false;
    btn.onclick = attackEnemy;
  }
  const btnFlee = qs("btnFlee");
  if (btnFlee) btnFlee.onclick = () => showScreen("mapScreen");

  showScreen("battleScreen");
}

function updateEnemyHpBar() {
  const bar = qs("enemyHpBar");
  if (bar) bar.style.width = Math.max(0, (state.battleEnemyHp / 3 * 100)) + "%";
}

function attackEnemy() {
  if (state.currentScreen !== "battleScreen" || state.battleEnemyHp <= 0) return;

  const inputEl = qs("battleInput");
  if (inputEl) {
    const answer = inputEl.value.trim();
    if (!isValidAnswer(answer)) {
      alert("¡Escribe una respuesta real! (Se requieren palabras con sentido, no solo letras al azar).");
      return;
    }
    state.currentAnswers.push(answer);
    inputEl.value = "";
  }

  state.battleEnemyHp--;
  updateEnemyHpBar();
  const c = qs("enemyContainer");
  if (c) {
    c.classList.add("hit");
    setTimeout(() => c.classList.remove("hit"), 150);
  }

  if (state.battleEnemyHp > 0) {
    if (inputEl) inputEl.placeholder = `Respuesta (${4 - state.battleEnemyHp} de 3)...`;
    const msgs = ["", "¡Aún resiste! Dame otra respuesta.", "¡Ya casi cae! ¡Solo una respuesta más!"];
    qs("battleMessage").textContent = msgs[state.battleEnemyHp];

    // Cambiar la pregunta a la siguiente del arreglo (0, 1, 2)
    const zone = getZoneById(state.currentZoneId);
    const qEl = qs("battleQuestion");
    const nextQuestionIndex = 3 - state.battleEnemyHp; // con hp=2 -> idx=1; con hp=1 -> idx=2
    if (qEl && zone && zone.battlePrompts) {
      qEl.textContent = zone.battlePrompts[nextQuestionIndex] || "¿Siguiente cosa?";
    }
  } else {
    if (!state.progress.customAnswers) state.progress.customAnswers = {};
    if (state.currentAnswers.length > 0) {
      state.progress.customAnswers[state.currentZoneId] = state.currentAnswers.join(" | ");
    }
    saveProgress();

    qs("battleMessage").textContent = "¡Guardián vencido! Has despejado el camino.";
    qs("battleQuestion").textContent = "";
    if (inputEl) {
      inputEl.placeholder = "";
      inputEl.value = "";
    }

    qs("btnAttack").disabled = true;
    setTimeout(() => openZone(state.currentZoneId), 1500);
  }
}

function renderMap() {
  const container = qs("mapNodes");
  if (!container) return;
  container.innerHTML = "";

  // Overworld: Houses and Final Treasure
  zones.forEach(zone => {
    const unlocked = isZoneUnlocked(zone.id);
    const completed = isZoneCompleted(zone.id);

    const node = document.createElement("div");
    node.className = "map-node";
    node.style.left = `${zone.housePos.x}%`;
    node.style.top = `${zone.housePos.y}%`;

    const house = document.createElement("div");
    house.className = "css-house";
    house.style.position = "static";
    house.style.margin = "0 auto";
    if (!unlocked) {
      house.style.filter = "grayscale(1) brightness(0.6)";
    }

    const lbl = document.createElement("span");
    lbl.className = "node-label";
    lbl.style.marginTop = "8px";
    lbl.textContent = completed ? "✓" : unlocked ? "!" : "🔒";

    node.appendChild(house);
    node.appendChild(lbl);
    container.appendChild(node);

    if (completed) {
      for (let s = 0; s < 3; s++) {
        const sp = document.createElement("div");
        sp.className = "sparkle";
        sp.style.left = `${zone.housePos.x + (Math.random() * 8 - 4)}%`;
        sp.style.top = `${zone.housePos.y - 4 + (Math.random() * 8 - 4)}%`;
        sp.style.animationDelay = `${s * 0.4}s`;
        container.appendChild(sp);
      }
    }
  });

  if (state.progress.fragments.length === 5) {
    const fn = document.createElement("div");
    fn.className = "map-node";
    fn.style.left = FINAL_POS.x + "%"; fn.style.top = FINAL_POS.y + "%";
    fn.innerHTML = `<div class="node-btn completed unlocked" style="width:48px;height:48px;font-size:24px" title="Tesoro Final">🏰</div><span class="node-label">TESORO FINAL</span>`;
    container.appendChild(fn);
  }
  const zl = qs("zoneList"); if (zl) {
    zl.innerHTML = "";
    zones.forEach(zone => {
      const unlocked = isZoneUnlocked(zone.id), completed = isZoneCompleted(zone.id);
      const row = document.createElement("div");
      row.className = `zone-line ${completed ? "done" : ""}`;
      row.innerHTML = `<div><strong>${zone.icon} ${zone.title}</strong><span class="panel-note">${zone.fragment}</span></div><span class="zone-status ${completed ? "done" : unlocked ? "available" : "blocked"}">${completed ? "✓ HECHA" : unlocked ? "▶ IR" : "🔒"}</span>`;
      zl.appendChild(row);
    });
  }
  updateProgressText();
  renderCharacter();
}

function renderScene(zoneId) {
  const zone = getZoneById(zoneId); if (!zone) return;
  state.currentZoneId = zoneId;
  qs("sceneTag").textContent = `${zone.icon} ZONA ${zone.id}`;
  qs("sceneTitle").textContent = zone.title;
  qs("sceneFragmentMeta").textContent = `Fragmento: ${zone.fragment}`;
  qs("sceneNarrative").textContent = zone.narrative;

  const fb = qs("choiceFeedback"); fb.classList.remove("active"); fb.textContent = "";
  const grid = qs("choiceGrid"); grid.innerHTML = "";
  const selected = state.progress.choices[zone.key] || [];

  zone.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.disabled = selected.includes(i) || isZoneCompleted(zoneId);
    btn.innerHTML = `<strong>▶ ${choice.title}</strong><span>${choice.text}</span>`;
    btn.addEventListener("click", () => selectChoice(zoneId, i));
    grid.appendChild(btn);
  });

  if (isZoneCompleted(zoneId)) {
    fb.textContent = "✓ Esta zona ya fue completada.";
    fb.classList.add("active");
  }
}

// ===== GAME LOGIC =====
async function selectChoice(zoneId, choiceIndex) {
  const zone = getZoneById(zoneId); if (!zone) return;
  const choice = zone.choices[choiceIndex]; if (!choice) return;
  const sel = state.progress.choices[zone.key] || [];
  if (!sel.includes(choiceIndex)) sel.push(choiceIndex);
  state.progress.choices[zone.key] = sel;
  const canComplete = canCompleteZone(zone, sel);
  const msg = choice.response + (canComplete && !isZoneCompleted(zoneId) ? "\n\n▶ Has descubierto lo suficiente para reclamar el fragmento." : "");
  await saveProgress(); renderScene(zoneId);
  const fb = qs("choiceFeedback"); fb.textContent = msg; fb.classList.add("active");
  if (canComplete && !isZoneCompleted(zoneId)) setTimeout(() => completeZone(zoneId), 500);
}

async function completeZone(zoneId) {
  const zone = getZoneById(zoneId); if (!zone) return;
  if (!state.progress.completedZones.includes(zoneId)) {
    state.progress.completedZones.push(zoneId);
    state.progress.lastCompletionTime = Date.now();
  }
  if (!state.progress.fragments.includes(zone.key)) state.progress.fragments.push(zone.key);
  state.progress.currentZone = Math.min(zoneId + 1, 5);
  state.progress.finalUnlocked = state.progress.fragments.length === 5;
  await saveProgress(); updateHud(); openFragmentModal(zone);
}

function openFragmentModal(zone) {
  qs("fragmentIcon").textContent = "◆";
  qs("fragmentIcon").style.color = zone.id === 1 ? "#50c050" : zone.id === 2 ? "#5090e0" : zone.id === 3 ? "#e0c040" : zone.id === 4 ? "#a060d0" : "#e05070";
  qs("fragmentTitle").textContent = `¡Has obtenido: ${zone.fragment}!`;
  qs("fragmentDescription").textContent = zone.description;
  qs("fragmentModal").classList.add("active");
}

function openZone(zoneId) { if (!isZoneUnlocked(zoneId)) return; renderScene(zoneId); showScreen("sceneScreen") }
function openFinalScreen() {
  qs("finalMessage").textContent = finalNarrative;
  const lb = qs("specialLetter"); lb.style.display = "none"; lb.textContent = specialLetterText;
  const answers = state.progress.customAnswers || {};
  if (Object.keys(answers).length > 0) {
    let answersText = "\n\n--- TUS RESPUESTAS GUARDADAS ---\n";
    zones.forEach(zone => {
      if (zone.battlePrompts && answers[zone.id]) {
        // Formatear las múltiples respuestas:
        // asumiendo que las respuestas se guardaron juntas separadas por ' | '
        const sepAnswers = answers[zone.id].split(" | ");
        zone.battlePrompts.forEach((prompt, idx) => {
          if (sepAnswers[idx]) {
            answersText += `\n✦ ${prompt}\n> "${sepAnswers[idx]}"\n`;
          }
        });
      } else if (zone.battlePrompt && answers[zone.id]) { // Fallback for old data
        answersText += `\n✦ ${zone.battlePrompt}\n> "${answers[zone.id]}"\n`;
      }
    });
    lb.textContent += answersText;
  }
  showScreen("finalScreen");
}

async function closeFragmentModal() {
  qs("fragmentModal").classList.remove("active");
  renderMap();
  if (state.progress.finalUnlocked) openFinalScreen(); else showScreen("mapScreen");
}

function renderAll() { updateHud(); renderIntro(); renderMap() }

// ===== AUTH =====
async function register() {
  if (!USE_SUPABASE || !supabaseClient) { qs("authStatus").textContent = "Configura Supabase o usa MODO LOCAL."; return }
  const e = qs("email").value.trim(), p = qs("password").value.trim();
  if (!e || !p) { qs("authStatus").textContent = "Ingresa correo y contraseña."; return }
  qs("authStatus").textContent = "Creando cuenta...";
  const { error } = await supabaseClient.auth.signUp({ email: e, password: p });
  qs("authStatus").textContent = error ? error.message : "Cuenta creada. Revisa tu correo.";
}

async function login() {
  if (!USE_SUPABASE || !supabaseClient) { qs("authStatus").textContent = "Configura Supabase o usa MODO LOCAL."; return }
  const e = qs("email").value.trim(), p = qs("password").value.trim();
  if (!e || !p) { qs("authStatus").textContent = "Ingresa correo y contraseña."; return }
  qs("authStatus").textContent = "Entrando...";
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email: e, password: p });
  if (error) { qs("authStatus").textContent = error.message; return }
  state.user = data.user; state.isGuest = false;
  await loadProgress(); renderAll();
  showScreen(state.progress.introSeen ? "mapScreen" : "introScreen");
  qs("authStatus").textContent = "";
}

async function signOut() {
  if (!state.isGuest && USE_SUPABASE && supabaseClient) await supabaseClient.auth.signOut();
  state = { user: null, isGuest: false, progress: clone(defaultProgress), currentScreen: "authScreen", currentZoneId: null, musicOn: false };
  player.x = 50; player.y = 90;
  showScreen("authScreen"); updateHud();
}

async function continueAsGuest() {
  state.isGuest = true; state.user = { id: "guest-local" };
  await loadProgress(); renderAll();
  showScreen(state.progress.introSeen ? "mapScreen" : "introScreen");
  qs("authStatus").textContent = "";
}

async function checkExistingSession() {
  if (!USE_SUPABASE || !supabaseClient) return;
  const { data } = await supabaseClient.auth.getSession();
  if (data.session && data.session.user) {
    state.user = data.session.user; state.isGuest = false;
    await loadProgress(); renderAll();
    showScreen(state.progress.introSeen ? "mapScreen" : "introScreen");
  }
}

async function toggleMusic() {
  const audio = qs("bgMusic");
  if (MUSIC_URL && !audio.src) audio.src = MUSIC_URL;
  if (!MUSIC_URL) { alert("Agrega una URL .mp3 en MUSIC_URL."); return }
  if (state.musicOn) { audio.pause(); state.musicOn = false }
  else { try { await audio.play(); state.musicOn = true } catch (e) { console.error(e) } }
  updateHud();
}

// ===== BIND EVENTS =====
function bindEvents() {
  qs("btnRegister").addEventListener("click", register);
  qs("btnLogin").addEventListener("click", login);
  qs("btnGuest").addEventListener("click", continueAsGuest);
  qs("btnStartAdventure").addEventListener("click", async () => {
    state.progress.introSeen = true; await saveProgress(); renderMap(); showScreen("mapScreen");
  });
  qs("btnBackToIntro").addEventListener("click", () => showScreen("introScreen"));
  qs("btnBackMapFromScene").addEventListener("click", () => { renderMap(); showScreen("mapScreen") });
  qs("btnBackToMapFromFinal").addEventListener("click", () => { renderMap(); showScreen("mapScreen") });
  qs("btnContinueAfterFragment").addEventListener("click", closeFragmentModal);
  qs("btnSignOut").addEventListener("click", signOut);
  qs("btnResetProgress").addEventListener("click", resetProgress);
  qs("btnOpenLetter").addEventListener("click", () => { const el = qs("specialLetter"); el.classList.toggle("active") });
  qs("btnWhatsApp").addEventListener("click", () => window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer"));
  qs("btnAudio").addEventListener("click", toggleMusic);
}

// ===== INIT =====
function hideLoading() { setTimeout(() => { const l = qs("loadingScreen"); if (l) l.classList.add("hidden") }, 1200) }

bindEvents();
bindMovement();
renderIntro();
updateHud();
drawCharSprite('down', 0);
checkExistingSession();
hideLoading();

console.log(`
-- SQL para Supabase:
create table if not exists public.romantic_game_progress (
  user_id uuid primary key, user_name text,
  current_zone int default 1, fragments jsonb default '[]'::jsonb,
  completed_zones jsonb default '[]'::jsonb, choices jsonb default '{}'::jsonb,
  intro_seen boolean default false, final_unlocked boolean default false,
  updated_at timestamptz default now()
);
alter table public.romantic_game_progress enable row level security;
create policy "Users can view own progress" on public.romantic_game_progress for select using (auth.uid() = user_id);
create policy "Users can insert own progress" on public.romantic_game_progress for insert with check (auth.uid() = user_id);
create policy "Users can update own progress" on public.romantic_game_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
`);

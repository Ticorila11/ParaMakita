/* =========================================================
   INVITACIÓN INTERACTIVA · CONFIGURACIÓN PERSONALIZABLE
   Editá este objeto para adaptar la experiencia a ustedes.
========================================================= */
const CONFIG = {
  nombreNovia: "Maka", // Opcional: se puede usar en textos personalizados.
  numeroWhatsApp: "5491125772016", // País + área + número, sin +, espacios ni guiones.
  cancion: "audio/cancion.mp3",
  sonidos: {
    error: "audio/error.mp3",
    pop: "audio/pop.mp3",
    sorpresa: "audio/sorpresa.mp3",
    celebracion: "audio/risita.mp3",
    click: "audio/click.mp3"
  },
  volumenMusica: 0.50,
  volumenEfectos: 0.55,
  fraseInicial: "Mi novia, la más hermosita del universo ❤️",
  pregunta: " Vamos a cumplir 1 mes y me preguntaba ¿Querés tener una segunda cita conmigo? 🙂‍↕️❤️",
  mensajeAceptacion: "¡SABÍA QUE IBAS A DECIR QUE SÍ! 😂",
  mensajeFinal: "Ya quiero que llegue ese día. ❤️",
  mensajesNo: [
    "Me parece que te equivocaste JAJAJA.",
    "¿Segura que apretaste el botón correcto? 👀",
    "Esa opción está temporalmente fuera de servicio.",
    "Mmm... creo que hubo un error.",
    "No aceptamos esa respuesta, señorita.",
    "Intentá de nuevo, pero pensalo bien.",
    "¿Cómo que NO? 😭",
    "El sistema no reconoce esa respuesta.",
    "Esa opción no está disponible para vos.",
    "JAJAJA, casi. Casi..."
  ],
  planes: [
    { nombre: "Cena romántica", descripcion: "Una linda cena juntos, rica comida y vos. ¿Qué más?", imagen: "", emoji: "🍝" },
    { nombre: "Cine y pochoclos", descripcion: "Una película, algo rico y muchas ganas de abrazarte.", imagen: "", emoji: "🍿" },
    { nombre: "Cafecito y paseo", descripcion: "Una tarde tranquila para caminar y charlar de todo.", imagen: "", emoji: "☕" },
    { nombre: "Tarde de aventuras", descripcion: "Un plan sorpresa que tengo preparado para nosotros.", imagen: "", emoji: "✨" },
    { nombre: "Vos elegís, yo organizo", descripcion: "Tu deseo es una orden, señorita. 💜", imagen: "", emoji: "💌" }
  ],
  horarios: ["12:00", "13:00", "14:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "21:30", "22:00"],
  // null = cualquier fecha futura. Para limitar, usar por ejemplo: ["2027-01-15", "2027-01-22"]
  fechasDisponibles: null,
  colores: { lila: "#C7ADFF", amarillo: "#FFCE57", rosa: "#FF7091" }
};

//d9c9f7 lila - fff0b9 amarillo - f4b9c8 rosa

const $ = (selector) => document.querySelector(selector);
const screens = [...document.querySelectorAll('.screen')];
const music = $('#backgroundMusic');
const effectAudio = $('#effectAudio');
let effectsEnabled = true;
let selectedPlan = null;
let selectedDate = null;
let selectedTime = null;
let attempts = 0;
let currentMonth = new Date();
currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
let lastMessage = -1;

// Textos editables desde CONFIG.
if (CONFIG.fraseInicial) $('#welcomeTitle').innerHTML = CONFIG.fraseInicial.replace('la más hermosita', '<em>la más hermosita</em>').replace('❤️', '<span class="pink-heart">♥</span>');
if (CONFIG.pregunta) $('#questionTitle').textContent = CONFIG.pregunta;
if (CONFIG.mensajeAceptacion) $('#celebrationTitle').textContent = CONFIG.mensajeAceptacion;
if (CONFIG.mensajeFinal) $('#summaryScreen .lead').textContent = CONFIG.mensajeFinal;

function showScreen(id) {
  screens.forEach(screen => {
    const active = screen.id === id;
    screen.classList.toggle('active', active);
    screen.setAttribute('aria-hidden', String(!active));
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function playEffect(name) {
  if (!effectsEnabled || !CONFIG.sonidos[name]) return;
  // Un único canal evita una acumulación molesta de efectos.
  effectAudio.pause();
  effectAudio.currentTime = 0;
  effectAudio.src = CONFIG.sonidos[name];
  effectAudio.volume = CONFIG.volumenEfectos;
  effectAudio.play().catch(() => {});
}
function startMusic() {
  music.src = CONFIG.cancion;
  music.volume = CONFIG.volumenMusica;
  music.play().then(() => {
    $('#musicPlayer').hidden = false;
    $('#musicPlayer').classList.add('playing');
    $('#musicToggle').textContent = 'Ⅱ';
    $('#musicToggle').setAttribute('aria-label', 'Pausar música');
    $('#musicStatus').textContent = 'sonando bajito...';
  }).catch(() => {
    $('#musicPlayer').hidden = false;
    $('#musicStatus').textContent = 'tocá ▶ para reproducir';
    $('#musicToggle').textContent = '▶';
  });
}
function burst(count = 24) {
  const symbols = ['♡', '♥', '✦', '✧', '💜', '✨'];
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('span');
    particle.className = 'confetti';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${45 + Math.random() * 10}%`;
    particle.style.top = `${45 + Math.random() * 10}%`;
    particle.style.setProperty('--dx', `${(Math.random() - .5) * 520}px`);
    particle.style.setProperty('--dy', `${(Math.random() - .5) * 520}px`);
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1900);
  }
}

// Fondo de pequeñas estrellitas.
const sparkleField = $('#sparkleField');
for (let i = 0; i < 25; i++) {
  const star = document.createElement('span');
  star.className = 'sparkle'; star.textContent = i % 3 === 0 ? '✧' : '·';
  star.style.left = `${Math.random() * 100}%`; star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 3}s`; star.style.fontSize = `${9 + Math.random() * 13}px`;
  sparkleField.appendChild(star);
}

$('#enterButton').addEventListener('click', () => {
  playEffect('click'); startMusic(); burst(16); showScreen('questionScreen');
});
$('#musicToggle').addEventListener('click', () => {
  if (music.paused) {
    music.play().then(() => {
      $('#musicPlayer').classList.add('playing'); $('#musicToggle').textContent = 'Ⅱ';
      $('#musicToggle').setAttribute('aria-label', 'Pausar música'); $('#musicStatus').textContent = 'sonando bajito...';
    }).catch(() => { $('#musicStatus').textContent = 'no se pudo reproducir'; });
  } else {
    music.pause(); $('#musicPlayer').classList.remove('playing'); $('#musicToggle').textContent = '▶';
    $('#musicToggle').setAttribute('aria-label', 'Reproducir música'); $('#musicStatus').textContent = 'en pausa';
  }
});
$('#soundToggle').addEventListener('click', () => {
  effectsEnabled = !effectsEnabled;
  $('#soundToggle').classList.toggle('muted', !effectsEnabled);
  $('#soundToggle').setAttribute('aria-label', effectsEnabled ? 'Desactivar efectos de sonido' : 'Activar efectos de sonido');
  $('#soundToggle').textContent = effectsEnabled ? '♫' : '♪';
});

// Botón NO: escapa del puntero y también de los intentos táctiles.
const noButton = $('#noButton');
const answerArea = $('#answerArea');
function randomMessage() {
  if (!CONFIG.mensajesNo.length) return;
  let index = Math.floor(Math.random() * CONFIG.mensajesNo.length);
  if (CONFIG.mensajesNo.length > 1 && index === lastMessage) index = (index + 1) % CONFIG.mensajesNo.length;
  lastMessage = index;
  const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = CONFIG.mensajesNo[index];
  $('#toastZone').replaceChildren(toast); setTimeout(() => toast.remove(), 2100);
  playEffect('pop');
}
function escapeNo(event) {
  if (event) { event.preventDefault(); event.stopPropagation(); }
  attempts++;
  $('#attemptCounter').innerHTML = `Intentos de decir que no: <strong>${attempts}</strong>`;
  randomMessage(); playEffect('error');
  const areaRect = answerArea.getBoundingClientRect();
  const btnRect = noButton.getBoundingClientRect();
  const maxX = Math.max(0, areaRect.width - btnRect.width - 10);
  const maxY = 55;
  const x = 5 + Math.random() * maxX;
  const y = (Math.random() - .5) * maxY;
  noButton.style.position = 'absolute';
  noButton.style.left = `${x}px`;
  noButton.style.top = `calc(50% + ${y}px)`;
  noButton.style.transform = `translateY(-50%) rotate(${(Math.random() - .5) * 22}deg) scale(${.85 + Math.random() * .35})`;
  noButton.style.transition = 'left .18s ease, top .18s ease, transform .18s ease';
  if (attempts % 4 === 0) {
    noButton.animate([{ opacity: 1 }, { opacity: 0, offset: .4 }, { opacity: 1 }], { duration: 550 });
  }
}
noButton.addEventListener('pointerenter', escapeNo);
noButton.addEventListener('pointerdown', escapeNo);
noButton.addEventListener('click', escapeNo);
noButton.addEventListener('focus', escapeNo);
$('#yesButton').addEventListener('click', () => {
  playEffect('celebracion'); burst(48); showScreen('celebrationScreen');
});
$('#toPlansButton').addEventListener('click', () => { playEffect('click'); renderPlans(); showScreen('plansScreen'); });

function renderPlans() {
  const grid = $('#plansGrid'); grid.replaceChildren();
  CONFIG.planes.forEach((plan, index) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'plan-card';
    card.setAttribute('aria-pressed', String(selectedPlan === index));
    const visual = document.createElement('div'); visual.className = 'plan-visual';
    if (plan.imagen) {
      const img = document.createElement('img'); img.src = plan.imagen; img.alt = plan.nombre; img.loading = 'lazy';
      img.onerror = () => { visual.textContent = plan.emoji || '💜'; }; visual.appendChild(img);
    } else visual.textContent = plan.emoji || '💜';
    const copy = document.createElement('div'); copy.className = 'plan-copy';
    const title = document.createElement('h3'); title.textContent = plan.nombre;
    const description = document.createElement('p'); description.textContent = plan.descripcion;
    copy.append(title, description);
    const check = document.createElement('span'); check.className = 'plan-check'; check.textContent = '✓';
    card.append(visual, copy, check);
    if (selectedPlan === index) card.classList.add('selected');
    card.addEventListener('click', () => {
      selectedPlan = index; renderPlans(); $('#toDateButton').disabled = false; $('#planHint').textContent = 'Excelente elección, mi amorcito 💜'; playEffect('pop');
    });
    grid.appendChild(card);
  });
}
$('#toDateButton').addEventListener('click', () => {
  if (selectedPlan === null) return;
  playEffect('click'); currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1); renderCalendar(); renderTimes(); showScreen('dateScreen');
});

// Calendario propio: lunes como primer día y ninguna fecha pasada seleccionable.
const monthFormatter = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' });
const dateFormatter = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const dateKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
function isAllowed(date) {
  const today = new Date(); today.setHours(0,0,0,0);
  if (date < today) return false;
  return !Array.isArray(CONFIG.fechasDisponibles) || CONFIG.fechasDisponibles.includes(dateKey(date));
}
function renderCalendar() {
  $('#calendarMonth').textContent = monthFormatter.format(currentMonth);
  const days = $('#calendarDays'); days.replaceChildren();
  const year = currentMonth.getFullYear(), month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1); const offset = (firstDay.getDay() + 6) % 7;
  const total = new Date(year, month + 1, 0).getDate();
  const todayKey = dateKey(new Date());
  for (let i = 0; i < offset; i++) { const blank = document.createElement('span'); days.appendChild(blank); }
  for (let day = 1; day <= total; day++) {
    const date = new Date(year, month, day); const key = dateKey(date);
    const button = document.createElement('button'); button.type = 'button'; button.className = 'day'; button.textContent = day;
    button.disabled = !isAllowed(date);
    if (key === todayKey) button.classList.add('today');
    if (selectedDate && key === dateKey(selectedDate)) button.classList.add('selected');
    button.setAttribute('aria-label', dateFormatter.format(date));
    button.addEventListener('click', () => {
      selectedDate = date; $('#selectedDateLabel').textContent = dateFormatter.format(date);
      renderCalendar(); updateDateContinue(); playEffect('pop');
    });
    days.appendChild(button);
  }
  const now = new Date();
  $('#prevMonth').disabled = year < now.getFullYear() || (year === now.getFullYear() && month <= now.getMonth());
  $('#nextMonth').disabled = false;
}
$('#prevMonth').addEventListener('click', () => { currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth()-1, 1); renderCalendar(); });
$('#nextMonth').addEventListener('click', () => { currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth()+1, 1); renderCalendar(); });
function renderTimes() {
  const wrap = $('#timeOptions'); wrap.replaceChildren();
  CONFIG.horarios.forEach(time => {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'time-option'; button.textContent = `${time} hs`;
    if (selectedTime === time) button.classList.add('selected');
    button.addEventListener('click', () => {
      selectedTime = time; renderTimes(); updateDateContinue(); playEffect('pop');
    });
    wrap.appendChild(button);
  });
}
function updateDateContinue() {
  $('#toSummaryButton').disabled = !(selectedDate && selectedTime);
  $('#dateHint').textContent = selectedDate && selectedTime ? '¡Perfecto! Esa fecha ya empieza a gustarme. 💜' : 'Elegí una fecha y un horario para continuar.';
}
$('#toSummaryButton').addEventListener('click', () => {
  if (!selectedDate || !selectedTime) return;
  const plan = CONFIG.planes[selectedPlan];
  $('#summaryPlan').textContent = `${plan.emoji || '💜'} ${plan.nombre}`;
  $('#summaryDate').textContent = dateFormatter.format(selectedDate);
  $('#summaryTime').textContent = `${selectedTime} hs`;
  playEffect('sorpresa'); showScreen('summaryScreen');
});

$('#confirmButton').addEventListener('click', () => {
  const number = String(CONFIG.numeroWhatsApp).replace(/\D/g, '');
  if (!number || number.includes('XXXXXXXXXX') || number.length < 10) {
    alert('Antes de compartir la invitación, configurá CONFIG.numeroWhatsApp en js/script.js con tu número completo.'); return;
  }
  const plan = CONFIG.planes[selectedPlan];
  const dateText = dateFormatter.format(selectedDate);
  const message = `¡Hola, amor! \n\nAcepto oficialmente nuestra cita.\n\nNuestro plan: ${plan.nombre} \n\nFecha: ${dateText}\n\nHorario: ${selectedTime} hs.\n\n¡Ya quiero que llegue ese día! `;
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});

// Estado inicial: mostrar calendario y opciones solo cuando corresponde.
renderPlans();

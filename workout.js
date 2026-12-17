// ==================== ENTRENO: catálogo, rutina semanal y registro ====================
// Formato: categoría | músculo | dibujo | ejercicios separados por ;
const CATALOG = `
Empuje|Pecho|pressH|e1:Press de banca con barra;Press de banca con mancuernas;e2:Press inclinado con mancuernas;Press inclinado con barra;Press declinado;Press de pecho en máquina;Press en máquina Smith;Flexiones de pecho;Flexiones inclinadas
Empuje|Pecho|apertura|e4:Aperturas en polea;Aperturas con mancuernas;Peck deck;Cruce de poleas alto;Cruce de poleas bajo;Pullover con mancuerna
Empuje|Hombros|pressV|e15:Press militar con barra;Press de hombro con mancuernas;Press Arnold;Press de hombro en máquina;Push press
Empuje|Hombros|lateral|e16:Elevaciones laterales;Elevaciones laterales en polea;Elevaciones laterales en máquina;Elevaciones frontales;Remo al mentón
Empuje|Tríceps|triceps|e19:Extensión de tríceps en polea;Extensión de tríceps con cuerda;Extensión sobre la cabeza;Press francés;Press de banca agarre cerrado;e3:Fondos en paralelas;Fondos en banco;Patada de tríceps
Jalón|Espalda|jalon|e5:Dominadas pronas;Dominadas supinas;Dominadas asistidas;e6:Jalón al pecho;Jalón agarre cerrado;Jalón agarre neutro;Pullover en polea alta
Jalón|Espalda|remo|e7:Remo con barra;e8:Remo en polea baja;Remo con mancuerna a una mano;Remo en máquina;Remo en barra T;Remo con pecho apoyado;Remo invertido
Jalón|Hombro posterior y trapecio|apertura|e17:Face pull;Pájaros con mancuernas;Peck deck invertido;Encogimientos con barra;Encogimientos con mancuernas
Jalón|Bíceps y antebrazo|curl|e18:Curl de bíceps con barra;Curl con mancuernas alterno;Curl martillo;Curl inclinado;Curl predicador;Curl en polea;Curl concentrado;Curl araña;Curl de muñeca;Curl inverso
Piernas|Cuádriceps|sentadilla|e9:Sentadilla libre con barra;Sentadilla frontal;Sentadilla goblet;Sentadilla en máquina Smith;Sentadilla hack;e10:Prensa de piernas
Piernas|Cuádriceps|zancada|Zancadas con mancuernas;Zancadas caminando;Sentadilla búlgara;Subida al cajón
Piernas|Cuádriceps|maquina|e13:Extensiones de cuádriceps
Piernas|Femoral y glúteo|bisagra|e11:Peso muerto rumano;Peso muerto convencional;Peso muerto sumo;Buenos días;Hip thrust con barra;Puente de glúteo;Patada de glúteo en polea;Swing con pesa rusa;Hiperextensiones
Piernas|Femoral y glúteo|maquina|e12:Curl femoral tumbado;Curl femoral sentado;Abductores en máquina;Aductores en máquina
Piernas|Pantorrillas|talones|e14:Elevación de talones;Talones sentado;Talones en prensa
Core|Abdomen|plancha|e20:Plancha abdominal;Plancha lateral;Rueda abdominal;Dead bug
Core|Abdomen|crunch|Crunch;Crunch en polea;Elevación de piernas colgado;Elevación de rodillas;Giro ruso;Bicicleta abdominal
Cardio|Cardio|cardio|Caminata en cinta;Trote;Bicicleta estática;Elíptica;Remo ergómetro;Saltar lazo;Escaladora;Burpees`;

const DEFAULT_EXERCISES = (() => {
  const out = [];
  CATALOG.trim().split('\n').forEach(line => {
    const [cat, group, icon, names] = line.split('|');
    names.split(';').forEach(item => {
      const [a, b] = item.split(':');
      const name = b || a;
      const id = b ? a : 'x-' + name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
      out.push({ id, name, cat, group, icon });
    });
  });
  return out;
})();

// Dibujos sencillos, uno por tipo de movimiento. [círculo de la cabeza, cuerpo, peso o aparato]
const DRAWINGS = {
  pressH: ['10,27', 'M13 30h16l6 8v6M15 30V18M23 30V18', 'M8 18h22M6 36h28'],
  apertura: ['24,9', 'M24 13v17l-6 14M24 30l6 14M24 17L9 14M24 17l15-3', 'M7 10v8M41 10v8'],
  pressV: ['24,14', 'M24 18v14l-6 12M24 32l6 12M24 21l-8-4V7M24 21l8-4V7', 'M9 7h30'],
  lateral: ['24,9', 'M24 13v17l-6 14M24 30l6 14M24 17H9M24 17h15', 'M7 13v8M41 13v8'],
  triceps: ['20,9', 'M20 13v17l-4 14M20 30l6 14M20 17l5 8 9 5', 'M38 4v12l-4 14M30 30h8'],
  jalon: ['24,19', 'M24 23v12h9v9M24 26L13 8M24 26L35 8', 'M8 8h32M18 37h12'],
  remo: ['34,13', 'M31 17L18 27l2 17M18 27l-7 9v8M28 20v9l-6 3', 'M16 32h12'],
  curl: ['22,9', 'M22 13v17l-4 14M22 30l5 14M22 17l1 11 10-7', 'M33 17v9'],
  sentadilla: ['28,11', 'M26 15l-9 13h13v16M17 28l-3 0M26 18l6 8h6', 'M17 13h20'],
  zancada: ['24,9', 'M24 13v16l11 3v12M24 29l-8 9-10 3M24 18l-3 12', 'M18 30h7'],
  bisagra: ['37,19', 'M34 21L18 23l3 10-3 11M30 22v13', 'M24 37h13'],
  maquina: ['16,10', 'M16 14v18h12l12 6M16 20l8 8', 'M12 12v26h16M20 38v6M40 33v10'],
  talones: ['24,9', 'M24 13v17l-2 12M24 30l2 12M24 18l-8 8M24 18l8 8', 'M14 44h20M38 40V28m-3 3 3-3 3 3'],
  plancha: ['38,24', 'M34 27L8 37M32 28v11h8', 'M4 42h40'],
  crunch: ['14,24', 'M17 28l9 10 9-10 7 10M19 30l10-2', 'M4 42h40'],
  cardio: ['29,9', 'M26 13l-4 16 9 6-3 10M22 29l-6 8-8 1M25 17l-9 4v6M25 17l8 6 6-2', 'M4 45h40']
};

function exerciseIcon(ex, size = 'w-11 h-11') {
  const d = DRAWINGS[ex?.icon];
  if (!d) return `<span class="${size} shrink-0 rounded-xl bg-surface border border-dashed border-zinc-700 flex items-center justify-center text-[8px] text-zinc-500 text-center">sin dibujo</span>`;
  const [cx, cy] = d[0].split(',');
  return `<svg class="${size} shrink-0 rounded-xl bg-surface border border-zinc-800" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="${d[2]}" stroke="#3b82f6" stroke-width="2.5"/><path d="${d[1]}" stroke="#e4e4e7" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="3.6" fill="#10b981"/></svg>`;
}

const WEEK = [[1, 'L', 'Lunes'], [2, 'M', 'Martes'], [3, 'X', 'Miércoles'], [4, 'J', 'Jueves'], [5, 'V', 'Viernes'], [6, 'S', 'Sábado'], [0, 'D', 'Domingo']];
const dayName = n => WEEK.find(w => w[0] === n)[2];
const plain = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const findEx = id => state.exercises.find(e => e.id === id) || { id, name: 'Ejercicio', group: '', cat: '' };
const planOf = d => state.plan.exercises[d] || [];

let wk = { view: 'week', day: 1, exId: null, chosen: [], queue: [], cat: 'Empuje', query: '' };

function openWorkout(view, extra = {}) {
  Object.assign(wk, extra, { view });
  renderWorkout();
  window.scrollTo(0, 0);
}

const card = (html, extra = '') => `<div class="bg-slatecard border border-zinc-800/90 rounded-2xl p-4 shadow-xl space-y-3 ${extra}">${html}</div>`;
const mainBtn = (label, action) => `<button type="button" onclick="${action}" class="w-full py-3 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-extrabold active:scale-95">${label}</button>`;
const softBtn = (label, action) => `<button type="button" onclick="${action}" class="w-full py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-bold active:scale-95">${label}</button>`;
const backBtn = (label, action) => `<button type="button" onclick="${action}" class="text-xs font-bold text-emerald-400">‹ ${label}</button>`;

function logOf(exId) {
  return (state.days[currentDate]?.workout || []).find(w => w.exId === exId);
}
const validSets = entry => (entry?.sets || []).filter(s => parseFloat(s.w) >= 0 && s.w !== '' && parseInt(s.r) > 0);

function summaryText(exId) {
  const sets = validSets(logOf(exId));
  if (sets.length) return `<span class="text-emerald-400">Hoy: ${sets.map(s => `${esc(s.w)} kg × ${esc(s.r)}`).join(' · ')}</span>`;
  const last = getLastSessionStats(exId);
  return last ? `Última vez: ${esc(last.text)}` : 'Sin registros todavía';
}

function renderWorkout() {
  const box = document.getElementById('wkBody');
  const views = { week: weekView, setup: setupView, edit: editView, day: dayView, exercise: exerciseView };
  box.innerHTML = views[wk.view]();
  document.getElementById('floatingTimer').classList.toggle('hidden', wk.view !== 'exercise');
  document.getElementById('strengthCard').classList.toggle('hidden', wk.view !== 'week');
  if (wk.view === 'edit') renderPicker();
  if (wk.view === 'week') fillStrengthSelect();
  if (wk.view === 'exercise') updateTimerUI();
  lucide.createIcons();
}

function weekView() {
  if (!state.plan.days.length) {
    return card(`<div class="text-center space-y-1"><h2 class="text-sm font-bold text-white">Aún no tienes rutina</h2>
      <p class="text-xs text-zinc-400">Elige qué días vas a entrenar y arma cada uno.</p></div>${mainBtn('Crear rutina', 'startSetup()')}`);
  }
  const today = new Date(currentDate + 'T12:00:00').getDay();
  return card(`<div class="flex items-center justify-between"><h2 class="text-sm font-bold text-white">Mi semana</h2>
      <button type="button" onclick="startSetup()" class="text-[11px] font-bold text-emerald-400">Cambiar días o rutina</button></div>
    ${WEEK.filter(w => state.plan.days.includes(w[0])).map(([n, , name]) => `
      <button type="button" onclick="openWorkout('day', { day: ${n} })" class="w-full text-left rounded-xl p-3 bg-surface border ${n === today ? 'border-emerald-500' : 'border-zinc-800'}">
        <span class="text-sm font-bold text-white">${name}</span>${n === today ? '<span class="ml-2 text-[10px] font-bold text-emerald-400">Hoy</span>' : ''}
        <span class="block text-[11px] text-zinc-400 truncate">${planOf(n).length ? planOf(n).map(id => esc(findEx(id).name)).join(', ') : 'Sin ejercicios'}</span>
      </button>`).join('')}`);
}

function startSetup() {
  openWorkout('setup', { chosen: [...state.plan.days] });
}

function toggleTrainDay(n) {
  wk.chosen = wk.chosen.includes(n) ? wk.chosen.filter(d => d !== n) : [...wk.chosen, n];
  renderWorkout();
}

function setupView() {
  return card(`${backBtn('Volver', "openWorkout('week')")}
    <h2 class="text-sm font-bold text-white">¿Qué días vas a entrenar?</h2>
    <div class="grid grid-cols-7 gap-1.5">${WEEK.map(([n, letter, name]) => `
      <button type="button" onclick="toggleTrainDay(${n})" aria-label="${name}" aria-pressed="${wk.chosen.includes(n)}" class="h-11 rounded-xl text-sm font-extrabold border ${wk.chosen.includes(n) ? 'bg-emerald-500 border-emerald-500 text-zinc-950' : 'bg-surface border-zinc-800 text-zinc-400'}">${letter}</button>`).join('')}
    </div>
    ${mainBtn('Armar yo cada día', 'saveTrainDays(false)')}
    ${softBtn('Que el asistente me la proponga', 'saveTrainDays(true)')}
    <p id="proposeStatus" class="text-[11px] text-zinc-400"></p>`);
}

async function saveTrainDays(withAssistant) {
  if (!wk.chosen.length) return showToast('Marca al menos un día');
  const order = WEEK.map(w => w[0]).filter(d => wk.chosen.includes(d));
  if (withAssistant && !await proposeRoutine(order)) return;
  state.plan.days = order;
  state.profile.trainDays = order.length;
  saveState();
  if (withAssistant) { openWorkout('week'); return showToast('Rutina creada. Entra a un día para revisarla.'); }
  openWorkout('edit', { day: order[0], queue: order.slice(1), query: '' });
}

async function proposeRoutine(days) {
  const status = document.getElementById('proposeStatus');
  if (!localStorage.getItem(GEMINI_KEY)) { status.textContent = 'Para esto pega tu clave de Gemini en Perfil.'; return false; }
  status.textContent = 'Armando tu rutina...';
  try {
    const list = state.exercises.map(e => `${e.id}=${e.name} (${e.group})`).join('; ');
    const { name, ...profile } = state.profile;
    const raw = await askGemini(`Arma una rutina de gimnasio para estos días (0=domingo, 1=lunes): ${days.join(', ')}. Persona: ${JSON.stringify(profile)}. Respeta lesiones o limitaciones de las notas. Usa solo estos ids: ${list}. Entre 4 y 7 ejercicios por día. Responde solo JSON: {"1":["id","id"],...}`, true, { models: SMART_MODELS });
    const data = parseJson(raw);
    const plan = {};
    days.forEach(d => plan[d] = (Array.isArray(data[d]) ? data[d] : []).filter(id => state.exercises.some(e => e.id === id)));
    if (days.some(d => !plan[d].length)) throw new Error('la respuesta llegó incompleta');
    Object.assign(state.plan.exercises, plan);
    return true;
  } catch (e) {
    status.textContent = `No se pudo: ${e.message}.`;
    return false;
  }
}

function editView() {
  const next = wk.queue[0];
  const cats = ['Empuje', 'Jalón', 'Piernas', 'Core', 'Cardio'];
  return card(`${backBtn('Semana', "openWorkout('week')")}
      <h2 class="text-sm font-bold text-white">Rutina del ${dayName(wk.day).toLowerCase()}</h2>
      <div id="chosenList" class="space-y-1.5"></div>
      ${mainBtn(next === undefined ? 'Guardar rutina' : `Seguir con el ${dayName(next).toLowerCase()}`, 'finishDay()')}`)
    + card(`<h3 class="text-xs font-bold text-white">Añadir ejercicios</h3>
      <input type="text" id="exSearch" value="${esc(wk.query)}" oninput="wk.query = this.value; renderPicker()" placeholder="Buscar ejercicio" class="w-full bg-surface border border-zinc-800 text-xs text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500">
      <div class="flex gap-1.5 overflow-x-auto">${cats.map(c => `<button type="button" data-cat="${c}" onclick="wk.cat = '${c}'; wk.query = ''; renderWorkout()" class="shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold border ${wk.cat === c ? 'bg-blue-600 border-blue-600 text-white' : 'bg-surface border-zinc-800 text-zinc-400'}">${c}</button>`).join('')}</div>
      <div id="picker" class="space-y-1.5"></div>`);
}

function renderPicker() {
  const chosen = planOf(wk.day);
  document.getElementById('chosenList').innerHTML = chosen.length ? chosen.map(id => `
    <div class="flex items-center gap-2 bg-surface rounded-xl p-1.5">${exerciseIcon(findEx(id), 'w-9 h-9')}
      <span class="flex-1 text-xs font-semibold text-white">${esc(findEx(id).name)}</span>
      <button type="button" onclick="togglePlanExercise('${id}')" class="px-2 py-1 text-[11px] font-bold text-red-400">Quitar</button></div>`).join('')
    : '<p class="text-[11px] text-zinc-500">Todavía no has añadido ejercicios.</p>';

  const q = plain(wk.query.trim());
  const list = state.exercises.filter(e => q ? plain(`${e.name} ${e.group}`).includes(q) : e.cat === wk.cat);
  let group = '';
  let html = list.sort((a, b) => a.group.localeCompare(b.group)).map(e => {
    const title = e.group !== group ? `<p class="text-[11px] font-bold text-zinc-400 pt-1">${esc(group = e.group)}</p>` : '';
    const on = chosen.includes(e.id);
    return `${title}<div class="flex items-center gap-2">
      <button type="button" data-ex="${e.id}" onclick="togglePlanExercise('${e.id}')" class="flex-1 flex items-center gap-2 text-left rounded-xl p-1.5 border ${on ? 'border-emerald-500 bg-emerald-500/10' : 'border-zinc-800'}">
        ${exerciseIcon(e)}<span class="flex-1 text-xs font-semibold text-white">${esc(e.name)}</span><span class="text-sm font-bold text-emerald-400 pr-1">${on ? '✓' : '+'}</span></button>
      ${e.custom ? `<button type="button" onclick="deleteExercise('${e.id}')" class="text-[10px] text-red-400">Borrar</button>` : ''}</div>`;
  }).join('');
  if (q && !list.some(e => plain(e.name) === q)) {
    html += `<div class="pt-2 space-y-2"><p class="text-[11px] text-zinc-400">¿No está el que buscas?</p>${softBtn(`Buscar «${esc(wk.query.trim())}» y añadirlo`, 'findWithAssistant()')}<p id="findStatus" class="text-[11px] text-zinc-400"></p></div>`;
  }
  document.getElementById('picker').innerHTML = html;
}

function togglePlanExercise(id) {
  const list = planOf(wk.day);
  state.plan.exercises[wk.day] = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
  saveState();
  renderPicker();
}

async function findWithAssistant() {
  const text = wk.query.trim();
  const status = document.getElementById('findStatus');
  let found = { name: text.charAt(0).toUpperCase() + text.slice(1), cat: wk.cat, group: 'Otros' };
  if (localStorage.getItem(GEMINI_KEY)) {
    status.textContent = 'Buscando...';
    try {
      const data = parseJson(await askGemini(`¿Qué ejercicio de gimnasio es ${JSON.stringify(text)}? Responde solo JSON: {"existe":true o false,"name":"nombre común en español","cat":"Empuje|Jalón|Piernas|Core|Cardio","group":"músculo principal"}`, true));
      if (data.existe === false) { status.textContent = 'No parece un ejercicio. Revisa cómo está escrito.'; return; }
      found = { name: String(data.name || text).slice(0, 60), cat: ['Empuje', 'Jalón', 'Piernas', 'Core', 'Cardio'].includes(data.cat) ? data.cat : wk.cat, group: String(data.group || 'Otros').slice(0, 30) };
    } catch (e) { showToast(`No pude consultar: ${e.message}. Lo añado como lo escribiste.`); }
  }
  let ex = state.exercises.find(e => plain(e.name) === plain(found.name));
  if (!ex) {
    ex = { id: 'c' + Date.now(), ...found, custom: true };
    state.exercises.push(ex);
  }
  if (!planOf(wk.day).includes(ex.id)) state.plan.exercises[wk.day] = [...planOf(wk.day), ex.id];
  saveState();
  wk.query = '';
  wk.cat = ex.cat || wk.cat;
  renderWorkout();
  showToast(`Añadido: ${ex.name}`);
}

function deleteExercise(id) {
  if (!confirm('¿Borrar este ejercicio de tu lista?')) return;
  state.exercises = state.exercises.filter(e => e.id !== id);
  Object.keys(state.plan.exercises).forEach(d => state.plan.exercises[d] = planOf(d).filter(x => x !== id));
  saveState();
  renderPicker();
}

function finishDay() {
  if (wk.queue.length) return openWorkout('edit', { day: wk.queue[0], queue: wk.queue.slice(1), query: '' });
  openWorkout('week');
  showToast('Rutina guardada');
}

function dayView() {
  const ids = planOf(wk.day);
  const logs = ids.map(logOf).filter(Boolean);
  const sets = logs.flatMap(validSets);
  const volume = sets.reduce((a, s) => a + (parseFloat(s.w) || 0) * parseInt(s.r), 0);
  return card(`${backBtn('Semana', "openWorkout('week')")}
    <div class="flex items-center justify-between"><h2 class="text-base font-extrabold text-white">${dayName(wk.day)}</h2>
      <button type="button" onclick="openWorkout('edit', { queue: [], query: '' })" class="text-[11px] font-bold text-emerald-400">Editar</button></div>
    <p class="text-[11px] text-zinc-400">${sets.length} series · ${Math.round(volume)} kg de volumen · se guarda con la fecha ${formatDay(currentDate)}</p>`)
    + (ids.length ? ids.map(id => `
      <button type="button" data-open="${id}" onclick="openWorkout('exercise', { exId: '${id}' })" class="w-full flex items-center gap-3 text-left bg-slatecard border border-zinc-800/90 rounded-2xl p-3">
        ${exerciseIcon(findEx(id), 'w-12 h-12')}<span class="flex-1"><span class="block text-sm font-bold text-white">${esc(findEx(id).name)}</span><span class="block text-[11px] text-zinc-400">${summaryText(id)}</span></span><span class="text-zinc-500">›</span></button>`).join('')
      : card(`<p class="text-xs text-zinc-400 text-center">Este día no tiene ejercicios.</p>${mainBtn('Añadir ejercicios', "openWorkout('edit', { queue: [], query: '' })")}`));
}

function exerciseView() {
  const ex = findEx(wk.exId);
  const sets = logOf(wk.exId)?.sets || [{ w: '', r: '', rir: '2' }];
  const field = 'w-full bg-surface border border-zinc-800 rounded-lg py-2 text-center text-xs font-bold text-white focus:outline-none focus:border-emerald-500';
  return card(`${backBtn(dayName(wk.day), "openWorkout('day')")}
      <div class="flex items-center gap-3">${exerciseIcon(ex, 'w-12 h-12')}<div><h2 class="text-base font-extrabold text-white">${esc(ex.name)}</h2><p class="text-[11px] text-zinc-400">${esc(ex.group)}</p></div></div>
      <div id="animationSlot" data-exercise="${ex.id}" class="h-40 rounded-xl border border-dashed border-zinc-700 bg-zinc-950 flex items-center justify-center text-xs text-zinc-500">Animación 3D próximamente</div>`)
    + card(`<p class="text-[11px] text-zinc-400">${getLastSessionStats(wk.exId) ? 'Última vez: ' + esc(getLastSessionStats(wk.exId).text) : 'Primera vez con este ejercicio'}</p>
      <p id="setTip" class="text-[11px] text-blue-300">${esc(ApexAIEngine.suggestNextSet(wk.exId, sets))}</p>
      <div class="grid grid-cols-12 gap-1.5 text-[10px] text-zinc-500 font-bold text-center"><div class="col-span-1">#</div><div class="col-span-4">Peso kg</div><div class="col-span-3">Reps</div><div class="col-span-3">RIR</div></div>
      ${sets.map((s, i) => `<div class="grid grid-cols-12 gap-1.5 items-center">
        <div class="col-span-1 text-center text-xs font-bold text-zinc-400">${i + 1}</div>
        <div class="col-span-4"><input type="number" inputmode="decimal" step="0.5" data-set="${i}-w" value="${esc(s.w)}" oninput="updateSet(${i}, 'w', this.value)" class="${field}"></div>
        <div class="col-span-3"><input type="number" inputmode="numeric" data-set="${i}-r" value="${esc(s.r)}" oninput="updateSet(${i}, 'r', this.value)" class="${field}"></div>
        <div class="col-span-3"><select onchange="updateSet(${i}, 'rir', this.value)" class="${field}">${['0', '1', '2', '3', '4+'].map(o => `<option ${String(s.rir) === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div>
        <button type="button" onclick="removeSet(${i})" class="col-span-1 text-zinc-600" aria-label="Quitar serie">✕</button></div>`).join('')}
      <div class="flex items-center justify-between pt-2 border-t border-zinc-800"><button type="button" onclick="addSet()" class="text-xs font-bold text-emerald-400">+ Añadir serie</button><span id="setStats" class="text-[10px] text-zinc-400">${setStats(sets)}</span></div>`);
}

function setStats(sets) {
  let volume = 0, best = 0;
  sets.forEach(s => {
    const w = parseFloat(s.w) || 0, r = parseInt(s.r) || 0;
    volume += w * r;
    best = Math.max(best, calcEpley1RM(w, r));
  });
  return `1RM est: ${best.toFixed(1)} kg · Volumen: ${volume.toFixed(0)} kg`;
}

// El registro solo se crea cuando se escribe algo, para no guardar ejercicios vacíos
function ensureLog() {
  const day = ensureDay(currentDate);
  let entry = day.workout.find(w => w.exId === wk.exId);
  if (!entry) day.workout.push(entry = { exId: wk.exId, sets: [{ w: '', r: '', rir: '2' }] });
  return entry;
}

function updateSet(i, field, value) {
  const entry = ensureLog();
  entry.sets[i][field] = value;
  saveState();
  document.getElementById('setStats').textContent = setStats(entry.sets);
  document.getElementById('setTip').textContent = ApexAIEngine.suggestNextSet(wk.exId, entry.sets);
}

function addSet() {
  const sets = ensureLog().sets;
  sets.push({ ...(sets[sets.length - 1] || { w: '', r: '', rir: '2' }) });
  saveState();
  renderWorkout();
}

function removeSet(i) {
  const entry = ensureLog();
  entry.sets.splice(i, 1);
  if (!entry.sets.length) {
    const day = ensureDay(currentDate);
    day.workout = day.workout.filter(w => w !== entry);
  }
  saveState();
  renderWorkout();
}

// ---------- Evolución de fuerza ----------
function strengthSeries(exId) {
  return Object.keys(state.days).sort().map(date => {
    const entry = (state.days[date].workout || []).find(w => w.exId === exId);
    const best = Math.max(0, ...(entry?.sets || []).map(s => calcEpley1RM(parseFloat(s.w) || 0, parseInt(s.r) || 0)));
    return { date, value: +best.toFixed(1) };
  }).filter(p => p.value > 0);
}

function fillStrengthSelect() {
  const select = document.getElementById('strengthChartExSelect');
  const previous = select.value;
  const withData = state.exercises.filter(e => strengthSeries(e.id).length);
  select.innerHTML = withData.length ? withData.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('') : '<option value="">Sin datos</option>';
  if (withData.some(e => e.id === previous)) select.value = previous;
  renderStrengthChart();
}

function renderStrengthChart() {
  const points = strengthSeries(document.getElementById('strengthChartExSelect').value);
  document.getElementById('strengthAnalysis').textContent = describeTrend(points, 'Tu fuerza estimada', 'Registra series en tus ejercicios para ver aquí cómo va tu fuerza.');
  if (strengthChartInst) strengthChartInst.destroy();
  strengthChartInst = new Chart(document.getElementById('strengthChart').getContext('2d'), {
    type: 'line',
    data: { labels: points.map(p => p.date.slice(5)), datasets: [{ label: '1RM estimado (kg)', data: points.map(p => p.value), borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.15)', fill: true, tension: 0.3 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#a1a1aa', font: { size: 10 } } } },
      scales: { x: { ticks: { color: '#71717a', font: { size: 9 } }, grid: { color: '#1f1f23' } }, y: { ticks: { color: '#71717a', font: { size: 9 } }, grid: { color: '#1f1f23' } } } }
  });
}

// Describe en palabras cómo cambia un dato a lo largo de los días registrados
function describeTrend(points, subject, emptyText) {
  if (!points.length) return emptyText;
  const first = points[0], last = points[points.length - 1];
  if (points.length === 1) return `${subject}: ${last.value} kg. Con otro registro en un día distinto verás la tendencia.`;
  const days = p => (new Date(p.date + 'T12:00:00') - new Date(first.date + 'T12:00:00')) / 86400000;
  const n = points.length;
  const mx = points.reduce((a, p) => a + days(p), 0) / n, my = points.reduce((a, p) => a + p.value, 0) / n;
  const weekly = 7 * points.reduce((a, p) => a + (days(p) - mx) * (p.value - my), 0) / points.reduce((a, p) => a + (days(p) - mx) ** 2, 0);
  const change = last.value - first.value;
  const span = Math.round(days(last));
  const head = `${subject} pasó de ${first.value} a ${last.value} kg en ${span} ${span === 1 ? 'día' : 'días'} (${change >= 0 ? '+' : ''}${change.toFixed(1)} kg).`;
  if (span < 7) return `${head} Aún es poco tiempo para hablar de una tendencia.`;
  if (Math.abs(weekly) < 0.15) return `${head} Se mantiene estable.`;
  return `${head} Va ${weekly > 0 ? 'subiendo' : 'bajando'} cerca de ${Math.abs(weekly).toFixed(2)} kg por semana.`;
}

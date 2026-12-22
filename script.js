
(() => {
"use strict";

/* =========================================
   НОВОГОДНИЙ БЕСПРЕДЕЛ 2027
   ОСНОВНОЙ ИГРОВОЙ ДВИЖОК
========================================= */

const QUESTIONS = [

 {
  category:"НОВОГОДНЯЯ ПСИХОЛОГИЯ",
  q:"Что первым делом делает человек 1 января?",
  a:[
   "Начинает новую жизнь.",
   "Проверяет, осталась ли еда.",
   "Обещает больше никогда не пить.",
   "Пытается вспомнить, какой сегодня день."
  ],
  correct:3,
  comment:"Поздравляем! Ваш мозг успешно загрузился. Обновление системы завершено на 3%."
 },

 {
  category:"ОФИСНЫЙ НОВЫЙ ГОД",
  q:"Если коллега говорит «Я буквально на пять минут», сколько это?",
  a:[
   "Пять минут.",
   "Пятнадцать минут.",
   "До следующего Нового года.",
   "Пока не закончится кофе."
  ],
  correct:2,
  comment:"Пять минут в офисе — это отдельная единица измерения времени."
 },

 {
  category:"ДЕД МОРОЗ",
  q:"Почему Дед Мороз не работает в офисе?",
  a:[
   "Не любит дедлайны.",
   "Не хочет заполнять отчёты.",
   "У него слишком много красных флагов.",
   "Все варианты правильные."
  ],
  correct:3,
  comment:"Отдел кадров уже пытается его найти. Но он опять ушёл в отпуск."
 },

 {
  category:"НОВОГОДНЕЕ ЧУДО",
  q:"Что самое невероятное может произойти 31 декабря?",
  a:[
   "Все задачи выполнены.",
   "Никто не опоздал.",
   "Принтер работает.",
   "Все варианты одновременно."
  ],
  correct:3,
  comment:"Это не чудо. Это сбой в матрице."
 },

 {
  category:"ПРАЗДНИЧНЫЙ ИНТЕЛЛЕКТ",
  q:"Как понять, что праздник удался?",
  a:[
   "Все танцуют.",
   "Все смеются.",
   "Кто-то уже фотографируется с ёлкой.",
   "Никто не помнит, кто включил музыку."
  ],
  correct:3,
  comment:"Следствие ведут корпоративные детективы."
 },

 {
  category:"ОЛИВЬЕ",
  q:"Что произойдёт, если оставить тазик оливье без присмотра?",
  a:[
   "Он исчезнет.",
   "Появится второй тазик.",
   "Кто-то скажет: «Я только попробовать».",
   "Всё перечисленное."
  ],
  correct:3,
  comment:"Оливье — это не салат. Это образ жизни."
 },

 {
  category:"НОВОГОДНЯЯ МАГИЯ",
  q:"Что нельзя говорить человеку 31 декабря?",
  a:[
   "С Новым годом!",
   "Где салаты?",
   "Давай обсудим рабочие задачи.",
   "Передай мандарины."
  ],
  correct:2,
  comment:"За такое можно лишиться мандарина и уважения коллектива."
 },

 {
  category:"СНЕГОВИК",
  q:"Почему снеговик не ходит в спортзал?",
  a:[
   "Боится растаять.",
   "У него нет абонемента.",
   "Он и так в отличной форме.",
   "Не хочет худеть к лету."
  ],
  correct:0,
  comment:"Главное — не перегреваться. Особенно на корпоративе."
 },

 {
  category:"НОВОГОДНИЙ БЮДЖЕТ",
  q:"Куда исчезают деньги перед Новым годом?",
  a:[
   "Подарки.",
   "Продукты.",
   "Украшения.",
   "В другое измерение."
  ],
  correct:3,
  comment:"Финансовая аналитика подтверждает: деньги ушли за мандаринами и не вернулись."
 },

 {
  category:"УТРО ПОСЛЕ КОРПОРАТИВА",
  q:"Что является самым важным навыком 1 января?",
  a:[
   "Быстро находить воду.",
   "Узнавать людей по голосу.",
   "Проверять фотографии.",
   "Делать вид, что всё было под контролем."
  ],
  correct:3,
  comment:"Профессиональный уровень: корпоративный ниндзя."
 },

 {
  category:"НОВОГОДНИЕ ОБЕЩАНИЯ",
  q:"Какое обещание чаще всего даётся в новогоднюю ночь?",
  a:[
   "Начну заниматься спортом.",
   "Буду правильно питаться.",
   "Буду меньше сидеть в телефоне.",
   "Всё сразу, начиная с понедельника."
  ],
  correct:3,
  comment:"Понедельник уже направил официальный отказ."
 },

 {
  category:"ПОДАРКИ",
  q:"Что самое страшное получить на корпоративе?",
  a:[
   "Носки.",
   "Ежедневник.",
   "Кружку с надписью «Лучший сотрудник».",
   "Подарок, который ты сам подарил год назад."
  ],
  correct:3,
  comment:"Экономика замкнутого подарочного цикла."
 },

 {
  category:"ЁЛКА",
  q:"Почему ёлка лучше некоторых людей?",
  a:[
   "Всегда нарядная.",
   "Не спорит.",
   "Не задаёт вопросов.",
   "Не просит срочно созвониться."
  ],
  correct:3,
  comment:"Ёлка — идеальный коллега. Особенно в декабре."
 },

 {
  category:"ТАЙНА МАНДАРИНОВ",
  q:"Сколько мандаринов можно съесть за один вечер?",
  a:[
   "Один.",
   "Три.",
   "Пять.",
   "Пока не начнёшь пахнуть Новым годом."
  ],
  correct:3,
  comment:"Вы официально стали главным источником витамина С."
 },

 {
  category:"КОРПОРАТИВНЫЙ ТАНЦПОЛ",
  q:"Кто обычно первым выходит танцевать?",
  a:[
   "Самый смелый.",
   "Самый весёлый.",
   "Тот, кто сказал, что не будет танцевать.",
   "Директор танцевального движения."
  ],
  correct:2,
  comment:"Классический сюжет: обещал сидеть, теперь танцует с салфеткой."
 },

 {
  category:"НОВОГОДНИЙ ДЕДЛАЙН",
  q:"Когда лучше всего выполнять рабочие задачи перед праздниками?",
  a:[
   "За месяц.",
   "За неделю.",
   "За день.",
   "Когда уже выключили свет."
  ],
  correct:3,
  comment:"Это называется управление временем по новогодней системе."
 },

 {
  category:"ОФИСНЫЙ ГОРОСКОП",
  q:"Что ждёт человека, который в январе сказал «В этом году точно без стресса»?",
  a:[
   "Спокойствие.",
   "Гармония.",
   "Дзен.",
   "Первое срочное совещание 3 января."
  ],
  correct:3,
  comment:"Звёзды предупреждали. Просто календарь не читали."
 },

 {
  category:"НОВОГОДНИЙ ИНТЕЛЛЕКТ",
  q:"Что общего у Деда Мороза и хорошего руководителя?",
  a:[
   "Оба появляются неожиданно.",
   "Оба обещают подарки.",
   "Оба знают, кто плохо себя вёл.",
   "Всё перечисленное."
  ],
  correct:3,
  comment:"Служба внутреннего контроля уже выехала."
 },

 {
  category:"ПРЕДСКАЗАНИЕ",
  q:"Что обязательно произойдёт в новом году?",
  a:[
   "Будет много планов.",
   "Появятся новые задачи.",
   "Кто-то скажет «Давайте после праздников».",
   "Всё перечисленное."
  ],
  correct:3,
  comment:"Предсказание настолько точное, что даже календарь испугался."
 },

 {
  category:"ГЛАВНЫЙ ВОПРОС ГОДА",
  q:"Что на самом деле самое главное в Новом году?",
  a:[
   "Деньги.",
   "Успех.",
   "Здоровье.",
   "Чтобы все были счастливы, здоровы, рядом и чтобы было поменьше рабочих чатов."
  ],
  correct:3,
  comment:"Вот это правильный ответ! Пусть в новом году будет больше радости, путешествий, любви, денег и мира в наших домах!"
 }

];

/* =========================================
   НАСТРОЙКИ И СОСТОЯНИЕ
========================================= */

const STORAGE_KEY = "nb2027-state-v1";

const $ = id => document.getElementById(id);

let state = {
 started: false,
 index: 0,
 answers: Array(20).fill(null),
 manual: 0,
 remaining: 20,
 duration: 20,
 paused: false,
 finished: false
};

let timerId = null;
let lastTick = 0;

let audioCtx = null;
let musicOn = false;
let masterVolume = .45;
let musicNodes = null;
let toastTimer = null;

const screens = [
 $("introScreen"),
 $("gameScreen"),
 $("finalScreen")
];

/* =========================================
   СОХРАНЕНИЕ И ВОССТАНОВЛЕНИЕ
========================================= */

function load() {
 try {
  const s = JSON.parse(localStorage.getItem(STORAGE_KEY));

  if (s && Array.isArray(s.answers) && s.answers.length === 20) {
   state = {
    ...state,
    ...s,
    answers: s.answers.slice(0,20)
   };

   state.index = Math.max(
    0,
    Math.min(19, Number(state.index) || 0)
   );

   state.duration = Math.max(
    5,
    Math.min(60, Number(state.duration) || 20)
   );

   state.remaining = Math.max(
    0,
    Math.min(state.duration, Number(state.remaining) || state.duration)
   );
  }

 } catch(e) {
  console.warn("Не удалось восстановить прогресс", e);
 }
}

function save() {
 try {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
 } catch(e) {
  showToast("Браузер не разрешил сохранить прогресс");
 }
}

function score() {
 return state.answers.filter(
  x => x && x.correct
 ).length + state.manual;
}

/* =========================================
   ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
========================================= */

function showScreen(which) {
 screens.forEach(s => {
  s.classList.toggle("active", s.id === which);
 });
}

/* =========================================
   ВСПЛЫВАЮЩИЕ СООБЩЕНИЯ
========================================= */

function showToast(msg) {
 const t = $("toast");

 t.textContent = msg;
 t.classList.add("show");

 clearTimeout(toastTimer);

 toastTimer = setTimeout(() => {
  t.classList.remove("show");
 }, 2400);
}

/* =========================================
   WEB AUDIO API
========================================= */

function ensureAudio() {
 if (!audioCtx) {
  const Ctx = window.AudioContext || window.webkitAudioContext;

  if (Ctx) {
   audioCtx = new Ctx();
  }
 }

 if (audioCtx && audioCtx.state === "suspended") {
  audioCtx.resume();
 }

 return audioCtx;
}

function tone(
 freq,
 duration = .16,
 type = "sine",
 gain = .12,
 when = 0
) {
 const ctx = ensureAudio();

 if (!ctx) return;

 const o = ctx.createOscillator();
 const g = ctx.createGain();

 o.type = type;

 o.frequency.setValueAtTime(
  freq,
  ctx.currentTime + when
 );

 g.gain.setValueAtTime(
  0,
  ctx.currentTime + when
 );

 g.gain.linearRampToValueAtTime(
  gain * masterVolume,
  ctx.currentTime + when + .015
 );

 g.gain.exponentialRampToValueAtTime(
  .001,
  ctx.currentTime + when + duration
 );

 o.connect(g);
 g.connect(ctx.destination);

 o.start(ctx.currentTime + when);
 o.stop(ctx.currentTime + when + duration + .03);
}

function sfx(kind) {

 if (kind === "correct") {
  [523,659,784].forEach((f,i) => {
   tone(f,.22,"triangle",.13,i*.09);
  });

 } else if (kind === "wrong") {

  tone(180,.22,"sawtooth",.1);
  tone(130,.28,"triangle",.08,.12);

 } else if (kind === "tick") {

  tone(440,.07,"sine",.06);

 } else if (kind === "timeout") {

  [440,330,220].forEach((f,i) => {
   tone(f,.25,"square",.08,i*.13);
  });

 } else if (kind === "fanfare") {

  [523,659,784,1046].forEach((f,i) => {
   tone(f,.4,"triangle",.15,i*.13);
  });

 } else if (kind === "start") {

  [392,523,659,784].forEach((f,i) => {
   tone(f,.25,"triangle",.12,i*.1);
  });

 }
}

/* =========================================
   ФОНОВАЯ МУЗЫКА
========================================= */

function startMusic() {

 const ctx = ensureAudio();

 if (!ctx || musicNodes) return;

 musicOn = true;

 const master = ctx.createGain();

 master.gain.value = masterVolume * .16;
 master.connect(ctx.destination);

 const notes = [
  392,494,587,494,
  440,523,659,523,
  392,494,587,784,
  659,587,523,440
 ];

 let step = 0;

 const play = () => {

  if (!musicOn || !audioCtx) return;

  const o = ctx.createOscillator();
  const g = ctx.createGain();

  o.type = "sine";
  o.frequency.value = notes[step % notes.length];

  g.gain.setValueAtTime(.001,ctx.currentTime);

  g.gain.exponentialRampToValueAtTime(
   .45,
   ctx.currentTime + .03
  );

  g.gain.exponentialRampToValueAtTime(
   .001,
   ctx.currentTime + .28
  );

  o.connect(g);
  g.connect(master);

  o.start();
  o.stop(ctx.currentTime + .3);

  step++;
 };

 play();

 const interval = setInterval(play,330);

 musicNodes = {
  master,
  interval
 };

 updateSoundButton();
}

function stopMusic() {

 musicOn = false;

 if (musicNodes) {

  clearInterval(musicNodes.interval);

  try {
   musicNodes.master.disconnect();
  } catch(e) {}

  musicNodes = null;
 }

 updateSoundButton();
}

function updateSoundButton() {

 $("soundToggle").textContent = musicOn ? "🔊" : "🔇";

 $("soundToggle").setAttribute(
  "aria-label",
  musicOn ? "Выключить звук" : "Включить звук"
 );
}

/* =========================================
   ТАЙМЕР
========================================= */

function startTimer() {

 clearInterval(timerId);

 lastTick = Date.now();

 if (state.paused || state.finished) return;

 timerId = setInterval(() => {

  if (state.paused) return;

  const now = Date.now();

  const elapsed = Math.floor(
   (now - lastTick) / 1000
  );

  if (elapsed > 0) {

   lastTick += elapsed * 1000;

   state.remaining = Math.max(
    0,
    state.remaining - elapsed
   );

   renderTimer();
   save();

   if (state.remaining === 0) {

    clearInterval(timerId);

    sfx("timeout");

    showToast(
     "⏰ Время вышло! Ведущий, спасайте ситуацию."
    );
   }
  }

 },200);
}

function renderTimer() {

 const n = $("timer");

 n.textContent = state.remaining;

 const pct = state.remaining / state.duration * 100;

 $("timerRing").style.setProperty(
  "--timer-progress",
  pct + "%"
 );

 $("timerRing").style.background =
  `conic-gradient(
   ${state.remaining <= 5 ? "#df4352" : "#10a875"}
   ${pct}%,
   #e8e5d9 0
  )`;

 $("timerRing").classList.toggle(
  "urgent",
  state.remaining <= 5
 );
}

function resetTimer() {

 state.remaining = state.duration;

 renderTimer();
 startTimer();
}

/* =========================================
   ОТОБРАЖЕНИЕ ВОПРОСА
========================================= */

function renderQuestion() {

 const q = QUESTIONS[state.index];

 const answer = state.answers[state.index];

 $("category").textContent = q.category;

 $("questionText").textContent = q.q;

 $("questionNumber").textContent =
  `ВОПРОС №${String(state.index + 1).padStart(2,"0")}`;

 $("questionCounter").textContent =
  `ВОПРОС ${String(state.index + 1).padStart(2,"0")} / 20`;

 $("progressPct").textContent =
  Math.round((state.index + 1) / 20 * 100) + "%";

 $("progressBar").style.width =
  ((state.index + 1) / 20 * 100) + "%";

 $("score").textContent = score();
 $("hostScore").textContent = score();

 $("answers").innerHTML = "";

 q.a.forEach((text,i) => {

  const b = document.createElement("button");

  b.className = "answer-btn";
  b.type = "button";

  b.innerHTML =
   `<span class="answer-letter">${"АБВГ"[i]}</span><span></span>`;

  b.querySelector("span:last-child").textContent = text;

  b.addEventListener("click", () => choose(i));

  if (answer) {

   b.disabled = true;

   if (i === q.correct) {
    b.classList.add("correct");

   } else if (i === answer.choice && !answer.correct) {
    b.classList.add("wrong");

   } else {
    b.classList.add("dim");
   }
  }

  $("answers").appendChild(b);
 });

 const panel = $("revealPanel");

 panel.classList.toggle("show", !!answer);

 panel.classList.toggle(
  "wrong-reveal",
  !!answer && !answer.correct
 );

 if (answer) {

  $("revealStamp").textContent =
   answer.correct ? "✓" : "!";

  $("revealTitle").textContent =
   answer.correct
    ? "ПРАВИЛЬНО! +1 БАЛЛ"
    : "ПРАВИЛЬНЫЙ ОТВЕТ: " + "АБВГ"[q.correct];

  $("commentText").textContent = q.comment;

 } else {

  $("revealTitle").textContent = "";
  $("commentText").textContent = "";

 }

 $("prevBtn").disabled = state.index === 0;

 $("prevBtn").style.opacity =
  state.index === 0 ? ".4" : "1";

 $("nextBtn").textContent =
  state.index === 19
   ? "Завершить игру →"
   : "Следующий вопрос →";

 renderTimer();
 renderJumpGrid();
 save();
}

/* =========================================
   ВЫБОР ОТВЕТА
========================================= */

function choose(i) {

 if (state.answers[state.index]) {

  showToast(
   "Ответ уже зафиксирован. Повторно баллы не начисляются."
  );

  return;
 }

 const q = QUESTIONS[state.index];

 const correct = i === q.correct;

 state.answers[state.index] = {
  choice: i,
  correct
 };

 sfx(correct ? "correct" : "wrong");

 renderQuestion();

 showToast(
  correct
   ? "🎉 Есть! Команда забирает балл!"
   : "🫣 Мимо! Но уверенность была легендарная."
 );
}

/* =========================================
   ПОКАЗ ПРАВИЛЬНОГО ОТВЕТА
========================================= */

function reveal() {

 if (state.answers[state.index]) {

  showToast("Ответ уже раскрыт.");

  return;
 }

 choose(QUESTIONS[state.index].correct);
}

/* =========================================
   НАВИГАЦИЯ
========================================= */

function goTo(i) {

 if (i < 0 || i > 19) return;

 state.index = i;

 state.remaining = state.duration;

 renderQuestion();

 if (!state.paused) {
  startTimer();
 }
}

function next() {

 if (state.index === 19) {
  finish();
  return;
 }

 goTo(state.index + 1);
}

function prev() {

 if (state.index > 0) {
  goTo(state.index - 1);
 }
}

function skip() {

 if (!state.answers[state.index]) {

  state.answers[state.index] = {
   choice: null,
   correct: false,
   skipped: true
  };
 }

 if (state.index === 19) {
  finish();
 } else {
  next();
 }

 showToast("Вопрос отправлен в сугроб ↷");
}

/* =========================================
   ПАУЗА
========================================= */

function pause() {

 state.paused = !state.paused;

 $("pauseOverlay").hidden = !state.paused;

 $("pauseBtn").textContent =
  state.paused ? "▶ Продолжить" : "Ⅱ Пауза";

 if (state.paused) {

  clearInterval(timerId);

 } else {

  lastTick = Date.now();

  startTimer();
 }

 save();
}

/* =========================================
   ЗАВЕРШЕНИЕ ИГРЫ
========================================= */

function finish() {

 clearInterval(timerId);

 state.finished = true;
 state.paused = false;

 save();

 showFinal();

 sfx("fanfare");

 stopMusic();
}

function showFinal() {

 const n = Math.max(0,score());

 const pct = Math.round(n / 20 * 100);

 $("finalScore").textContent = n;

 $("finalPercent").textContent = pct + "%";

 $("finalCorrect").textContent =
  state.answers.filter(a => a && a.correct).length + " / 20";

 let rank;

 if (n >= 18) {

  rank = [
   "🏆",
   "НОВОГОДНИЙ ГЕНИЙ!",
   "Даже Дед Мороз списывает у вас!"
  ];

 } else if (n >= 15) {

  rank = [
   "🍊",
   "ГЛАВНЫЙ ЭКСПЕРТ ПО МАНДАРИНАМ И ЖИЗНИ!",
   "Ваш интеллект блестит ярче гирлянды."
  ];

 } else if (n >= 11) {

  rank = [
   "🥳",
   "ЧЕЛОВЕК-ПРАЗДНИК!",
   "Мозг ещё работает, но уже с перебоями!"
  ];

 } else if (n >= 7) {

  rank = [
   "🥗",
   "ЖЕРТВА ОЛИВЬЕ!",
   "Вы старались, и это уже подвиг!"
  ];

 } else {

  rank = [
   "🪩",
   "ЛЕГЕНДА КОРПОРАТИВА!",
   "Вы пришли не за знаниями, а за атмосферой!"
  ];
 }

 $("rankIcon").textContent = rank[0];
 $("rankTitle").textContent = rank[1];
 $("rankText").textContent = rank[2];

 showScreen("finalScreen");
}

/* =========================================
   ЗАПУСК И ПЕРЕЗАПУСК
========================================= */

function startGame() {

 ensureAudio();

 startMusic();

 sfx("start");

 state.started = true;
 state.finished = false;
 state.paused = false;
 state.index = 0;

 state.answers = Array(20).fill(null);

 state.manual = 0;

 state.remaining = state.duration;

 $("pauseOverlay").hidden = true;

 showScreen("gameScreen");

 renderQuestion();

 startTimer();

 confettiBurst();
}

function restart() {

 stopMusic();

 startGame();
}

/* =========================================
   ПАНЕЛЬ ВЕДУЩЕГО
========================================= */

function renderJumpGrid() {

 const grid = $("jumpGrid");

 grid.innerHTML = "";

 QUESTIONS.forEach((q,i) => {

  const b = document.createElement("button");

  b.textContent = i + 1;

  if (i === state.index) {
   b.classList.add("current");
  }

  if (state.answers[i]) {
   b.classList.add("done");
  }

  b.addEventListener("click", () => {

   goTo(i);

   closeHost();
  });

  grid.appendChild(b);
 });
}

function openHost() {

 $("hostPanel").classList.add("open");

 $("hostPanel").setAttribute(
  "aria-hidden",
  "false"
 );

 $("panelBackdrop").classList.add("show");

 renderJumpGrid();
}

function closeHost() {

 $("hostPanel").classList.remove("open");

 $("hostPanel").setAttribute(
  "aria-hidden",
  "true"
 );

 $("panelBackdrop").classList.remove("show");
}
/* =========================================
   КОНФЕТТИ
========================================= */

function confettiBurst() {
  const chars = ["✦", "✧", "❄", "●", "◆"];

  for (let i = 0; i < 55; i++) {
    const el = document.createElement("span");
    el.textContent = chars[Math.floor(Math.random() * chars.length)];

    el.style.cssText = `
      position:fixed;
      z-index:40;
      left:${Math.random() * 100}vw;
      top:-20px;
      color:${["#ffd45b","#ff5266","#5df0b1","#fff"][i%4]};
      font-size:${10 + Math.random() * 18}px;
      pointer-events:none;
      animation:fall ${2 + Math.random() * 2}s linear forwards;
    `;

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 4500);
  }
}

/* =========================================
   ПОДКЛЮЧЕНИЕ КНОПОК
========================================= */

function initGame() {
  load();

  $("startBtn").addEventListener("click", startGame);
  $("restartBtn").addEventListener("click", restart);

  $("hostToggle").addEventListener("click", openHost);
  $("closeHost").addEventListener("click", closeHost);
  $("panelBackdrop").addEventListener("click", closeHost);

  $("prevBtn").addEventListener("click", prev);
  $("nextBtn").addEventListener("click", next);
  $("skipBtn").addEventListener("click", skip);

  $("pauseBtn").addEventListener("click", pause);
  $("resumeBtn").addEventListener("click", pause);
  $("hostPause").addEventListener("click", pause);

  $("hostReveal").addEventListener("click", reveal);
  $("hostSkip").addEventListener("click", skip);

  $("plusPoint").addEventListener("click", () => {
    state.manual++;
    $("hostScore").textContent = score();
    $("score").textContent = score();
    save();
  });

  $("minusPoint").addEventListener("click", () => {
    state.manual--;
    $("hostScore").textContent = score();
    $("score").textContent = score();
    save();
  });

  $("durationInput").addEventListener("input", e => {
    state.duration = Number(e.target.value);
    state.remaining = state.duration;
    $("durationLabel").textContent = state.duration + " сек.";
    renderTimer();
    save();
  });

  $("soundToggle").addEventListener("click", () => {
    if (musicOn) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  $("volume").addEventListener("input", e => {
    masterVolume = Number(e.target.value);

    if (musicNodes) {
      musicNodes.master.gain.value = masterVolume * .16;
    }
  });

  $("fullscreenBtn").addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (e) {
      showToast("Полный экран недоступен в этом браузере");
    }
  });

  $("resetBtn").addEventListener("click", () => {
    if (!confirm("Точно сбросить всю игру?")) return;

    clearInterval(timerId);
    stopMusic();

    state = {
      started: false,
      index: 0,
      answers: Array(20).fill(null),
      manual: 0,
      remaining: 20,
      duration: 20,
      paused: false,
      finished: false
    };

    save();
    closeHost();
    showScreen("introScreen");
  });

  $("newYearBtn").addEventListener("click", () => {
    showToast("🎄 С Новым годом! Пусть всё получится!");
    confettiBurst();
  });

  document.addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "h") {
      if ($("hostPanel").classList.contains("open")) {
        closeHost();
      } else {
        openHost();
      }
    }

    if (e.key === "Escape") {
      closeHost();
    }

    if (!$("gameScreen").classList.contains("active")) return;

    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();

    if (e.key === " ") {
      e.preventDefault();
      pause();
    }

    if ("1234".includes(e.key)) {
      const buttons = $("answers").querySelectorAll("button");
      if (buttons[Number(e.key) - 1]) {
        buttons[Number(e.key) - 1].click();
      }
    }
  });

  if (state.finished) {
    showFinal();
  } else if (state.started) {
    showScreen("gameScreen");
    renderQuestion();

    if (!state.paused) {
      startTimer();
    }
  } else {
    showScreen("introScreen");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGame);
} else {
  initGame();
}

})();

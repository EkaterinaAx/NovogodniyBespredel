
(() => {
  'use strict';

  const QUESTIONS = [
    {
      category: 'НОВОГОДНЯЯ ПСИХОЛОГИЯ',
      q: 'Что первым делом делает человек 1 января?',
      a: [
        'Начинает новую жизнь.',
        'Проверяет, осталась ли еда.',
        'Обещает больше никогда не пить.',
        'Пытается вспомнить, какой сегодня день.'
      ],
      correct: 3,
      comment: 'Поздравляем! Ваш мозг успешно загрузился. Обновление системы завершено на 3%.'
    },
    {
      category: 'ОФИСНЫЙ НОВЫЙ ГОД',
      q: 'Если коллега говорит «Я буквально на пять минут», сколько это?',
      a: [
        'Пять минут.',
        'Пятнадцать минут.',
        'До следующего Нового года.',
        'Пока не закончится кофе.'
      ],
      correct: 2,
      comment: 'Пять минут в офисе — это отдельная единица измерения времени.'
    },
    {
      category: 'ДЕД МОРОЗ',
      q: 'Почему Дед Мороз не работает в офисе?',
      a: [
        'Не любит дедлайны.',
        'Не хочет заполнять отчёты.',
        'У него слишком много красных флагов.',
        'Все варианты правильные.'
      ],
      correct: 3,
      comment: 'Отдел кадров уже пытается его найти. Но он опять ушёл в отпуск.'
    },
    {
      category: 'НОВОГОДНЕЕ ЧУДО',
      q: 'Что самое невероятное может произойти 31 декабря?',
      a: [
        'Все задачи выполнены.',
        'Никто не опоздал.',
        'Принтер работает.',
        'Все варианты одновременно.'
      ],
      correct: 3,
      comment: 'Это не чудо. Это сбой в матрице.'
    },
    {
      category: 'ПРАЗДНИЧНЫЙ ИНТЕЛЛЕКТ',
      q: 'Как понять, что праздник удался?',
      a: [
        'Все танцуют.',
        'Все смеются.',
        'Кто-то уже фотографируется с ёлкой.',
        'Никто не помнит, кто включил музыку.'
      ],
      correct: 3,
      comment: 'Следствие ведут корпоративные детективы.'
    },
    {
      category: 'ОЛИВЬЕ',
      q: 'Что произойдёт, если оставить тазик оливье без присмотра?',
      a: [
        'Он исчезнет.',
        'Появится второй тазик.',
        'Кто-то скажет: «Я только попробовать».',
        'Всё перечисленное.'
      ],
      correct: 3,
      comment: 'Оливье — это не салат. Это образ жизни.'
    },
    {
      category: 'НОВОГОДНЯЯ МАГИЯ',
      q: 'Что нельзя говорить человеку 31 декабря?',
      a: [
        'С Новым годом!',
        'Где салаты?',
        'Давай обсудим рабочие задачи.',
        'Передай мандарины.'
      ],
      correct: 2,
      comment: 'За такое можно лишиться мандарина и уважения коллектива.'
    },
    {
      category: 'СНЕГОВИК',
      q: 'Почему снеговик не ходит в спортзал?',
      a: [
        'Боится растаять.',
        'У него нет абонемента.',
        'Он и так в отличной форме.',
        'Не хочет худеть к лету.'
      ],
      correct: 0,
      comment: 'Главное — не перегреваться. Особенно на корпоративе.'
    },
    {
      category: 'НОВОГОДНИЙ БЮДЖЕТ',
      q: 'Куда исчезают деньги перед Новым годом?',
      a: [
        'Подарки.',
        'Продукты.',
        'Украшения.',
        'В другое измерение.'
      ],
      correct: 3,
      comment: 'Финансовая аналитика подтверждает: деньги ушли за мандаринами и не вернулись.'
    },
    {
      category: 'УТРО ПОСЛЕ КОРПОРАТИВА',
      q: 'Что является самым важным навыком 1 января?',
      a: [
        'Быстро находить воду.',
        'Узнавать людей по голосу.',
        'Проверять фотографии.',
        'Делать вид, что всё было под контролем.'
      ],
      correct: 3,
      comment: 'Профессиональный уровень: корпоративный ниндзя.'
    },
    {
      category: 'НОВОГОДНИЕ ОБЕЩАНИЯ',
      q: 'Какое обещание чаще всего даётся в новогоднюю ночь?',
      a: [
        'Начну заниматься спортом.',
        'Буду правильно питаться.',
        'Буду меньше сидеть в телефоне.',
        'Всё сразу, начиная с понедельника.'
      ],
      correct: 3,
      comment: 'Понедельник уже направил официальный отказ.'
    },
    {
      category: 'ПОДАРКИ',
      q: 'Что самое страшное получить на корпоративе?',
      a: [
        'Носки.',
        'Ежедневник.',
        'Кружку с надписью «Лучший сотрудник».',
        'Подарок, который ты сам подарил год назад.'
      ],
      correct: 3,
      comment: 'Экономика замкнутого подарочного цикла.'
    },
    {
      category: 'ЁЛКА',
      q: 'Почему ёлка лучше некоторых людей?',
      a: [
        'Всегда нарядная.',
        'Не спорит.',
        'Не задаёт вопросов.',
        'Не просит срочно созвониться.'
      ],
      correct: 3,
      comment: 'Ёлка — идеальный коллега. Особенно в декабре.'
    },
    {
      category: 'ТАЙНА МАНДАРИНОВ',
      q: 'Сколько мандаринов можно съесть за один вечер?',
      a: [
        'Один.',
        'Три.',
        'Пять.',
        'Пока не начнёшь пахнуть Новым годом.'
      ],
      correct: 3,
      comment: 'Вы официально стали главным источником витамина С.'
    },
    {
      category: 'КОРПОРАТИВНЫЙ ТАНЦПОЛ',
      q: 'Кто обычно первым выходит танцевать?',
      a: [
        'Самый смелый.',
        'Самый весёлый.',
        'Тот, кто сказал, что не будет танцевать.',
        'Директор танцевального движения.'
      ],
      correct: 2,
      comment: 'Классический сюжет: обещал сидеть, теперь танцует с салфеткой.'
    },
    {
      category: 'НОВОГОДНИЙ ДЕДЛАЙН',
      q: 'Когда лучше всего выполнять рабочие задачи перед праздниками?',
      a: [
        'За месяц.',
        'За неделю.',
        'За день.',
        'Когда уже выключили свет.'
      ],
      correct: 3,
      comment: 'Это называется управление временем по новогодней системе.'
    },
    {
      category: 'ОФИСНЫЙ ГОРОСКОП',
      q: 'Что ждёт человека, который в январе сказал «В этом году точно без стресса»?',
      a: [
        'Спокойствие.',
        'Гармония.',
        'Дзен.',
        'Первое срочное совещание 3 января.'
      ],
      correct: 3,
      comment: 'Звёзды предупреждали. Просто календарь не читали.'
    },
    {
      category: 'НОВОГОДНИЙ ИНТЕЛЛЕКТ',
      q: 'Что общего у Деда Мороза и хорошего руководителя?',
      a: [
        'Оба появляются неожиданно.',
        'Оба обещают подарки.',
        'Оба знают, кто плохо себя вёл.',
        'Всё перечисленное.'
      ],
      correct: 3,
      comment: 'Служба внутреннего контроля уже выехала.'
    },
    {
      category: 'ПРЕДСКАЗАНИЕ',
      q: 'Что обязательно произойдёт в новом году?',
      a: [
        'Будет много планов.',
        'Появятся новые задачи.',
        'Кто-то скажет «Давайте после праздников».',
        'Всё перечисленное.'
      ],
      correct: 3,
      comment: 'Предсказание настолько точное, что даже календарь испугался.'
    },
    {
      category: 'ГЛАВНЫЙ ВОПРОС ГОДА',
      q: 'Что на самом деле самое главное в Новом году?',
      a: [
        'Деньги.',
        'Успех.',
        'Здоровье.',
        'Чтобы все были счастливы, здоровы, рядом и чтобы было поменьше рабочих чатов.'
      ],
      correct: 3,
      comment: 'Вот это правильный ответ! Пусть в новом году будет больше радости, путешествий, любви, денег и мира в наших домах!'
    }
  ];

  const $ = id => document.getElementById(id);
  const KEY = 'nb2027-state-v2';
  const TOTAL = QUESTIONS.length;

  let state = {
    started: false,
    index: 0,
    answers: Array(TOTAL).fill(null),
    manual: 0,
    duration: 20,
    remaining: 20,
    paused: false,
    finished: false
  };

  let timerId = null;
  let lastTick = 0;
  let audioCtx = null;
  let musicOn = false;
  let musicTimer = null;
  let masterVolume = 0.45;
  let toastTimer = null;

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));

      if (saved && Array.isArray(saved.answers) && saved.answers.length === TOTAL) {
        state = { ...state, ...saved, answers: saved.answers };
        state.index = Math.max(0, Math.min(TOTAL - 1, Number(state.index) || 0));
        state.duration = Math.max(5, Math.min(60, Number(state.duration) || 20));
        state.remaining = Math.max(0, Math.min(state.duration, Number(state.remaining) || state.duration));
      }
    } catch (e) {
      console.warn('Не удалось загрузить сохранение', e);
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Сохранение недоступно', e);
    }
  }

  function score() {
    return state.answers.filter(a => a && a.correct).length + state.manual;
  }

  function toast(message) {
    const el = $('toast');
    if (!el) return;

    el.textContent = message;
    el.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(el => {
      el.classList.toggle('active', el.id === id);
    });
  }

  function audio() {
    try {
      const C = window.AudioContext || window.webkitAudioContext;

      if (!audioCtx && C) audioCtx = new C();
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();

      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function tone(freq, duration = 0.16, type = 'sine', volume = 0.1, delay = 0) {
    const ctx = audio();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(volume * masterVolume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.03);
  }

  function sfx(kind) {
    if (kind === 'correct') {
      [523, 659, 784].forEach((f, i) => tone(f, 0.2, 'triangle', 0.13, i * 0.08));
    }

    if (kind === 'wrong') {
      tone(180, 0.22, 'sawtooth', 0.1);
      tone(130, 0.25, 'triangle', 0.08, 0.12);
    }

    if (kind === 'timeout') {
      [440, 330, 220].forEach((f, i) => tone(f, 0.23, 'square', 0.07, i * 0.12));
    }

    if (kind === 'start' || kind === 'fanfare') {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.12, i * 0.1));
    }
  }

  function startMusic() {
    if (musicOn) return;

    const ctx = audio();
    if (!ctx) return;

    musicOn = true;

    const notes = [
      392, 494, 587, 494,
      440, 523, 659, 523,
      392, 494, 587, 784,
      659, 587, 523, 440
    ];

    let n = 0;

    const play = () => {
      if (!musicOn) return;
      tone(notes[n++ % notes.length], 0.24, 'sine', 0.045);
    };

    play();
    musicTimer = setInterval(play, 360);
    updateSoundButton();
  }

  function stopMusic() {
    musicOn = false;
    clearInterval(musicTimer);
    musicTimer = null;
    updateSoundButton();
  }

  function updateSoundButton() {
    const b = $('soundToggle');

    if (b) {
      b.textContent = musicOn ? '🔊' : '🔇';
      b.setAttribute('aria-label', musicOn ? 'Выключить звук' : 'Включить звук');
    }
  }

  function renderTimer() {
    const n = $('timer');
    const ring = $('timerRing');

    if (n) n.textContent = state.remaining;

    if (ring) {
      const pct = state.remaining / state.duration * 100;

      ring.style.background =
        `conic-gradient(${state.remaining <= 5 ? '#df4352' : '#10a875'} ${pct}%,#e8e5d9 0)`;

      ring.classList.toggle('urgent', state.remaining <= 5);
    }
  }

  function startTimer() {
    clearInterval(timerId);

    if (state.paused || state.finished) return;

    lastTick = Date.now();

    timerId = setInterval(() => {
      if (state.paused) return;

      const now = Date.now();
      const elapsed = Math.floor((now - lastTick) / 1000);

      if (elapsed > 0) {
        lastTick += elapsed * 1000;
        state.remaining = Math.max(0, state.remaining - elapsed);

        renderTimer();
        save();

        if (state.remaining === 0) {
          clearInterval(timerId);
          sfx('timeout');
          toast('⏰ Время вышло! Ведущий, спасайте ситуацию.');
        }
      }
    }, 200);
  }

  function resetTimer() {
    state.remaining = state.duration;
    renderTimer();
    startTimer();
  }

  function renderJumpGrid() {
    const grid = $('jumpGrid');
    if (!grid) return;

    grid.innerHTML = '';

    QUESTIONS.forEach((q, i) => {
      const b = document.createElement('button');

      b.type = 'button';
      b.textContent = i + 1;

      if (i === state.index) b.classList.add('current');
      if (state.answers[i]) b.classList.add('done');

      b.addEventListener('click', () => {
        goTo(i);
        closeHost();
      });

      grid.appendChild(b);
    });
  }

  function renderQuestion() {
    const q = QUESTIONS[state.index];
    const answer = state.answers[state.index];

    $('category').textContent = q.category;
    $('questionText').textContent = q.q;

    $('questionNumber').textContent =
      `ВОПРОС №${String(state.index + 1).padStart(2, '0')}`;

    $('questionCounter').textContent =
      `ВОПРОС ${String(state.index + 1).padStart(2, '0')} / ${TOTAL}`;

    $('progressPct').textContent =
      Math.round((state.index + 1) / TOTAL * 100) + '%';

    $('progressBar').style.width =
      ((state.index + 1) / TOTAL * 100) + '%';

    $('score').textContent = score();
    $('hostScore').textContent = score();

    const answers = $('answers');
    answers.innerHTML = '';

    q.a.forEach((text, i) => {
      const b = document.createElement('button');

      b.type = 'button';
      b.className = 'answer-btn';

      b.innerHTML =
        `<span class="answer-letter">${'АБВГ'[i]}</span><span></span>`;

      b.querySelector('span:last-child').textContent = text;

      b.addEventListener('click', () => choose(i));

      if (answer) {
        b.disabled = true;

        if (i === q.correct) {
          b.classList.add('correct');
        } else if (i === answer.choice && !answer.correct) {
          b.classList.add('wrong');
        } else {
          b.classList.add('dim');
        }
      }

      answers.appendChild(b);
    });

    const panel = $('revealPanel');

    panel.classList.toggle('show', !!answer);
    panel.classList.toggle('wrong-reveal', !!answer && !answer.correct);

    if (answer) {
      $('revealStamp').textContent = answer.correct ? '✓' : '!';
      $('revealTitle').textContent = answer.correct
        ? 'ПРАВИЛЬНО! +1 БАЛЛ'
        : 'ПРАВИЛЬНЫЙ ОТВЕТ: ' + 'АБВГ'[q.correct];

      $('commentText').textContent = q.comment;
    } else {
      $('revealTitle').textContent = '';
      $('commentText').textContent = '';
    }

    $('prevBtn').disabled = state.index === 0;
    $('prevBtn').style.opacity = state.index === 0 ? '.4' : '1';

    $('nextBtn').textContent =
      state.index === TOTAL - 1 ? 'Завершить игру →' : 'Следующий вопрос →';

    renderTimer();
    renderJumpGrid();
    save();
  }

  function choose(i) {
    if (state.answers[state.index]) {
      toast('Ответ уже зафиксирован. Повторно баллы не начисляются.');
      return;
    }

    const correct = i === QUESTIONS[state.index].correct;

    state.answers[state.index] = {
      choice: i,
      correct
    };

    sfx(correct ? 'correct' : 'wrong');
    renderQuestion();

    toast(
      correct
        ? '🎉 Есть! Команда забирает балл!'
        : '🫣 Мимо! Но уверенность была легендарная.'
    );
  }

  function reveal() {
    if (state.answers[state.index]) {
      toast('Ответ уже раскрыт.');
      return;
    }

    choose(QUESTIONS[state.index].correct);
  }

  function goTo(i) {
    if (i < 0 || i >= TOTAL) return;

    state.index = i;
    state.remaining = state.duration;

    renderQuestion();

    if (!state.paused) startTimer();
  }

  function next() {
    if (state.index === TOTAL - 1) {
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

    if (state.index === TOTAL - 1) {
      finish();
    } else {
      next();
    }

    toast('Вопрос отправлен в сугроб ↷');
  }

  function pause() {
    state.paused = !state.paused;

    $('pauseOverlay').hidden = !state.paused;

    $('pauseBtn').textContent =
      state.paused ? '▶ Продолжить' : 'Ⅱ Пауза';

    if (state.paused) {
      clearInterval(timerId);
    } else {
      startTimer();
    }

    save();
  }

  function finish() {
    clearInterval(timerId);

    state.finished = true;
    state.paused = false;

    save();
    showFinal();
    sfx('fanfare');
    stopMusic();
  }

  function showFinal() {
    const n = Math.max(0, score());

    $('finalScore').textContent = n;
    $('finalPercent').textContent = Math.round(n / TOTAL * 100) + '%';

    $('finalCorrect').textContent =
      state.answers.filter(a => a && a.correct).length + ' / ' + TOTAL;

    let rank;

    if (n >= 18) {
      rank = [
        '🏆',
        'НОВОГОДНИЙ ГЕНИЙ!',
        'Даже Дед Мороз списывает у вас!'
      ];
    } else if (n >= 15) {
      rank = [
        '🍊',
        'ГЛАВНЫЙ ЭКСПЕРТ ПО МАНДАРИНАМ И ЖИЗНИ!',
        'Ваш интеллект блестит ярче гирлянды.'
      ];
    } else if (n >= 11) {
      rank = [
        '🥳',
        'ЧЕЛОВЕК-ПРАЗДНИК!',
        'Мозг ещё работает, но уже с перебоями!'
      ];
    } else if (n >= 7) {
      rank = [
        '🥗',
        'ЖЕРТВА ОЛИВЬЕ!',
        'Вы старались, и это уже подвиг!'
      ];
    } else {
      rank = [
        '🪩',
        'ЛЕГЕНДА КОРПОРАТИВА!',
        'Вы пришли не за знаниями, а за атмосферой!'
      ];
    }

    $('rankIcon').textContent = rank[0];
    $('rankTitle').textContent = rank[1];
    $('rankText').textContent = rank[2];

    showScreen('finalScreen');
  }

  function startGame() {
    audio();
    sfx('start');
    startMusic();

    state.started = true;
    state.finished = false;
    state.paused = false;
    state.index = 0;
    state.answers = Array(TOTAL).fill(null);
    state.manual = 0;
    state.remaining = state.duration;

    $('pauseOverlay').hidden = true;

    showScreen('gameScreen');
    renderQuestion();
    startTimer();
    confettiBurst();
    save();
  }

  function restart() {
    stopMusic();
    startGame();
  }

  function openHost() {
    $('hostPanel').classList.add('open');
    $('hostPanel').setAttribute('aria-hidden', 'false');
    $('panelBackdrop').classList.add('show');

    renderJumpGrid();
  }

  function closeHost() {
    $('hostPanel').classList.remove('open');
    $('hostPanel').setAttribute('aria-hidden', 'true');
    $('panelBackdrop').classList.remove('show');
  }

  function confettiBurst() {
    const chars = ['✦', '✧', '❄', '●', '◆'];

    for (let i = 0; i < 45; i++) {
      const el = document.createElement('span');

      el.textContent = chars[Math.floor(Math.random() * chars.length)];

      el.style.cssText = `
        position:fixed;
        z-index:40;
        pointer-events:none;
        left:${Math.random() * 100}vw;
        top:-20px;
        color:${['#ffd45b', '#ff5266', '#5df0b1', '#fff'][i % 4]};
        font-size:${10 + Math.random() * 18}px;
        animation:fall ${2 + Math.random() * 2}s linear forwards
      `;

      document.body.appendChild(el);

      setTimeout(() => el.remove(), 4500);
    }
  }

  function bind(id, event, fn) {
    const el = $(id);

    if (el) {
      el.addEventListener(event, fn);
    }
  }

  function init() {
    load();

    bind('startBtn', 'click', startGame);
    bind('restartBtn', 'click', restart);

    bind('hostToggle', 'click', openHost);
    bind('closeHost', 'click', closeHost);
    bind('panelBackdrop', 'click', closeHost);

    bind('prevBtn', 'click', prev);
    bind('nextBtn', 'click', next);
    bind('skipBtn'

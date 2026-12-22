
(() => {
  "use strict";

  const QUESTIONS = [
    {
      category: "НОВОГОДНЯЯ ПСИХОЛОГИЯ",
      question: "Что делает человек, когда слышит фразу «Давайте после праздников»?",
      answers: [
        "Радостно хлопает в ладоши",
        "Мгновенно забывает задачу",
        "Открывает календарь на февраль",
        "Всё перечисленное"
      ],
      correct: 3,
      comment: "Это универсальный корпоративный ритуал переноса проблем в новую жизнь."
    },
    {
      category: "ПРАЗДНИЧНЫЙ БЕСПРЕДЕЛ",
      question: "Как понять, что корпоратив официально удался?",
      answers: [
        "Все танцуют",
        "Кто-то поёт в микрофон",
        "Коллеги стали друзьями",
        "Утром никто ничего не помнит"
      ],
      correct: 3,
      comment: "Главное — чтобы фотографии не противоречили воспоминаниям."
    },
    {
      category: "ОФИСНЫЕ ТРАДИЦИИ",
      question: "Какой самый страшный звук в декабре?",
      answers: [
        "Звон бокалов",
        "Уведомление рабочего чата",
        "Новогодняя музыка",
        "Скрип снега"
      ],
      correct: 1,
      comment: "Особенно если сообщение начинается со слов «Коллеги, срочно!»."
    },
    {
      category: "НОВОГОДНЯЯ ЛОГИКА",
      question: "Сколько нужно мандаринов для настоящего Нового года?",
      answers: [
        "Три",
        "Пять",
        "Один килограмм",
        "Пока не закончится пакет"
      ],
      correct: 3,
      comment: "Мандаринов много не бывает. Это научно не доказано, но проверено."
    },
    {
      category: "КОРПОРАТИВНАЯ МАГИЯ",
      question: "Что происходит с человеком после фразы «Ну, по последней!»?",
      answers: [
        "Он уходит домой",
        "Начинается новая серия",
        "Все расходятся",
        "Наступает тишина"
      ],
      correct: 1,
      comment: "Последняя — понятие растяжимое."
    },
    {
      category: "ПРАЗДНИЧНАЯ НАУКА",
      question: "Какой предмет чаще всего теряется на корпоративе?",
      answers: [
        "Телефон",
        "Гардеробный номерок",
        "Чувство собственного достоинства",
        "Всё перечисленное"
      ],
      correct: 3,
      comment: "Особенно трудно найти последнее."
    },
    {
      category: "ОФИСНЫЙ ГОРОСКОП",
      question: "Что означает фраза начальника «Есть маленькая просьба»?",
      answers: [
        "Задача на две минуты",
        "Нужно просто ответить «да»",
        "Работы на весь вечер",
        "Можно спокойно отдыхать"
      ],
      correct: 2,
      comment: "Размер просьбы обычно обратно пропорционален её названию."
    },
    {
      category: "НОВОГОДНИЙ ЭТИКЕТ",
      question: "Когда можно начинать есть оливье?",
      answers: [
        "Строго после полуночи",
        "Когда никто не видит",
        "С момента приготовления",
        "Когда разрешит Дед Мороз"
      ],
      correct: 2,
      comment: "Повар имеет право на дегустацию. И на вторую тоже."
    },
    {
      category: "ЗИМНЯЯ ФИЛОСОФИЯ",
      question: "Какой главный признак приближения Нового года?",
      answers: [
        "Появился снег",
        "В магазинах мандарины",
        "Все внезапно стали очень заняты",
        "Всё перечисленное"
      ],
      correct: 3,
      comment: "Декабрь — время чудес, дедлайнов и внезапной уборки."
    },
    {
      category: "КОРПОРАТИВНЫЙ ФОЛЬКЛОР",
      question: "Кто самый опасный человек на танцполе?",
      answers: [
        "Тот, кто танцует профессионально",
        "Тот, кто снимает сторис",
        "Тот, кто говорит «Сейчас покажу!»",
        "Тот, кто стоит у колонки"
      ],
      correct: 2,
      comment: "После этих слов обычно освобождают пространство."
    },
    {
      category: "ПРАЗДНИЧНЫЕ ПРИМЕТЫ",
      question: "Что нужно сделать, чтобы желание сбылось?",
      answers: [
        "Загадать его",
        "Записать на бумажке",
        "Очень сильно поверить",
        "Для надёжности — всё сразу"
      ],
      correct: 3,
      comment: "Магия любит комплексный подход."
    },
    {
      category: "НОВОГОДНИЙ БЫТ",
      question: "Что чаще всего остаётся после праздника?",
      answers: [
        "Гирлянды",
        "Подарочная упаковка",
        "Контейнеры с едой",
        "Всё перечисленное"
      ],
      correct: 3,
      comment: "И обещание разобрать всё это в ближайшее время."
    },
    {
      category: "ОФИСНЫЙ ЮМОР",
      question: "Что лучше всего мотивирует работать 30 декабря?",
      answers: [
        "Премия",
        "Кофе",
        "Предвкушение выходных",
        "Осознание, что осталось совсем немного"
      ],
      correct: 3,
      comment: "Финишная прямая! Главное — не получить новую задачу."
    },
    {
      category: "ЗАГАДКИ ДЕДА МОРОЗА",
      question: "Что Дед Мороз проверяет в первую очередь?",
      answers: [
        "Список подарков",
        "Список хороших детей",
        "Рабочую почту",
        "Готовность саней"
      ],
      correct: 1,
      comment: "Список хороших людей — документ стратегической важности."
    },
    {
      category: "ПРАЗДНИЧНЫЙ ПРОГНОЗ",
      question: "Что обязательно случится в январе?",
      answers: [
        "Кто-то скажет «С понедельника начну»",
        "Кто-то забудет пароль",
        "Кто-то принесёт контейнер с салатом",
        "Всё перечисленное"
      ],
      correct: 3,
      comment: "Январь — месяц больших планов и маленькой активности."
    },
    {
      category: "НОВОГОДНИЙ КИНОЗАЛ",
      question: "Какой фильм лучше всего подходит для новогоднего вечера?",
      answers: [
        "Комедия",
        "Мелодрама",
        "Фильм ужасов",
        "Тот, который уже показывают в сотый раз"
      ],
      correct: 3,
      comment: "Традиции сильнее телевизионной сетки."
    },
    {
      category: "ПРАЗДНИЧНЫЙ ДЕТЕКТИВ",
      question: "Куда исчезают конфеты из новогодней коробки?",
      answers: [
        "Их съедает Дед Мороз",
        "Они испаряются",
        "Их берут «только одну»",
        "Это дело нераскрыто"
      ],
      correct: 2,
      comment: "Одна конфета — самая опасная единица измерения."
    },
    {
      category: "КОРПОРАТИВНЫЕ ИСТОРИИ",
      question: "Что нельзя говорить человеку с микрофоном?",
      answers: [
        "Спасибо",
        "Поздравляю",
        "Передаю слово",
        "А спой-ка что-нибудь!"
      ],
      correct: 3,
      comment: "Потому что он действительно может начать."
    },
    {
      category: "НОВОГОДНИЙ ФИНАЛ",
      question: "Какой главный навык нужен в новом году?",
      answers: [
        "Умение планировать",
        "Умение отдыхать",
        "Умение сохранять спокойствие",
        "Умение делать вид, что всё под контролем"
      ],
      correct: 3,
      comment: "Последний навык особенно полезен в рабочем чате."
    },
    {
      category: "ПОСЛЕДНИЙ ВОПРОС",
      question: "Что мы желаем всем участникам этой викторины?",
      answers: [
        "Счастья и здоровья",
        "Удачи и достатка",
        "Побольше поводов для радости",
        "Всё перечисленное!"
      ],
      correct: 3,
      comment: "С Новым 2027 годом! Пусть он будет ярким, весёлым и счастливым!"
    }
  ];

  const $ = id => document.getElementById(id);

  let current = 0;
  let points = 0;
  let selected = {};
  let revealed = {};
  let seconds = 20;
  let duration = 20;
  let timer = null;
  let paused = false;
  let soundOn = true;
  let audio = null;

  function bind(id, event, callback) {
    const element = $(id);
    if (element) element.addEventListener(event, callback);
  }

  function showToast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2200);
  }

  function playTone(frequency = 600, length = 0.1) {
    if (!soundOn) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.value = Number($("volume")?.value || 0.45) * 0.12;
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + length);
      oscillator.stop(audio.currentTime + length);
    } catch (e) {}
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
      screen.classList.remove("active");
    });
    $(id)?.classList.add("active");
  }

  function updateScore() {
    if ($("score")) $("score").textContent = points;
    if ($("hostScore")) $("hostScore").textContent = points;
  }

  function stopTimer() {
    clearInterval(timer);
    timer = null;
  }

  function startTimer() {
    stopTimer();
    seconds = duration;
    updateTimer();

    if (paused || revealed[current]) return;

    timer = setInterval(() => {
      if (paused) return;
      seconds--;
      updateTimer();

      if (seconds <= 0) {
        stopTimer();
        revealAnswer(false);
        showToast("Время вышло!");
      }
    }, 1000);
  }

  function updateTimer() {
    if ($("timer")) $("timer").textContent = seconds;
    $("timerRing")?.classList.toggle("danger", seconds <= 5);
  }

  function updateProgress() {
    const number = current + 1;
    const percent = Math.round(number / QUESTIONS.length * 100);
    if ($("questionCounter")) {
      $("questionCounter").textContent =
        `ВОПРОС ${String(number).padStart(2, "0")} / 20`;
    }
    if ($("questionNumber")) {
      $("questionNumber").textContent =
        `ВОПРОС №${String(number).padStart(2, "0")}`;
    }
    if ($("progressBar")) $("progressBar").style.width = percent + "%";
    if ($("progressPct")) $("progressPct").textContent = percent + "%";
  }

  function renderQuestion() {
    const q = QUESTIONS[current];
    if (!q) return;

    updateProgress();
    updateScore();

    if ($("category")) $("category").textContent = q.category;
    if ($("questionText")) $("questionText").textContent = q.question;

    const answers = $("answers");
    if (answers) {
      answers.innerHTML = "";
      q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer";
        button.textContent = `${index + 1}. ${answer}`;

        if (selected[current] === index) {
          button.classList.add("selected");
        }

        if (revealed[current]) {
          button.disabled = true;
          if (index === q.correct) button.classList.add("correct");
          if (selected[current] === index && index !== q.correct) {
            button.classList.add("wrong");
          }
        }

        button.addEventListener("click", () => chooseAnswer(index));
        answers.appendChild(button);
      });
    }

    const panel = $("revealPanel");
    panel?.classList.toggle("visible", !!revealed[current]);

    if (revealed[current]) {
      const correct = selected[current] === q.correct;
      if ($("revealStamp")) {
        $("revealStamp").textContent = correct ? "✓" : "✦";
      }
      if ($("revealTitle")) {
        $("revealTitle").textContent = correct
          ? "ПРАВИЛЬНО!"
          : "ПРАВИЛЬНЫЙ ОТВЕТ";
      }
      if ($("commentText")) $("commentText").textContent = q.comment;
    }

    if ($("prevBtn")) $("prevBtn").disabled = current === 0;
    if ($("nextBtn")) {
      $("nextBtn").textContent =
        current === QUESTIONS.length - 1 ? "Завершить игру →" : "Следующий вопрос →";
    }

    startTimer();
    renderJumpGrid();
  }

  function chooseAnswer(index) {
    if (revealed[current] || paused) return;
    selected[current] = index;
    playTone(520);
    renderQuestion();
  }

  function revealAnswer(countPoint = true) {
    if (revealed[current]) return;
    revealed[current] = true;

    const q = QUESTIONS[current];
    if (countPoint && selected[current] === q.correct) {
      points++;
      playTone(850, 0.18);
    } else {
      playTone(250);
    }

    stopTimer();
    renderQuestion();
  }

  function next() {
    if (current < QUESTIONS.length - 1) {
      current++;
      renderQuestion();
    } else {
      finishGame();
    }
  }

  function prev() {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  }

  function skip() {
    if (!revealed[current]) {
      revealed[current] = true;
    }
    next();
  }

  function togglePause() {
    paused = !paused;
    $("pauseOverlay")?.toggleAttribute("hidden", !paused);
    if (paused) stopTimer();
    else startTimer();
  }

  function renderJumpGrid() {
    const grid = $("jumpGrid");
    if (!grid) return;
    grid.innerHTML = "";

    QUESTIONS.forEach((q, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = index + 1;
      button.className = index === current ? "active" : "";
      if (revealed[index]) button.classList.add("done");
      button.addEventListener("click", () => {
        current = index;
        paused = false;
        $("pauseOverlay")?.setAttribute("hidden", "");
        renderQuestion();
      });
      grid.appendChild(button);
    });
  }

  function openHost() {
    $("hostPanel")?.classList.add("open");
    $("hostPanel")?.setAttribute("aria-hidden", "false");
    $("panelBackdrop")?.classList.add("visible");
  }

  function closeHost() {
    $("hostPanel")?.classList.remove("open");
    $("hostPanel")?.setAttribute("aria-hidden", "true");
    $("panelBackdrop")?.classList.remove("visible");
  }

  function finishGame() {
    stopTimer();
    showScreen("finalScreen");

    const correct = QUESTIONS.filter((q, i) =>
      revealed[i] && selected[i] === q.correct
    ).length;

    const percent = Math.round(correct / QUESTIONS.length * 100);

    if ($("finalScore")) $("finalScore").textContent = points;
    if ($("finalPercent")) $("finalPercent").textContent = percent + "%";
    if ($("finalCorrect")) {
      $("finalCorrect").textContent = `${correct} / ${QUESTIONS.length}`;
    }

    let rank = ["🎄", "Новогодний новичок", "Праздничная интуиция только просыпается!"];

    if (percent >= 90) {
      rank = ["🏆", "Легенда Нового года", "Вы официально повелитель праздничного хаоса!"];
    } else if (percent >= 70) {
      rank = ["🥇", "Мастер беспредела", "Ваш уровень новогодней мудрости впечатляет!"];
    } else if (percent >= 40) {
      rank = ["🎅", "Почётный снеговик", "Вы уверенно держитесь на праздничном льду!"];
    }

    if ($("rankIcon")) $("rankIcon").textContent = rank[0];
    if ($("rankTitle")) $("rankTitle").textContent = rank[1];
    if ($("rankText")) $("rankText").textContent = rank[2];

    confettiBurst();
  }

  function confettiBurst() {
    const layer = $("snow");
    if (!layer) return;
    for (let i = 0; i < 35; i++) {
      const item = document.createElement("span");
      item.textContent = ["✦", "❄", "🎉", "✨"][i % 4];
      item.style.position = "fixed";
      item.style.left = Math.random() * 100 + "vw";
      item.style.top = "-30px";
      item.style.fontSize = 16 + Math.random() * 18 + "px";
      item.style.zIndex = "9999";
      item.style.pointerEvents = "none";
      item.style.transition = "transform 3s linear, opacity 3s";
      layer.appendChild(item);
      requestAnimationFrame(() => {
        item.style.transform = `translateY(110vh) rotate(${Math.random() * 500}deg)`;
        item.style.opacity = "0";
      });
      setTimeout(() => item.remove(), 3200);
    }
  }

  function startGame() {
    current = 0;
    points = 0;
    selected = {};
    revealed = {};
    paused = false;
    $("pauseOverlay")?.setAttribute("hidden", "");
    closeHost();
    showScreen("gameScreen");
    renderQuestion();
  }

  function restart() {
    startGame();
  }

  function init() {
    alert("Инициализация запущена!");
    bind("startBtn", "click", startGame);
    bind("restartBtn", "click", restart);
    bind("newYearBtn", "click", () => {
      showToast("С Новым 2027 годом! 🎄");
      confettiBurst();
    });

    bind("nextBtn", "click", next);
    bind("prevBtn", "click", prev);
    bind("skipBtn", "click", skip);
    bind("pauseBtn", "click", togglePause);
    bind("resumeBtn", "click", togglePause);

    bind("hostToggle", "click", openHost);
    bind("closeHost", "click", closeHost);
    bind("panelBackdrop", "click", closeHost);

    bind("hostPause", "click", togglePause);
    bind("hostReveal", "click", () => revealAnswer(true));
    bind("hostSkip", "click", skip);

    bind("plusPoint", "click", () => {
      points++;
      updateScore();
    });

    bind("minusPoint", "click", () => {
      points = Math.max(0, points - 1);
      updateScore();
    });

    bind("durationInput", "input", event => {
      duration = Number(event.target.value);
      if ($("durationLabel")) {
        $("durationLabel").textContent = duration + " сек.";
      }
      startTimer();
    });

    bind("soundToggle", "click", () => {
      soundOn = !soundOn;
      $("soundToggle").textContent = soundOn ? "🔊" : "🔇";
      if (soundOn) playTone();
    });

    bind("volume", "input", () => {
      if (!soundOn) return;
      playTone(600, 0.05);
    });

    bind("fullscreenBtn", "click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });

    bind("resetBtn", "click", () => {
      if (confirm("Сбросить всю игру и начать заново?")) startGame();
    });

    bind("brand", "click", event => {
      event.preventDefault();
      stopTimer();
      closeHost();
      showScreen("introScreen");
    });

    bind("hostToggle", "keydown", event => {
      if (event.key === "Escape") closeHost();
    });

    document.addEventListener("keydown", event => {
      if (event.target.matches("input")) return;

      if (event.key.toLowerCase() === "h") {
        $("hostPanel")?.classList.contains("open") ? closeHost() : openHost();
      }

      if (event.key === "Escape") closeHost();

      if (!$("gameScreen")?.classList.contains("active")) return;

      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
      if (event.key === " ") {
        event.preventDefault();
        togglePause();
      }

      if (["1", "2", "3", "4"].includes(event.key)) {
        chooseAnswer(Number(event.key) - 1);
      }
    });

    updateScore();
    renderJumpGrid();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

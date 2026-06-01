document.addEventListener('DOMContentLoaded', function() {
  // Массив вопросов
  const questions = [
    {
      q: "Что является главным инструментом инфовойны?",
      a: ["Армия", "Информация", "Техника"],
      correct: 1
    },
    {
      q: "Что такое фейк?",
      a: ["Ложная информация", "Документ", "Аналитика"],
      correct: 0
    },
    {
      q: "Где чаще всего распространяются инфо-атаки?",
      a: ["Газеты", "Соцсети", "Библиотеки"],
      correct: 1
    },
    {
      q: "Что используют для влияния?",
      a: ["Эмоции", "Только факты", "Молчание"],
      correct: 0
    },
    {
      q: "Что такое алгоритм рекомендаций?",
      a: ["Военная стратегия", "Программа отбора контента", "Тип оружия"],
      correct: 1
    },
    {
      q: "Цель инфовойны?",
      a: ["Развлечение", "Изменение мнения", "Обучение"],
      correct: 1
    },
    {
      q: "Что усиливает доверие к фейку?",
      a: ["Повторение", "Тишина", "Случайность"],
      correct: 0
    },
    {
      q: "Что важно для защиты?",
      a: ["Критическое мышление", "Игнорирование", "Страх"],
      correct: 0
    },
    {
      q: "Инфовойны ведутся только государствами?",
      a: ["Нет", "Да", "Иногда"],
      correct: 0
    },
    {
      q: "Что главный ресурс XXI века?",
      a: ["Нефть", "Информация", "Золото"],
      correct: 1
    }
  ];

  // Получение элементов DOM
  const usernameInput = document.getElementById('username');
  const startBtn = document.getElementById('startTestBtn');
  const quizContainer = document.getElementById('quiz');
  const progressBarContainer = document.getElementById('progress-bar-container');
  const progressBar = document.getElementById('progress-bar');
  const submitBtn = document.getElementById('submitBtn');
  const result = document.getElementById('result');

  // Обработчик кнопки "Начать тест"
  startBtn.addEventListener('click', function() {
    const name = usernameInput.value.trim();

    if (!name) {
      alert('Пожалуйста, введите ваше имя!');
      return;
    }

    // Показываем элементы теста
    quizContainer.style.display = 'block';
    progressBarContainer.style.display = 'block';
    submitBtn.style.display = 'inline-block';

    // Скрываем поле ввода и кнопку старта
    usernameInput.style.display = 'none';
    startBtn.style.display = 'none';

    renderQuestions();
  });

  // Функция отрисовки вопросов
  function renderQuestions() {
    questions.forEach((item, i) => {
      const div = document.createElement('div');
      div.className = 'question';

      let html = `<h3>${i + 1}. ${item.q}</h3>`;
      item.a.forEach((ans, index) => {
        html += `<label><input type="radio" name="q${i}" value="${index}"> ${ans}</label><br>`;
      });

      div.innerHTML = html;
      quizContainer.appendChild(div);
    });

    // Добавляем обработчик для прогресс-бара
    quizContainer.addEventListener('change', updateProgress);
  }

  // Обновление прогресс-бара
  function updateProgress() {
    let answered = 0;
    for (let i = 0; i < questions.length; i++) {
      if (document.querySelector(`input[name="q${i}"]:checked`)) answered++;
    }
    progressBar.style.width = `${(answered / questions.length) * 100}%`;
  }

  // Функция завершения теста
  window.submitTest = function() {
    let score = 0;

    questions.forEach((q, i) => {
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      if (selected && parseInt(selected.value) === q.correct) {
        score++;
        selected.parentElement.classList.add('correct');
      } else if (selected) {
        selected.parentElement.classList.add('wrong');
      }
    });

    result.textContent = `Вы набрали ${score}/10.`;

    if (score >= 7) {
      localStorage.setItem('certName', usernameInput.value);
      localStorage.setItem('certScore', score);
      generatePDF(usernameInput.value, score);
    }
  };

  // Генерация PDF
  function generatePDF(name, score) {
    if (typeof window.jspdf === 'undefined') {
      alert('Библиотека jspdf не загружена!');
      return;
    }

    try {
      const doc = new window.jspdf.jsPDF();
      doc.setFontSize(24);
      doc.text('CERTIFICATE', 105, 40, { align: 'center' });
      doc.setFontSize(16);
      doc.text('It is confirmed that', 105, 60, { align: 'center' });
      doc.setFontSize(20);
      doc.text(name, 105, 75, { align: 'center' });
      doc.setFontSize(16);
      doc.text('successfully completed the', 105, 90, { align: 'center' });
      doc.setFontSize(20);
      doc.text('"World Information Wars" course.', 105, 105, { align: 'center' });
      doc.text(`Result: ${score}/10`, 105, 125, { align: 'center' });
      doc.save('certificate.pdf');
      alert('Сертификат сгенерирован! PDF скачан.');
      window.location.href = 'certificate.html';
    } catch (error) {
      console.error('Ошибка при генерации PDF:', error);
      alert('Не удалось сгенерировать сертификат.');
    }
  }
});

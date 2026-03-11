const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
const resetQuiz = document.getElementById('resetQuiz');

if (quizForm && quizResult) {
  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(quizForm);
    const keys = ['q1','q2','q3','q4','q5'];
    let answered = 0;
    let score = 0;

    keys.forEach((key) => {
      const value = formData.get(key);
      if (value !== null) {
        answered += 1;
        score += Number(value);
      }
    });

    if (answered < keys.length) {
      quizResult.classList.remove('hidden');
      quizResult.innerHTML = 'Completează toate întrebările înainte de a vedea scorul.';
      return;
    }

    let message = '';
    if (score === 5) message = 'Excelent! Ai înțeles foarte bine noțiunile de bază.';
    else if (score >= 3) message = 'Foarte bine! Mai repetă puțin relațiile dintre tabele și rolul SGBD.';
    else message = 'Recitește lecțiile și încearcă din nou. Poți reuși ușor la a doua încercare.';

    quizResult.classList.remove('hidden');
    quizResult.innerHTML = `Scorul tău este <strong>${score}/5</strong>. ${message}`;
  });
}

if (resetQuiz && quizForm && quizResult) {
  resetQuiz.addEventListener('click', () => {
    quizForm.reset();
    quizResult.classList.add('hidden');
    quizResult.innerHTML = '';
  });
}

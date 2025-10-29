const gameEl = document.getElementById('game');

const questions = [
  { q: 'Bahasa Jepangnya musim semi?', a: 'haru' },
  { q: 'Bahasa Jepangnya musim panas?', a: 'natsu' },
  { q: 'Bahasa Jepangnya musim gugur?', a: 'aki' },
  { q: 'Bahasa Jepangnya musim dingin?', a: 'fuyu' },
  { q: 'Fuyu wa nan desu ka?', a: 'musim dingin' },
  { q: 'Aki wa nan desu ka?', a: 'musim gugur' },
  { q: 'Apa bahasa Jepangnya empat musim?', a: 'shiki' },
  { q: 'Apa bahasa Jepangnya dua musim?', a: 'kisetsu' },
  { q: 'Natsu to fuyu wa nan desu ka?', a: 'musim panas dan musim dingin' },
  { q: 'Haru wa nan desu ka?', a: 'musim semi' }
];

let hp = 3;
let score = 0;
let level = 0;

function startGame() {
  gameEl.innerHTML = '<h2>Jawab pertanyaan tentang musim dalam bahasa Jepang!</h2>';
  const btn = document.createElement('button');
  btn.textContent = 'Mulai';
  btn.onclick = nextQuestion;
  gameEl.appendChild(btn);
}

function nextQuestion() {
  if (level >= questions.length) return endGame();
  const q = questions[level];
  gameEl.innerHTML = `<h3>${q.q}</h3>
    <input id="answer" placeholder="jawab di sini..." autofocus/>
    <br><button onclick="checkAnswer()">Jawab</button>
    <p>❤️ HP: ${hp} | ⭐ Skor: ${score}</p>`;
}

function checkAnswer() {
  const ans = document.getElementById('answer').value.trim().toLowerCase();
  const correct = questions[level].a.toLowerCase();
  if (ans === correct) {
    score += 10;
    level++;
    nextQuestion();
  } else {
    hp--;
    if (hp <= 0) return endGame();
    level++;
    nextQuestion();
  }
}

function endGame() {
  gameEl.innerHTML = `<h2>Permainan Selesai!</h2>
  <p>Skor akhir: ${score}</p>
  <p>${score >= 70 ? "Hebat! Kamu menguasai musim Jepang!" : "Terus belajar ya!"}</p>`;

  const btn = document.createElement('button');
  btn.textContent = 'Main Lagi';
  btn.onclick = () => location.reload();
  gameEl.appendChild(btn);
}

startGame();

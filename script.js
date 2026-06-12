// ── QUIZ DATA ──
const perguntas = [
  {
    q: "Qual porcentagem do PIB brasileiro é representada pelo agronegócio?",
    opts: ["10%", "26,6%", "45%", "5%"],
    correta: 1,
    exp: "✅ Correto! O agronegócio representa cerca de 26,6% do PIB brasileiro, sendo um dos pilares da economia nacional."
  },
  {
    q: "De onde vem a maior parte da água que abastece as cidades brasileiras?",
    opts: ["Poços artesianos urbanos", "Importação de outros países", "Nascentes e rios protegidos pelo campo", "Desalinização do mar"],
    correta: 2,
    exp: "✅ Isso mesmo! As matas e o campo protegem as nascentes e rios que abastecem 70% das cidades com água limpa."
  },
  {
    q: "Quantas pessoas no mundo são alimentadas pelo agronegócio brasileiro?",
    opts: ["100 milhões", "500 milhões", "1 bilhão", "2 bilhões"],
    correta: 2,
    exp: "✅ Incrível! O Brasil alimenta cerca de 1 bilhão de pessoas ao redor do mundo com seus produtos agrícolas."
  },
  {
    q: "O que a cidade oferece ao campo para aumentar sua produtividade?",
    opts: ["Apenas mão de obra braçal", "Tecnologia, máquinas e pesquisa", "Somente crédito financeiro", "Nada, o campo é autossuficiente"],
    correta: 1,
    exp: "✅ Exato! A cidade desenvolve tratores, defensivos, sementes melhoradas e sistemas digitais que modernizam o campo."
  },
  {
    q: "Qual é o principal problema causado pelo desperdício de alimentos?",
    opts: ["Aumenta o lucro do campo", "Prejuízo ambiental, social e econômico", "Beneficia os supermercados", "Não tem impacto real"],
    correta: 1,
    exp: "✅ Correto! Desperdiçar alimentos desperdiça também água, energia, trabalho e agrava a fome no mundo."
  },
  {
    q: "O que significa consumir produtos locais e da feira?",
    opts: ["Apenas pagar mais caro", "Valorizar o produtor e reduzir impacto ambiental", "Não ter variedade de produtos", "É igual a comprar no supermercado grande"],
    correta: 1,
    exp: "✅ Isso mesmo! Comprar local fortalece o produtor da sua região, reduz emissões de transporte e aquece a economia local."
  }
];

let atual = 0, pontos = 0, respondido = false;

function carregarPergunta() {
  const p = perguntas[atual];
  document.getElementById('qcounter').textContent = `Pergunta ${atual+1} de ${perguntas.length}`;
  document.getElementById('qprogress').style.width = `${(atual/perguntas.length)*100}%`;
  document.getElementById('qquestion').textContent = p.q;
  const opts = document.getElementById('qoptions');
  opts.innerHTML = '';
  p.opts.forEach((op, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = op;
    btn.onclick = () => responder(i);
    opts.appendChild(btn);
  });
  const fb = document.getElementById('qfeedback');
  fb.className = 'quiz-feedback'; fb.textContent = '';
  document.getElementById('quiz-next').style.display = 'none';
  respondido = false;
}

function responder(idx) {
  if (respondido) return;
  respondido = true;
  const p = perguntas[atual];
  const btns = document.querySelectorAll('.quiz-opt');
  btns.forEach(b => b.disabled = true);
  btns[p.correta].classList.add('correct');
  const fb = document.getElementById('qfeedback');
  if (idx === p.correta) {
    pontos++;
    btns[idx].classList.add('correct');
    fb.textContent = p.exp;
    fb.className = 'quiz-feedback show ok';
  } else {
    btns[idx].classList.add('wrong');
    fb.textContent = '❌ Não dessa vez! ' + p.exp;
    fb.className = 'quiz-feedback show no';
  }
  document.getElementById('quiz-next').style.display = 'block';
}

document.getElementById('quiz-next').onclick = () => {
  atual++;
  if (atual < perguntas.length) {
    carregarPergunta();
  } else {
    mostrarResultado();
  }
};

function mostrarResultado() {
  document.getElementById('quiz-game').style.display = 'none';
  const res = document.getElementById('quiz-result');
  res.style.display = 'block';
  document.getElementById('qscore').textContent = `${pontos} / ${perguntas.length}`;
  const msgs = [
    "Continue estudando! O campo e a cidade têm muito a ensinar. 📚",
    "Bom começo! Explore mais sobre essa conexão incrível. 🌱",
    "Muito bem! Você já entende bastante dessa conexão! 🌾",
    "Excelente! Você é um verdadeiro guardião do campo e da cidade! 🏆"
  ];
  const nivel = pontos <= 1 ? 0 : pontos <= 3 ? 1 : pontos <= 5 ? 2 : 3;
  document.getElementById('qmsg').textContent = msgs[nivel];
  document.getElementById('qprogress').style.width = '100%';
}

function restartQuiz() {
  atual = 0; pontos = 0;
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-game').style.display = 'block';
  carregarPergunta();
}

// Nav active highlight
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 80) cur = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#'+cur ? 'var(--verde2)' : '';
  });
});

// Init
window.onload = carregarPergunta;

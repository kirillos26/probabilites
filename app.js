// ==================== UTILITAIRES ====================

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ==================== ÉTAT GLOBAL ====================

let currentSeries  = null; // série sélectionnée
let questions      = [];   // questions mélangées avec options mélangées
let currentIndex   = 0;
let answers        = {};   // { idx: { chosenText, correct } }
let submitted      = {};   // { idx: true }

// ==================== ACCUEIL ====================

function buildWelcome() {
  const grid = document.getElementById('series-grid');
  grid.innerHTML = '';
  ALL_SERIES.forEach(serie => {
    const card = document.createElement('div');
    card.className = 'series-card';
    card.innerHTML = `
      <div class="series-icon">${serie.icon}</div>
      <div class="series-name">${serie.name}</div>
      <div class="series-count">${serie.questions.length} questions</div>
    `;
    card.addEventListener('click', () => startSeries(serie));
    grid.appendChild(card);
  });
}

// ==================== RÉSUMÉ ====================

function buildResume() {
  document.getElementById('resume-content').innerHTML = COURSE_SUMMARY;
}

// ==================== DÉMARRER UNE SÉRIE ====================

function startSeries(serie) {
  currentSeries = serie;
  questions = shuffle(serie.questions).map(q => ({
    ...q,
    options: shuffle(q.options)
  }));
  currentIndex = 0;
  answers  = {};
  submitted = {};

  document.getElementById('series-label').textContent = `${serie.icon} ${serie.name}`;
  document.getElementById('total-q').textContent = questions.length;
  document.getElementById('live-score').textContent = '0';
  document.getElementById('live-total').textContent = '0';

  showScreen('screen-quiz');
  renderQuestion();
}

// ==================== RENDU D'UNE QUESTION ====================

function renderQuestion() {
  const q   = questions[currentIndex];
  const idx = currentIndex;

  document.getElementById('question-number').textContent = `Question ${idx + 1}`;
  document.getElementById('question-text').textContent   = q.text;
  document.getElementById('current-q').textContent       = idx + 1;

  // Barre de progression
  const pct = (idx / questions.length) * 100;
  document.getElementById('progress-bar-fill').style.width = pct + '%';

  // Options
  const panel = document.getElementById('options-panel');
  panel.innerHTML = '';
  const isSubmitted = !!submitted[idx];
  const chosen      = answers[idx]?.chosenText ?? null;

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt.text;
    btn.disabled = isSubmitted;

    if (isSubmitted) {
      if (opt.correct) btn.classList.add('reveal');
      if (opt.text === chosen) btn.classList.add(opt.correct ? 'correct' : 'wrong');
    } else if (opt.text === chosen) {
      btn.classList.add('selected');
    }

    if (!isSubmitted) btn.addEventListener('click', () => selectOption(opt.text));
    panel.appendChild(btn);
  });

  // Boutons navigation
  const btnPrev   = document.getElementById('btn-prev');
  const btnNext   = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');

  btnPrev.disabled   = (idx === 0);
  btnSubmit.disabled = isSubmitted || !answers[idx];

  // Bouton Suivant / Terminer
  if (idx === questions.length - 1 && isSubmitted) {
    btnNext.textContent = 'Terminer →';
    btnNext.disabled    = false;
    btnNext.onclick     = () => endQuiz();
  } else {
    btnNext.textContent = 'Suivant →';
    btnNext.disabled    = (idx === questions.length - 1);
    btnNext.onclick     = null;
  }

  // Verdict
  isSubmitted ? showVerdict(idx) : hideVerdict();

  updateLiveScore();
}

function selectOption(text) {
  const idx = currentIndex;
  if (submitted[idx]) return;
  answers[idx] = { chosenText: text };

  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.textContent === text);
  });
  document.getElementById('btn-submit').disabled = false;
}

// ==================== SOUMISSION ====================

function submitAnswer() {
  const idx = currentIndex;
  if (submitted[idx] || !answers[idx]) return;

  const q          = questions[idx];
  const chosenText = answers[idx].chosenText;
  const correct    = q.options.find(o => o.text === chosenText)?.correct ?? false;

  answers[idx].correct = correct;
  submitted[idx]       = true;

  document.getElementById('btn-submit').disabled = true;

  document.querySelectorAll('.option-btn').forEach(btn => {
    const opt = q.options.find(o => o.text === btn.textContent);
    btn.disabled = true;
    if (opt?.correct) btn.classList.add('reveal');
    if (btn.textContent === chosenText) btn.classList.add(opt?.correct ? 'correct' : 'wrong');
  });

  showVerdict(idx);
  updateLiveScore();

  // Bouton Terminer sur la dernière question
  if (idx === questions.length - 1) {
    const btnNext    = document.getElementById('btn-next');
    btnNext.textContent = 'Terminer →';
    btnNext.disabled    = false;
    btnNext.onclick     = () => endQuiz();
  }
}

// ==================== VERDICT ====================

function showVerdict(idx) {
  const q          = questions[idx];
  const chosenText = answers[idx]?.chosenText;
  const correct    = answers[idx]?.correct;
  const correctOpt = q.options.find(o => o.correct);

  const box    = document.getElementById('verdict-box');
  const header = document.getElementById('verdict-header');
  const body   = document.getElementById('verdict-body');

  box.classList.remove('hidden');

  if (correct) {
    header.className   = 'verdict-header ok';
    header.textContent = '✅ Bonne réponse !';
  } else {
    header.className   = 'verdict-header ko';
    header.textContent = `❌ Mauvaise réponse. La bonne réponse était : « ${correctOpt.text} »`;
  }

  let html = `<p><strong>Pourquoi ?</strong> ${q.explanation}</p>`;

  if (q.wrongExplanations) {
    const wrongKeys = Object.keys(q.wrongExplanations);
    if (wrongKeys.length > 0) {
      html += `<p><strong>Pourquoi les autres propositions sont incorrectes :</strong></p>`;
      wrongKeys.forEach(key => {
        html += `<p>• <em>${key}</em> : ${q.wrongExplanations[key]}</p>`;
      });
    }
  }

  if (q.reference) {
    html += `<div class="ref-block">📖 <strong>Référence :</strong> ${q.reference}</div>`;
  }

  body.innerHTML = html;
}

function hideVerdict() {
  document.getElementById('verdict-box').classList.add('hidden');
}

// ==================== SCORE LIVE ====================

function updateLiveScore() {
  const nbSubmitted = Object.keys(submitted).length;
  const nbCorrect   = Object.values(answers).filter(a => a.correct).length;
  document.getElementById('live-score').textContent = nbCorrect;
  document.getElementById('live-total').textContent = nbSubmitted;
}

// ==================== FIN DE SÉRIE ====================

function endQuiz() {
  const total     = questions.length;
  const nbCorrect = Object.values(answers).filter(a => a.correct).length;
  const nbSkipped = total - Object.keys(answers).length;
  const pct       = Math.round((nbCorrect / total) * 100);

  showScreen('screen-results');
  document.getElementById('result-score-display').textContent = `${nbCorrect} / ${total}`;

  let mention = '', cls = '';
  if (pct >= 90)      { mention = '🏆 Excellent !';       cls = 'mention-excellent'; }
  else if (pct >= 75) { mention = '👍 Bien';              cls = 'mention-bien'; }
  else if (pct >= 60) { mention = '📘 Passable';          cls = 'mention-passable'; }
  else                { mention = '📕 À retravailler';    cls = 'mention-insuffisant'; }

  const mentionEl = document.getElementById('result-mention');
  mentionEl.textContent = mention;
  mentionEl.className   = `result-mention ${cls}`;

  document.getElementById('result-breakdown').innerHTML = `
    <strong>Détail :</strong><br>
    ✅ Bonnes réponses : ${nbCorrect}<br>
    ❌ Mauvaises réponses : ${Object.keys(answers).length - nbCorrect}<br>
    ⏭️ Questions non répondues : ${nbSkipped}<br>
    📊 Score : ${pct} %
  `;

  // Questions ratées
  const wrongIdx = questions
    .map((q, i) => ({ q, i }))
    .filter(({ i }) => answers[i] && !answers[i].correct);

  let wrongHTML = '';
  if (wrongIdx.length === 0) {
    wrongHTML = '<p style="color:var(--vert); font-weight:600;">🎉 Aucune erreur !</p>';
  } else {
    wrongHTML = wrongIdx.map(({ q, i }) => {
      const chosenText  = answers[i]?.chosenText;
      const optionsHTML = q.options.map(opt => `
        <div style="
          padding:10px 14px; margin-bottom:8px; border-radius:8px;
          border:2px solid ${opt.correct ? 'var(--vert)' : (opt.text === chosenText ? 'var(--rouge)' : 'var(--gris-bord)')};
          background:${opt.correct ? '#e8f5e9' : (opt.text === chosenText ? '#ffebee' : 'var(--blanc)')};
          color:${opt.correct ? 'var(--vert)' : (opt.text === chosenText ? 'var(--rouge)' : 'var(--texte)')};
          font-weight:${(opt.correct || opt.text === chosenText) ? '600' : '400'};
        ">${opt.correct ? '✅ ' : (opt.text === chosenText ? '❌ ' : '')}${opt.text}</div>
      `).join('');

      return `
        <div style="background:var(--blanc); border-radius:10px; box-shadow:var(--ombre);
          padding:24px 28px; margin-bottom:20px; border-left:5px solid var(--rouge);">
          <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase;
            color:var(--rouge); margin-bottom:10px;">Question ${i + 1}</div>
          <p style="margin-bottom:16px; line-height:1.7;">${q.text}</p>
          ${optionsHTML}
          <p style="margin-top:12px; font-size:0.9rem; color:var(--texte-doux);">
            <strong>Explication :</strong> ${q.explanation}
          </p>
        </div>
      `;
    }).join('');
  }

  document.getElementById('result-wrong-questions').innerHTML = wrongHTML;
}

// ==================== ÉVÉNEMENTS ====================

document.getElementById('btn-resume').addEventListener('click', () => {
  buildResume();
  showScreen('screen-resume');
});

document.getElementById('btn-back-from-resume').addEventListener('click', () => {
  showScreen('screen-welcome');
});

document.getElementById('btn-submit').addEventListener('click', submitAnswer);

document.getElementById('btn-prev').addEventListener('click', () => {
  if (currentIndex > 0) { currentIndex--; renderQuestion(); }
});

document.getElementById('btn-next').addEventListener('click', () => {
  if (currentIndex < questions.length - 1) { currentIndex++; renderQuestion(); }
});

document.getElementById('btn-restart').addEventListener('click', () => {
  startSeries(currentSeries);
});

document.getElementById('btn-home').addEventListener('click', () => {
  showScreen('screen-welcome');
});

document.getElementById('btn-home-header').addEventListener('click', () => {
  showScreen('screen-welcome');
});

// ==================== INIT ====================

buildWelcome();
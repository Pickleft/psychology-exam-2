/* Research Methods Quiz
   A small single-page quiz. Each file in /data adds one chapter to window.QUIZ_CHAPTERS. */
(function () {
  'use strict';

  const ORDER = ['rm1', 'rm3', 'rm4', 'rm5', 'rm6', 'rm8', 'rm9', 'rm11', 'rm15', 'rm16'];
  const MIXED = 'mixed';
  const STORE_KEY = 'rm-quiz-v1';
  const SHORT_QUIZ = 10;

  const app = document.getElementById('app');
  const live = document.getElementById('live');
  const chapters = [];
  const byId = new Map();
  let store = loadStore();
  let session = null;

  boot();

  /* ---------- start-up ---------- */

  function boot() {
    const registered = Array.isArray(window.QUIZ_CHAPTERS) ? window.QUIZ_CHAPTERS : [];
    registered.forEach(addChapter);
    chapters.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    window.addEventListener('hashchange', route);
    app.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);

    applyTheme();
    route();
  }

  function addChapter(raw) {
    if (!raw || typeof raw.id !== 'string' || !Array.isArray(raw.questions)) return;
    const questions = raw.questions.filter(isQuestion);
    if (!questions.length) return;
    const chapter = {
      id: raw.id,
      label: raw.label || raw.id.toUpperCase(),
      title: raw.title || raw.id,
      questions
    };
    chapters.push(chapter);
    byId.set(chapter.id, chapter);
  }

  function isQuestion(q) {
    return Boolean(q) && typeof q.q === 'string' &&
      Array.isArray(q.choices) && q.choices.length >= 2 && q.choices.every(c => typeof c === 'string') &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length;
  }

  /* ---------- saved progress ---------- */

  function loadStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY));
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (err) {
      // Storage unavailable or unreadable: start with nothing saved.
    }
    return {};
  }

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (err) {
      // Saving is optional; the quiz still works for this visit.
    }
  }

  function stateFor(id) {
    store.chapters = store.chapters || {};
    if (!store.chapters[id]) store.chapters[id] = { best: null, attempts: 0, missed: [] };
    const state = store.chapters[id];
    state.missed = Array.isArray(state.missed) ? state.missed : [];
    return state;
  }

  // 0 means every question in the chapter.
  function quizLength() {
    return store.length === 0 ? 0 : SHORT_QUIZ;
  }

  function trackMissed(item, right) {
    const state = stateFor(item.chapter.id);
    const at = state.missed.indexOf(item.index);
    if (right && at !== -1) state.missed.splice(at, 1);
    if (!right && at === -1) state.missed.push(item.index);
    saveStore();
  }

  /* ---------- theme ---------- */

  function applyTheme() {
    const dark = store.theme ? store.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }

  function toggleTheme() {
    store.theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    saveStore();
    applyTheme();
  }

  /* ---------- building a quiz ---------- */

  // Each item carries its own shuffled copy of the choices.
  function item(chapter, index) {
    const q = chapter.questions[index];
    const order = shuffle(q.choices.map((_, i) => i));
    return {
      chapter,
      index,
      q: q.q,
      why: typeof q.why === 'string' ? q.why : '',
      choices: order.map(i => q.choices[i]),
      correct: order.indexOf(q.answer)
    };
  }

  function chapterPool(chapter, length) {
    const indexes = shuffle(chapter.questions.map((_, i) => i));
    return (length ? indexes.slice(0, length) : indexes).map(i => item(chapter, i));
  }

  // One question per chapter before any chapter appears twice.
  function mixedPool(length) {
    const lanes = shuffle(chapters).map(c => shuffle(c.questions.map((_, i) => item(c, i))));
    const pool = [];
    for (let round = 0; lanes.some(lane => lane.length > round); round++) {
      lanes.forEach(lane => { if (lane.length > round) pool.push(lane[round]); });
    }
    return length ? pool.slice(0, length) : pool;
  }

  function missedPool(chapter) {
    const state = stateFor(chapter.id);
    return shuffle(state.missed.filter(i => i < chapter.questions.length)).map(i => item(chapter, i));
  }

  // A "full" quiz counts towards the best score. Practice on missed questions does not.
  function begin(id, items, full) {
    if (!items.length) {
      location.hash = '#/';
      return;
    }
    session = { id, items, full, pos: 0, right: 0, picked: [] };
    renderQuestion();
  }

  /* ---------- routing ---------- */

  function route() {
    session = null;
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const id = parts[0];

    if (!id) {
      renderHome();
      return;
    }
    if (id === MIXED) {
      begin(MIXED, mixedPool(quizLength()), true);
      return;
    }
    const chapter = byId.get(id);
    if (!chapter) {
      location.hash = '#/';
      return;
    }
    if (parts[1] === 'missed') begin(id, missedPool(chapter), false);
    else begin(id, chapterPool(chapter, quizLength()), true);
  }

  /* ---------- home ---------- */

  function renderHome() {
    document.title = 'Research Methods Quiz';
    if (!chapters.length) {
      app.innerHTML = '<section class="intro"><h1>No question files loaded</h1>' +
        '<p class="lead">The files in the data folder next to this page could not be read. Keep the quiz folder together.</p></section>';
      return;
    }

    const total = chapters.reduce((n, c) => n + c.questions.length, 0);
    const length = quizLength();
    const tried = chapters.filter(c => stateFor(c.id).best).length;

    app.innerHTML =
      '<section class="intro">' +
        '<h1>Quiz yourself on every chapter</h1>' +
        '<p class="lead">' + chapters.length + ' chapters and ' + total + ' questions from your research-methods notes. ' +
          (tried ? 'You have tried ' + tried + ' of them.' : 'Pick a chapter to start.') + '</p>' +
      '</section>' +
      '<div class="toolbar">' +
        '<span class="toolbar-label">Questions per quiz</span>' +
        '<div class="seg" role="group" aria-label="Questions per quiz">' +
          '<button type="button" class="seg-btn' + (length === SHORT_QUIZ ? ' is-active' : '') + '" data-action="length" data-value="' + SHORT_QUIZ + '" aria-pressed="' + (length === SHORT_QUIZ) + '">' + SHORT_QUIZ + '</button>' +
          '<button type="button" class="seg-btn' + (length === 0 ? ' is-active' : '') + '" data-action="length" data-value="0" aria-pressed="' + (length === 0) + '">All</button>' +
        '</div>' +
      '</div>' +
      '<a class="mixed" href="#/' + MIXED + '">' +
        '<div><h2>Mixed quiz</h2><p>' + (length ? length + ' questions' : 'All ' + total + ' questions') + ', drawn from every chapter.</p></div>' +
        '<span class="btn">Start</span>' +
      '</a>' +
      '<h2 class="section-title">Chapters</h2>' +
      '<div class="grid">' + chapters.map(card).join('') + '</div>';
  }

  function card(chapter) {
    const state = stateFor(chapter.id);
    const length = quizLength();
    const shown = Math.min(length || chapter.questions.length, chapter.questions.length);
    const best = state.best;
    const bestPct = best ? Math.round(best.right / best.total * 100) : 0;
    const missed = state.missed.filter(i => i < chapter.questions.length).length;

    return '<article class="card">' +
      '<div class="card-top"><span class="chip">' + esc(chapter.label) + '</span><span class="count">' + chapter.questions.length + ' questions</span></div>' +
      '<h3>' + esc(chapter.title) + '</h3>' +
      '<div class="meter" role="img" aria-label="' + (best ? 'Best score ' + bestPct + ' percent' : 'Not tried yet') + '"><div class="meter-fill" style="width:' + bestPct + '%"></div></div>' +
      '<p class="card-stat">' + (best ? 'Best ' + best.right + ' of ' + best.total + ' (' + bestPct + '%)' : 'Not tried yet') + '</p>' +
      '<div class="card-actions">' +
        '<a class="btn" href="#/' + esc(chapter.id) + '">Start · ' + (length ? shown + ' questions' : 'all ' + shown) + '</a>' +
        (missed ? '<a class="btn-link" href="#/' + esc(chapter.id) + '/missed">Practise ' + missed + ' missed</a>' : '') +
      '</div>' +
    '</article>';
  }

  /* ---------- answering ---------- */

  function renderQuestion() {
    const s = session;
    const it = s.items[s.pos];
    const total = s.items.length;

    document.title = it.chapter.title + ' · Research Methods Quiz';
    app.innerHTML =
      '<div class="quiz-wrap">' +
        '<div class="quiz-head">' +
          '<a class="back" href="#/">Chapters</a>' +
          '<div class="quiz-title">' + tag(it.chapter) + '<span class="name">' + esc(it.chapter.title) + '</span></div>' +
          '<span class="score-live">' + (s.pos + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '<div class="bar"><div class="bar-fill" style="width:' + (s.pos / total * 100) + '%"></div></div>' +
        '<section class="q-card">' +
          '<h2 class="q-text" id="q-text" tabindex="-1">' + esc(it.q) + '</h2>' +
          '<ol class="choices" id="choices">' +
            it.choices.map((c, i) =>
              '<li><button type="button" class="choice" data-action="answer" data-i="' + i + '">' +
                '<span class="key" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(c) + '</span>' +
              '</button></li>').join('') +
          '</ol>' +
        '</section>' +
        '<p class="hint">Press <kbd>1</kbd> to <kbd>' + it.choices.length + '</kbd> to answer, then <kbd>Enter</kbd> to continue</p>' +
      '</div>';

    window.scrollTo(0, 0);
    document.getElementById('q-text').focus({ preventScroll: true });
  }

  function answer(i) {
    const s = session;
    const it = s.items[s.pos];
    if (s.picked.length > s.pos || i < 0 || i >= it.choices.length) return;

    const right = i === it.correct;
    s.picked.push(i);
    if (right) s.right += 1;
    trackMissed(it, right);

    const list = document.getElementById('choices');
    list.classList.add('is-answered');
    list.querySelectorAll('.choice').forEach((btn, n) => {
      btn.disabled = true;
      if (n === it.correct) btn.classList.add('is-correct');
      if (n === i && !right) btn.classList.add('is-wrong');
    });

    const last = s.pos + 1 === s.items.length;
    const panel = document.createElement('div');
    panel.className = 'feedback';
    panel.innerHTML =
      '<div class="verdict ' + (right ? 'is-ok' : 'is-bad') + '">' + (right ? 'Correct' : 'Not quite') + '</div>' +
      (it.why ? '<p class="why">' + esc(it.why) + '</p>' : '') +
      '<div class="feedback-actions"><button type="button" class="btn" data-action="next">' + (last ? 'See results' : 'Next question') + '</button></div>';
    document.querySelector('.q-card').appendChild(panel);
    panel.querySelector('.btn').focus();
    live.textContent = right ? 'Correct.' : 'Not quite. The correct answer is highlighted.';
  }

  function next() {
    const s = session;
    if (!s || s.picked.length <= s.pos) return;
    s.pos += 1;
    if (s.pos >= s.items.length) finish();
    else renderQuestion();
  }

  function onKey(e) {
    if (!session || e.altKey || e.ctrlKey || e.metaKey) return;
    const it = session.items[session.pos];

    if (session.picked.length <= session.pos && /^[1-9]$/.test(e.key)) {
      answer(Number(e.key) - 1);
      e.preventDefault();
      return;
    }
    // Enter or space continues, unless a button already has focus and will handle the key itself.
    if (session.picked.length > session.pos && (e.key === 'Enter' || e.key === ' ')) {
      if (e.target.closest && e.target.closest('button, a')) return;
      next();
      e.preventDefault();
    }
  }

  /* ---------- results ---------- */

  function finish() {
    const s = session;
    const state = stateFor(s.id);
    const score = { right: s.right, total: s.items.length };

    if (s.full) {
      state.attempts = (state.attempts || 0) + 1;
      if (isBetter(score, state.best)) state.best = score;
    }
    saveStore();

    const pct = Math.round(s.right / s.items.length * 100);
    const missed = s.items.filter((it, i) => s.picked[i] !== it.correct);
    const circumference = 2 * Math.PI * 52;
    const bestLine = state.best
      ? '<p class="best">Best for ' + (s.id === MIXED ? 'the mixed quiz' : 'this chapter') + ': ' +
          state.best.right + ' of ' + state.best.total + ' (' + Math.round(state.best.right / state.best.total * 100) + '%)</p>'
      : '';

    document.title = 'Your result · Research Methods Quiz';
    app.innerHTML =
      '<div class="quiz-wrap">' +
        '<div class="result">' +
          '<div class="ring-wrap">' +
            '<svg class="ring" viewBox="0 0 120 120" aria-hidden="true">' +
              '<circle class="ring-track" cx="60" cy="60" r="52"></circle>' +
              '<circle class="ring-fill" id="ring-fill" cx="60" cy="60" r="52" stroke-dasharray="0 ' + circumference + '"></circle>' +
            '</svg>' +
            '<div class="ring-label">' + pct + '%</div>' +
          '</div>' +
          '<h2>' + s.right + ' of ' + s.items.length + ' correct</h2>' +
          '<p class="msg">' + message(pct) + '</p>' +
          bestLine +
          '<div class="result-actions">' +
            '<button type="button" class="btn" data-action="new-quiz">New quiz</button>' +
            (missed.length ? '<button type="button" class="btn btn-ghost" data-action="retry-missed">Retry the ' + missed.length + ' missed</button>' : '') +
            '<a class="btn btn-ghost" href="#/">All chapters</a>' +
          '</div>' +
        '</div>' +
        review(missed, s) +
      '</div>';

    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      const ring = document.getElementById('ring-fill');
      ring.setAttribute('stroke-dasharray', (circumference * pct / 100) + ' ' + circumference);
      app.focus({ preventScroll: true });
    });
  }

  function review(missed, s) {
    if (!missed.length) {
      return '<section class="review"><h3>Nothing to review</h3><p class="review-why">You answered every question correctly.</p></section>';
    }
    return '<section class="review"><h3>Review ' + missed.length + (missed.length === 1 ? ' question' : ' questions') + '</h3>' +
      s.items.map((it, i) => s.picked[i] === it.correct ? '' :
        '<article class="review-item">' +
          '<div class="src">' + tag(it.chapter) + '<span>' + esc(it.chapter.title) + '</span></div>' +
          '<p class="rq">' + esc(it.q) + '</p>' +
          '<div class="ans is-wrong"><span class="tag">Your answer:</span>' + esc(it.choices[s.picked[i]]) + '</div>' +
          '<div class="ans is-right"><span class="tag">Correct answer:</span>' + esc(it.choices[it.correct]) + '</div>' +
          (it.why ? '<p class="review-why">' + esc(it.why) + '</p>' : '') +
        '</article>').join('') +
      '</section>';
  }

  function isBetter(score, best) {
    if (!best) return true;
    const a = score.right / score.total;
    const b = best.right / best.total;
    return a > b || (a === b && score.total > best.total);
  }

  function message(pct) {
    if (pct === 100) return 'Perfect. You know this chapter.';
    if (pct >= 80) return 'Strong work. A little more practice will close the gaps.';
    if (pct >= 60) return 'Getting there. Read through the questions you missed below.';
    return 'Worth another pass through the notes before you try again.';
  }

  /* ---------- clicks ---------- */

  function onClick(e) {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'answer') answer(Number(target.dataset.i));
    else if (action === 'next') next();
    else if (action === 'length') { store.length = Number(target.dataset.value); saveStore(); renderHome(); }
    else if (action === 'retry-missed') retryMissed();
    else if (action === 'new-quiz') newQuiz();
  }

  function retryMissed() {
    const s = session;
    const missed = s.items.filter((it, i) => s.picked[i] !== it.correct);
    begin(s.id, missed.map(it => item(it.chapter, it.index)), false);
  }

  function newQuiz() {
    const target = '#/' + session.id;
    if (location.hash === target) route();
    else location.hash = target; // Changing the hash starts the quiz through route().
  }

  /* ---------- small helpers ---------- */

  function tag(chapter) {
    return '<span class="chip">' + esc(chapter.label) + '</span>';
  }

  function shuffle(list) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, ch => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }
})();

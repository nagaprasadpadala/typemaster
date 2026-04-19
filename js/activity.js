// ==============================================
// TypeMaster — Activity Engine
// ==============================================

import { KEY_CONTENT, WORD_POOLS } from './curriculum.js';
import { state, stopAllIntervals, showToast } from './state.js';
import { renderKeyboard, highlightKeyboard, getFingerHint } from './keyboard.js';
import { goTopics, showScreen } from './navigation.js';

const BADGE_CLASS = {
  'Block Letters': 'badge-bl', 'Falling Letter': 'badge-fl',
  'Game': 'badge-game', 'Standard': 'badge-std', 'Assessment': 'badge-assess'
};

// -------------------------------------------------------
// Entry point — called from navigation
// -------------------------------------------------------
export function startActivity() {
  stopAllIntervals();
  document.removeEventListener('keydown', onBlockKeydown);
  document.getElementById('resultOverlay').classList.remove('show');
  document.getElementById('liveWpm').textContent = '0';
  document.getElementById('liveAcc').textContent = '100';

  const topic = state.currentTopic;
  document.getElementById('activityLesson').textContent = state.currentLesson.name;
  document.getElementById('activityTopic').textContent  = topic.name;

  const bc = BADGE_CLASS[topic.type] || 'badge-std';
  document.getElementById('activityBadge').innerHTML =
    `<div class="topic-type-badge ${bc}">${topic.type}</div>`;

  const body = document.getElementById('activityBody');
  state.activityState = { correct: 0, wrong: 0, total: 0, startTime: null };

  if      (topic.type === 'Block Letters')  renderBlockLetters(body);
  else if (topic.type === 'Falling Letter') renderFallingLetters(body);
  else if (topic.type === 'Game')           renderWordGame(body);
  else if (topic.type === 'Assessment')     renderAssessment(body);
  else                                      renderStandard(body);
}

// -------------------------------------------------------
// Standard Typing
// -------------------------------------------------------
function renderStandard(body) {
  const text = getTypingText();
  state.activityState.text   = text;
  state.activityState.typed  = '';
  state.activityState.correct = 0;
  state.activityState.wrong   = 0;

  body.innerHTML = `
    <div class="typing-area">
      <div class="typing-prompt" id="typingPrompt">${renderChars(text, '')}</div>
      <input class="typing-input" id="typingInput"
             autocomplete="off" autocorrect="off" spellcheck="false"
             placeholder="Start typing…" autofocus/>
      ${renderKeyboard([])}
    </div>`;

  document.getElementById('typingInput').addEventListener('input', onStandardInput);
  document.getElementById('typingInput').focus();
}

function onStandardInput(e) {
  const typed = e.target.value;
  const text  = state.activityState.text;

  if (!state.activityState.startTime && typed.length > 0) {
    state.activityState.startTime = Date.now();
    startWpmTimer();
  }

  let correct = 0, wrong = 0;
  for (let i = 0; i < typed.length; i++) {
    typed[i] === text[i] ? correct++ : wrong++;
  }
  state.activityState.correct = correct;
  state.activityState.wrong   = wrong;

  document.getElementById('typingPrompt').innerHTML = renderChars(text, typed);
  updateLiveStats();
  if (typed.length >= text.length) finishActivity();
}

function renderChars(text, typed) {
  let html = '';
  for (let i = 0; i < text.length; i++) {
    let cls = 'pending';
    if (i < typed.length)  cls = typed[i] === text[i] ? 'correct' : 'incorrect';
    if (i === typed.length) cls += ' cursor';
    const ch = text[i] === ' ' ? '&nbsp;' : text[i];
    html += `<span class="char ${cls}">${ch}</span>`;
  }
  return html;
}

function getTypingText() {
  const lesson = state.currentLesson.name;
  if (KEY_CONTENT[lesson]) {
    return KEY_CONTENT[lesson].words.slice(0, 8).join(' ');
  }
  const pool = (lesson.includes('Sentence') || lesson.includes('Paragraph'))
    ? WORD_POOLS.sentences
    : (lesson.includes('Advanced') || lesson.includes('Speed') || lesson.includes('Accuracy'))
    ? WORD_POOLS.advanced
    : WORD_POOLS.common;
  return [...pool].sort(() => Math.random() - 0.5).slice(0, 12).join(' ');
}

// -------------------------------------------------------
// Block Letters
// -------------------------------------------------------
function renderBlockLetters(body) {
  const lesson = state.currentLesson.name;
  let keys = KEY_CONTENT[lesson] ? KEY_CONTENT[lesson].keys : ['j','f','d','k','s','l'];

  const TARGET = 20;
  const sequence = Array.from({ length: TARGET }, () => keys[Math.floor(Math.random() * keys.length)]);

  Object.assign(state.activityState, { keys, sequence, currentIdx: 0, score: 0, total: TARGET, startTime: null });

  body.innerHTML = `
    <div class="block-letters-game">
      <div class="block-instruction">Press the highlighted key</div>
      <div class="block-display" id="blockDisplay"></div>
      <div class="block-finger-hint" id="fingerHint"></div>
      <div style="font-family:var(--font-mono);font-size:13px;color:var(--text-muted)">
        Score: <span id="blScore">0</span> / ${TARGET}
      </div>
      ${renderKeyboard(keys)}
    </div>`;

  document.addEventListener('keydown', onBlockKeydown);
  updateBlockDisplay();
}

function updateBlockDisplay() {
  const s = state.activityState;
  const display = document.getElementById('blockDisplay');
  if (!display) return;

  const current = s.sequence[s.currentIdx];
  display.innerHTML = s.keys.map(k => `
    <div class="block-letter${k === current ? ' target' : ''}" data-key="${k}">
      ${k === ' ' ? '⎵' : k.toUpperCase()}
    </div>`).join('');

  const hint = document.getElementById('fingerHint');
  if (hint) hint.textContent = getFingerHint(current);
  highlightKeyboard([current]);
}

function onBlockKeydown(e) {
  const s = state.activityState;
  if (!s.sequence || document.querySelector('.screen.active')?.id !== 'activity') return;
  if (state.currentTopic?.type !== 'Block Letters') return;

  if (!s.startTime) { s.startTime = Date.now(); startWpmTimer(); }

  const pressed   = e.key === ' ' ? ' ' : e.key.toLowerCase();
  const expected  = s.sequence[s.currentIdx];
  const display   = document.getElementById('blockDisplay');
  if (!display) return;
  const targetEl  = display.querySelector(`[data-key="${expected}"]`);

  if (pressed === expected) {
    s.score++;
    s.correct++;
    document.getElementById('blScore').textContent = s.score;
    if (targetEl) { targetEl.classList.add('hit'); setTimeout(() => targetEl.classList.remove('hit'), 300); }
    s.currentIdx++;
    updateLiveStats();
    if (s.currentIdx >= s.total) { finishActivity(); return; }
    updateBlockDisplay();
  } else if (e.key.length === 1) {
    s.wrong++;
    if (targetEl) { targetEl.classList.add('miss'); setTimeout(() => targetEl.classList.remove('miss'), 300); }
    updateLiveStats();
  }
}

// -------------------------------------------------------
// Falling Letters
// -------------------------------------------------------
function renderFallingLetters(body) {
  const lesson = state.currentLesson.name;
  const keys = KEY_CONTENT[lesson] ? KEY_CONTENT[lesson].keys : ['j','f','d','k'];
  const TARGET = 15;

  Object.assign(state.activityState, { keys, caught: 0, missed: 0, total: 0, target: TARGET, fallers: [], startTime: Date.now() });

  body.innerHTML = `
    <div class="falling-game">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;
                  font-family:var(--font-mono);font-size:13px;color:var(--text-muted)">
        <span>Catch: <span style="color:var(--accent)" id="flCaught">0</span>/${TARGET}</span>
        <span>Missed: <span style="color:var(--accent2)" id="flMissed">0</span></span>
      </div>
      <div class="falling-field" id="fallingField"></div>
      <div class="falling-input-row">
        <input class="falling-input" id="fallingInput" maxlength="1"
               autocomplete="off" spellcheck="false" placeholder="Type the falling letter"/>
        <div class="falling-score" id="fallingScore">0</div>
      </div>
    </div>`;

  document.getElementById('fallingInput').addEventListener('input', onFallingInput);
  document.getElementById('fallingInput').focus();
  startWpmTimer();
  spawnFallingLetters();
}

function spawnFallingLetters() {
  const s = state.activityState;
  state.fallingInterval = setInterval(() => {
    if (s.total >= s.target * 2) return;
    const field = document.getElementById('fallingField');
    if (!field) { clearInterval(state.fallingInterval); return; }

    const key = s.keys[Math.floor(Math.random() * s.keys.length)];
    const el  = document.createElement('div');
    el.className = 'falling-letter';
    el.textContent = key === ' ' ? '⎵' : key.toUpperCase();
    el.dataset.key = key;
    el.style.left  = (10 + Math.random() * (field.offsetWidth - 70)) + 'px';
    const dur = 2.5 + Math.random() * 2;
    el.style.animation = `fall ${dur}s linear forwards`;
    field.appendChild(el);
    s.fallers.push(el);
    s.total++;

    el.addEventListener('animationend', () => {
      if (!el.classList.contains('caught')) {
        s.missed++;
        el.classList.add('missed');
        const me = document.getElementById('flMissed');
        if (me) me.textContent = s.missed;
        setTimeout(() => el.remove(), 300);
      }
    });
  }, 900);
}

function onFallingInput(e) {
  const val = e.target.value.toLowerCase();
  e.target.value = '';
  if (!val) return;

  const s = state.activityState;
  const match = s.fallers.find(el =>
    !el.classList.contains('caught') &&
    !el.classList.contains('missed') &&
    el.dataset.key === val
  );

  if (match) {
    s.caught++;
    s.correct++;
    match.classList.add('caught');
    setTimeout(() => match.remove(), 200);
    const flC = document.getElementById('flCaught');
    const sc  = document.getElementById('fallingScore');
    if (flC) flC.textContent = s.caught;
    if (sc)  sc.textContent  = s.caught;
    updateLiveStats();
    if (s.caught >= s.target) setTimeout(finishActivity, 300);
  } else {
    s.wrong++;
    updateLiveStats();
  }
}

// -------------------------------------------------------
// Word Game
// -------------------------------------------------------
function renderWordGame(body) {
  const lesson   = state.currentLesson.name;
  const wordPool = KEY_CONTENT[lesson] ? KEY_CONTENT[lesson].words : WORD_POOLS.common.slice(0, 20);
  const TARGET   = 12;

  Object.assign(state.activityState, { wordPool, caught: 0, missed: 0, target: TARGET, fallers: [], startTime: Date.now() });

  body.innerHTML = `
    <div class="word-game">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;
                  font-family:var(--font-mono);font-size:13px;color:var(--text-muted)">
        <span>Words: <span style="color:var(--accent)" id="wgCaught">0</span>/${TARGET}</span>
        <span>Missed: <span style="color:var(--accent2)" id="wgMissed">0</span></span>
      </div>
      <div class="word-game-field" id="wordField"></div>
      <div class="game-input-row">
        <input class="game-input" id="gameInput"
               autocomplete="off" spellcheck="false"
               placeholder="Type the falling word + Enter"/>
      </div>
    </div>`;

  document.getElementById('gameInput').addEventListener('keydown', onGameInput);
  document.getElementById('gameInput').focus();
  startWpmTimer();
  spawnWords();
}

function spawnWords() {
  const s = state.activityState;
  state.gameInterval = setInterval(() => {
    const field = document.getElementById('wordField');
    if (!field) { clearInterval(state.gameInterval); return; }
    if (s.fallers.length > 5) return;

    const word = s.wordPool[Math.floor(Math.random() * s.wordPool.length)];
    const el   = document.createElement('div');
    el.className    = 'falling-word';
    el.textContent  = word;
    el.dataset.word = word;
    el.style.left   = (10 + Math.random() * (field.offsetWidth - 120)) + 'px';
    const dur = 3 + Math.random() * 3;
    el.style.animation = `fall-word ${dur}s linear forwards`;
    field.appendChild(el);
    s.fallers.push(el);

    el.addEventListener('animationend', () => {
      if (!el.classList.contains('typed')) {
        s.missed++;
        el.classList.add('missed-word');
        const me = document.getElementById('wgMissed');
        if (me) me.textContent = s.missed;
        s.fallers = s.fallers.filter(f => f !== el);
        setTimeout(() => el.remove(), 300);
      }
    });
  }, 1400);
}

function onGameInput(e) {
  if (e.key !== 'Enter') return;
  const val = e.target.value.trim().toLowerCase();
  e.target.value = '';
  if (!val) return;

  const s = state.activityState;
  const match = s.fallers.find(el =>
    !el.classList.contains('typed') &&
    !el.classList.contains('missed-word') &&
    el.dataset.word.toLowerCase() === val
  );

  if (match) {
    s.caught++;
    s.correct += val.length;
    match.classList.add('typed');
    setTimeout(() => match.remove(), 200);
    s.fallers = s.fallers.filter(f => f !== match);
    const ce = document.getElementById('wgCaught');
    if (ce) ce.textContent = s.caught;
    updateLiveStats();
    if (s.caught >= s.target) setTimeout(finishActivity, 300);
  } else {
    s.wrong += val.length;
    updateLiveStats();
  }
}

// -------------------------------------------------------
// Assessment
// -------------------------------------------------------
function renderAssessment(body) {
  const texts = WORD_POOLS.sentences;
  const text  = texts[Math.floor(Math.random() * texts.length)];
  Object.assign(state.activityState, { text, typed: '', correct: 0, wrong: 0 });

  body.innerHTML = `
    <div class="typing-area">
      <div style="font-family:var(--font-mono);font-size:11px;color:var(--accent3);
                  text-transform:uppercase;letter-spacing:2px;margin-bottom:16px;text-align:center">
        ⭐ Assessment — Type accurately!
      </div>
      <div class="typing-prompt" id="typingPrompt">${renderChars(text, '')}</div>
      <input class="typing-input" id="typingInput"
             autocomplete="off" autocorrect="off" spellcheck="false"
             placeholder="Start typing the sentence…" autofocus/>
    </div>`;

  document.getElementById('typingInput').addEventListener('input', onStandardInput);
  document.getElementById('typingInput').focus();
}

// -------------------------------------------------------
// WPM / Accuracy
// -------------------------------------------------------
function startWpmTimer() {
  clearInterval(state.wpmInterval);
  state.wpmInterval = setInterval(updateLiveStats, 1000);
}

function updateLiveStats() {
  const s = state.activityState;
  if (!s.startTime) return;
  const elapsed = (Date.now() - s.startTime) / 60000;
  if (elapsed <= 0) return;

  const correct = s.correct || 0;
  const wrong   = s.wrong   || 0;
  const total   = correct + wrong;
  const wpm = Math.round((correct / 5) / Math.max(elapsed, 0.01));
  const acc = total > 0 ? Math.round((correct / total) * 100) : 100;

  document.getElementById('liveWpm').textContent = Math.min(wpm, 999);
  document.getElementById('liveAcc').textContent = acc;
}

// -------------------------------------------------------
// Finish / Retry / Next
// -------------------------------------------------------
function finishActivity() {
  stopAllIntervals();
  document.removeEventListener('keydown', onBlockKeydown);

  const s       = state.activityState;
  const elapsed = s.startTime ? (Date.now() - s.startTime) / 1000 : 0;
  const correct = s.correct || 0;
  const wrong   = s.wrong   || 0;
  const total   = correct + wrong;
  const wpm     = elapsed > 0 ? Math.round((correct / 5) / (elapsed / 60)) : 0;
  const acc     = total > 0   ? Math.round((correct / total) * 100)        : 100;
  const mins    = Math.floor(elapsed / 60);
  const secs    = Math.round(elapsed % 60);

  document.getElementById('reWpm').textContent  = wpm;
  document.getElementById('reAcc').textContent  = acc + '%';
  document.getElementById('reTime').textContent = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

  const good = acc >= 90;
  document.getElementById('resultIcon').textContent  = good ? '🎉' : '💪';
  document.getElementById('resultTitle').textContent = good ? 'Great job!' : 'Keep going!';
  document.getElementById('resultSub').textContent   = good
    ? `${state.currentTopic.name} complete!`
    : `Accuracy ${acc}% — try again for better results`;

  document.getElementById('resultOverlay').classList.add('show');
}

export function retryActivity() {
  document.getElementById('resultOverlay').classList.remove('show');
  setTimeout(startActivity, 100);
}

export function nextActivity() {
  document.getElementById('resultOverlay').classList.remove('show');
  const topics = state.currentLesson.topics;
  if (state.currentTopicIdx + 1 < topics.length) {
    state.currentTopicIdx++;
    state.currentTopic = topics[state.currentTopicIdx];
    setTimeout(startActivity, 100);
  } else {
    showToast('🎓 Lesson complete!');
    setTimeout(goTopics, 400);
  }
}

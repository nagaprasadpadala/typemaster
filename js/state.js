// ==============================================
// TypeMaster — Shared Application State
// ==============================================

export const state = {
  currentLevel:    null,
  currentLesson:   null,
  currentTopicIdx: 0,
  currentTopic:    null,
  activityState:   {},
  fallingInterval: null,
  gameInterval:    null,
  wpmInterval:     null,
};

export function stopAllIntervals() {
  clearInterval(state.fallingInterval);
  clearInterval(state.gameInterval);
  clearInterval(state.wpmInterval);
  state.fallingInterval = null;
  state.gameInterval    = null;
  state.wpmInterval     = null;
}

export function getCurrentScreen() {
  const active = document.querySelector('.screen.active');
  return active ? active.id : '';
}

export function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

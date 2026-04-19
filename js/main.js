// ==============================================
// TypeMaster — App Entry Point (main.js)
// ==============================================

import { openLevel, openLesson, startActivityAt, goHome, goLessons, goTopics } from './navigation.js';
import { retryActivity, nextActivity } from './activity.js';
import { getCurrentScreen } from './state.js';

// ---- Expose functions globally for onclick handlers in HTML ----
// (ES modules don't expose to window automatically)
window.__nav = { openLevel, openLesson, startActivityAt, goHome, goLessons, goTopics };
window.__act = { retryActivity, nextActivity };

// Prevent spacebar scroll outside activity
document.addEventListener('keydown', e => {
  if (e.key === ' ' && getCurrentScreen() !== 'activity') e.preventDefault();
});

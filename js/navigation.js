// ==============================================
// TypeMaster — Navigation & Screen Rendering
// ==============================================

import { CURRICULUM }      from './curriculum.js';
import { state, stopAllIntervals } from './state.js';
import { startActivity }   from './activity.js';

export function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

export function goHome() {
  stopAllIntervals();
  showScreen('home');
}

export function goLessons() {
  stopAllIntervals();
  showScreen('lessons');
}

export function goTopics() {
  stopAllIntervals();
  showScreen('topics');
}

// ---- Level → Lessons ----
export function openLevel(level) {
  state.currentLevel = level;
  const data = CURRICULUM[level];
  document.getElementById('lessonsTitle').textContent = level + ' Lessons';

  const BADGE_CLASS = {
    'Block Letters': 'badge-bl', 'Falling Letter': 'badge-fl',
    'Game': 'badge-game', 'Standard': 'badge-std', 'Assessment': 'badge-assess'
  };

  let html = '';
  let lessonNum = 1;
  data.sections.forEach(section => {
    html += `<div class="section-group">
      <div class="section-name">${section.name}</div>`;
    section.lessons.forEach(lesson => {
      const sectionEnc = encodeURIComponent(section.name);
      const lessonEnc  = encodeURIComponent(lesson.name);
      html += `
        <div class="lesson-item"
             onclick="window.__nav.openLesson('${sectionEnc}','${lessonEnc}')">
          <div class="lesson-num">${String(lessonNum).padStart(2,'0')}</div>
          <div class="lesson-name">${lesson.name}</div>
          <div class="lesson-subtopics">${lesson.topics.length} topics</div>
          <div class="lesson-arrow">›</div>
        </div>`;
      lessonNum++;
    });
    html += `</div>`;
  });

  document.getElementById('lessonsBody').innerHTML = html;
  showScreen('lessons');
}

// ---- Lesson → Topics ----
export function openLesson(sectionEncoded, lessonEncoded) {
  const section = decodeURIComponent(sectionEncoded);
  const lessonName = decodeURIComponent(lessonEncoded);
  const data = CURRICULUM[state.currentLevel];

  let lesson = null;
  data.sections.forEach(s => {
    if (s.name === section) s.lessons.forEach(l => { if (l.name === lessonName) lesson = l; });
  });
  if (!lesson) return;

  state.currentLesson = lesson;
  document.getElementById('topicsTitle').textContent = lessonName;

  const BADGE_CLASS = {
    'Block Letters': 'badge-bl', 'Falling Letter': 'badge-fl',
    'Game': 'badge-game', 'Standard': 'badge-std', 'Assessment': 'badge-assess'
  };

  let html = '';
  lesson.topics.forEach((topic, idx) => {
    const bc = BADGE_CLASS[topic.type] || 'badge-std';
    html += `
      <div class="topic-item" onclick="window.__nav.startActivityAt(${idx})">
        <div class="topic-num">${idx + 1}</div>
        <div class="topic-name">${topic.name}</div>
        <div class="topic-type-badge ${bc}">${topic.type}</div>
        <div style="color:var(--text-muted);font-size:16px;margin-left:4px">›</div>
      </div>`;
  });

  document.getElementById('topicsBody').innerHTML = html;
  showScreen('topics');
}

export function startActivityAt(idx) {
  state.currentTopicIdx = idx;
  state.currentTopic    = state.currentLesson.topics[idx];
  startActivity();
  showScreen('activity');
}

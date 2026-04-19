// ==============================================
// TypeMaster — Keyboard Renderer & Finger Hints
// ==============================================

const KB_ROWS = [
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l',';'],
  ['z','x','c','v','b','n','m',',','.'],
  [' ']
];

export function renderKeyboard(highlightKeys = []) {
  let html = '<div class="keyboard-hint">';
  KB_ROWS.forEach(row => {
    html += '<div class="kb-row">';
    row.forEach(key => {
      const hl    = highlightKeys.includes(key) ? ' highlight-key' : '';
      const space = key === ' ' ? ' space-key' : '';
      const label = key === ' ' ? 'SPACE' : key.toUpperCase();
      html += `<div class="kb-key${hl}${space}" data-k="${key}">${label}</div>`;
    });
    html += '</div>';
  });
  html += '</div>';
  return html;
}

export function highlightKeyboard(keys = []) {
  document.querySelectorAll('.kb-key').forEach(el => {
    el.classList.toggle('highlight-key', keys.includes(el.dataset.k));
  });
}

export function getFingerHint(key) {
  const HINTS = {
    'j':'Right index finger', 'f':'Left index finger',
    'k':'Right middle finger','d':'Left middle finger',
    'l':'Right ring finger',  's':'Left ring finger',
    ';':'Right pinky',        'a':'Left pinky',
    'e':'Left middle finger', 'i':'Right middle finger',
    'o':'Right ring finger',  'u':'Right index finger',
    'r':'Left index finger',  't':'Left index finger',
    'y':'Right index finger', 'n':'Right index finger',
    'm':'Right index finger', 'h':'Right index finger',
    'b':'Left index finger',  'v':'Left index finger',
    'c':'Left middle finger', 'g':'Left index finger',
    'p':'Right pinky',        'q':'Left pinky',
    'z':'Left pinky',         'x':'Left ring finger',
    'w':'Left ring finger',   ' ':'Right thumb',
    '.':'Right ring finger',  ',':'Right middle finger',
  };
  return HINTS[key] ? `💡 ${HINTS[key]}` : '';
}

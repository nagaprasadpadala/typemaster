// ==============================================
// TypeMaster — Curriculum Data
// ==============================================

export const KEY_PATTERN = [
  'Block Letters', 'Block Letters', 'Falling Letter', 'Block Letters', 'Block Letters',
  'Game',          'Falling Letter', 'Standard',       'Falling Letter', 'Block Letters',
  'Standard',      'Game',           'Block Letters',   'Standard'
];

export const REVIEW_PATTERN = [
  'Standard', 'Standard', 'Falling Letter', 'Standard', 'Standard', 'Game',
  'Standard', 'Standard', 'Falling Letter', 'Standard', 'Standard', 'Game',
  'Standard', 'Standard', 'Standard',       'Standard', 'Standard', 'Standard', 'Standard'
];

export function buildKeyTopics(lesson, count) {
  const topics = [];
  for (let i = 1; i <= count; i++) {
    topics.push({ name: `${lesson} - ${i}`, type: KEY_PATTERN[i - 1] || 'Standard' });
  }
  return topics;
}

export function buildReviewTopics(lesson, count) {
  const topics = [];
  for (let i = 1; i <= count; i++) {
    topics.push({ name: `${lesson} - ${i}`, type: REVIEW_PATTERN[i - 1] || 'Standard' });
  }
  return topics;
}

export const CURRICULUM = {
  Beginner: {
    color: '#4fc3f7',
    sections: [
      {
        name: 'Getting Started',
        lessons: [
          { id: 1,  name: 'J, F, and Space',   topics: buildKeyTopics('J, F, and Space', 11) },
          { id: 2,  name: 'U, R, and K Keys',  topics: buildKeyTopics('U, R, and K Keys', 14) },
          { id: 3,  name: 'D, E, and I Keys',  topics: buildKeyTopics('D, E, and I Keys', 11) },
          { id: 4,  name: 'C, G, and N Keys',  topics: buildKeyTopics('C, G, and N Keys', 11) },
          { id: 5,  name: 'Beginner Review 1', topics: buildReviewTopics('Beginner Review 1', 10) },
        ]
      },
      {
        name: 'Reaching Out',
        lessons: [
          { id: 6,  name: 'T, S, and L Keys',  topics: buildKeyTopics('T, S, and L Keys', 11) },
          { id: 7,  name: 'O, B, and A Keys',  topics: buildKeyTopics('O, B, and A Keys', 11) },
          { id: 8,  name: 'V, H, and M Keys',  topics: buildKeyTopics('V, H, and M Keys', 11) },
          { id: 9,  name: 'Period and Comma',  topics: buildKeyTopics('Period and Comma', 11) },
          { id: 10, name: 'Beginner Review 2', topics: buildReviewTopics('Beginner Review 2', 10) },
        ]
      },
      {
        name: 'The Home Stretch',
        lessons: [
          { id: 11, name: 'W, X, and ; Keys', topics: buildKeyTopics('W, X, and ; Keys', 11) },
          { id: 12, name: 'Q, Y, and P Keys', topics: buildKeyTopics('Q, Y, and P Keys', 11) },
          { id: 13, name: 'Z and Enter Keys', topics: buildKeyTopics('Z and Enter Keys', 11) },
        ]
      },
      {
        name: 'Wrapping Up',
        lessons: [
          { id: 14, name: 'Beginner Wrap-up',   topics: buildReviewTopics('Beginner Wrap-up', 19) },
          { id: 15, name: 'Beginner Assessment', topics: [{ name: 'Beginner Assessment', type: 'Assessment' }] },
        ]
      }
    ]
  },

  Intermediate: {
    color: '#a78bfa',
    sections: [
      {
        name: 'Common Words',
        lessons: [
          { id: 16, name: 'Common English Words',  topics: buildReviewTopics('Common English Words', 19) },
          { id: 17, name: 'Easy Home Row Words',   topics: buildReviewTopics('Easy Home Row Words', 9) },
          { id: 18, name: 'Easy Top Row Words',    topics: buildReviewTopics('Easy Top Row Words', 10) },
          { id: 19, name: 'Easy Bottom Row Words', topics: buildReviewTopics('Easy Bottom Row Words', 7) },
        ]
      },
      {
        name: 'Shift & Punctuation',
        lessons: [
          { id: 20, name: 'Shift Key and Capitalization', topics: buildReviewTopics('Shift Key and Capitalization', 8) },
          { id: 21, name: 'Basic Punctuation',            topics: buildReviewTopics('Basic Punctuation', 10) },
          { id: 22, name: 'Intermediate Punctuation',     topics: buildReviewTopics('Intermediate Punctuation', 8) },
        ]
      },
      {
        name: 'Sentences & Paragraphs',
        lessons: [
          { id: 23, name: 'Quick Sentences',  topics: buildReviewTopics('Quick Sentences', 15) },
          { id: 24, name: 'Short Paragraphs', topics: buildReviewTopics('Short Paragraphs', 9) },
          { id: 25, name: 'Speed Drills',     topics: buildReviewTopics('Speed Drills', 10) },
        ]
      },
      {
        name: 'Wrapping Up',
        lessons: [
          { id: 26, name: 'Intermediate Wrap-up',   topics: buildReviewTopics('Intermediate Wrap-up', 10) },
          { id: 27, name: 'Intermediate Assessment', topics: [{ name: 'Intermediate Assessment', type: 'Assessment' }] },
        ]
      }
    ]
  },

  Advanced: {
    color: '#fb923c',
    sections: [
      {
        name: 'Skill Building',
        lessons: [
          { id: 28, name: 'Skill Builder',          topics: buildReviewTopics('Skill Builder', 7) },
          { id: 29, name: 'Numbers Letters Numbers', topics: buildReviewTopics('Numbers Letters Numbers', 7) },
          { id: 30, name: 'Accuracy Focus',          topics: buildReviewTopics('Accuracy Focus', 7) },
          { id: 31, name: 'Advanced Symbols',        topics: buildReviewTopics('Advanced Symbols', 7) },
          { id: 32, name: 'Numeric Keypad',          topics: buildReviewTopics('Numeric Keypad', 7) },
        ]
      },
      {
        name: 'Wrapping Up',
        lessons: [
          { id: 33, name: 'Advanced Wrap-up',   topics: [{ name: 'Advanced Wrap-up',   type: 'Assessment' }] },
          { id: 34, name: 'Advanced Assessment', topics: [{ name: 'Advanced Assessment', type: 'Assessment' }] },
        ]
      }
    ]
  }
};

export const KEY_CONTENT = {
  'J, F, and Space':  { keys: ['j','f',' '], words: ['jf','fj','ff','jj','fj','jf','j','f','jfj','fjf'] },
  'U, R, and K Keys': { keys: ['u','r','k'], words: ['fur','ruk','junk','ruff','jerk','run','jury','kurk','lurk','dark'] },
  'D, E, and I Keys': { keys: ['d','e','i'], words: ['die','did','dike','ride','hide','idea','edit','feed','dire','side'] },
  'C, G, and N Keys': { keys: ['c','g','n'], words: ['can','gun','nice','grain','cling','sing','niche','gang','cane','King'] },
  'T, S, and L Keys': { keys: ['t','s','l'], words: ['last','salt','list','still','stall','lets','slat','lost','lit','sets'] },
  'O, B, and A Keys': { keys: ['o','b','a'], words: ['boat','road','bold','bald','load','orb','born','band','oral','old'] },
  'V, H, and M Keys': { keys: ['v','h','m'], words: ['home','have','move','helm','hive','math','venom','ham','vim','hem'] },
  'Period and Comma':  { keys: ['.',','],    words: ['end.','next,','go,','wait.','done.','near,','start.','also,','end,','begin.'] },
  'W, X, and ; Keys': { keys: ['w','x',';'], words: ['wax','box','woe','hex','wow','mix','text','woke','flex','six'] },
  'Q, Y, and P Keys': { keys: ['q','y','p'], words: ['play','type','quip','yes','pay','copy','yell','pure','yap','pique'] },
  'Z and Enter Keys': { keys: ['z'],         words: ['zip','zone','zeal','fizz','zoom','gaze','jazz','size','prize','cozy'] },
};

export const WORD_POOLS = {
  common: [
    'the','be','to','of','and','a','in','that','have','it',
    'for','not','on','with','he','as','you','do','at','this',
    'but','his','by','from','they','we','say','her','she','or',
    'an','will','my','one','all','would','there','their','what','so',
    'up','out','if','about','who','get','which','go','me','when'
  ],
  sentences: [
    'The quick brown fox jumps over the lazy dog.',
    'Pack my box with five dozen liquor jugs.',
    'How vexingly quick daft zebras jump.',
    'The five boxing wizards jump quickly.',
    'Sphinx of black quartz, judge my vow.',
    'Jackdaws love my big sphinx of quartz.',
    'She sells seashells by the seashore.',
    'Peter Piper picked a peck of pickled peppers.',
    'How much wood would a woodchuck chuck.',
    'I scream, you scream, we all scream for ice cream.',
  ],
  advanced: [
    'Accuracy is more important than speed when learning to type.',
    'Practice makes perfect; consistency is key to improvement.',
    'The keyboard is an instrument; learn to play it well.',
    'Touch typing allows you to focus on your thoughts, not your fingers.',
    'Every expert was once a beginner who refused to give up.',
    'Typing speed comes naturally when you stop looking at your hands.',
    'The home row keys are the foundation of efficient typing.',
  ]
};

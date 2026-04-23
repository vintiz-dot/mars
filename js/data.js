/* ============================================================
   DATA.JS — Unit 3 "People" Curriculum Content
   Look 1 (National Geographic Learning) — Grade 1 ESL
   ============================================================ */

window.AppData = {

  /* ── Unit Metadata ── */
  unit: { number: 3, title: 'People', book: 'Look 1' },

  /* ── Student Names (tap-to-select) ── */
  studentNames: [
    { name: 'Peter',       emoji: '🦸' },
    { name: 'Ronaldo',     emoji: '⚽' },
    { name: 'Pikachu',     emoji: '⚡' },
    { name: 'Cinnamoroll', emoji: '☁️' },
    { name: 'Brown',       emoji: '🐻' },
    { name: 'Kaka',        emoji: '🌟' },
    { name: 'Baby 3',      emoji: '👶' },
    { name: 'Capybara',    emoji: '🦫' },
    { name: 'Moon',        emoji: '🌙' }
  ],

  /* Students who get the homework alert */
  homeworkAlertNames: ['Kaka', 'Baby 3', 'Capybara', 'Moon'],

  /* Students who must write 2x */
  doubleWriteNames: ['Moon', 'Pikachu'],

  /* ── Core Vocabulary (Lessons 1 & 3) ── */
  vocabulary: [
    { id: 'boy',       en: 'Boy',       vi: 'Bé trai',       img: 'assets/img/boy.png',       category: 'people' },
    { id: 'girl',      en: 'Girl',      vi: 'Bé gái',        img: 'assets/img/girl.png',      category: 'people' },
    { id: 'man',       en: 'Man',       vi: 'Đàn ông',       img: 'assets/img/man.png',       category: 'people' },
    { id: 'woman',     en: 'Woman',     vi: 'Phụ nữ',        img: 'assets/img/woman.png',     category: 'people' },
    { id: 'classmate', en: 'Classmate', vi: 'Bạn cùng lớp',  img: 'assets/img/classmate.png', category: 'people' },
    { id: 'friend',    en: 'Friend',    vi: 'Bạn bè',        img: 'assets/img/friend.png',    category: 'people' },
    { id: 'student',   en: 'Student',   vi: 'Học sinh',       img: 'assets/img/student.png',   category: 'people' },
    { id: 'teacher',   en: 'Teacher',   vi: 'Giáo viên',      img: 'assets/img/teacher.png',   category: 'people' },
    { id: 'museum',    en: 'Museum',    vi: 'Bảo tàng',       img: 'assets/img/museum.png',    category: 'places' },
    { id: 'dinosaur',  en: 'Dinosaur',  vi: 'Khủng long',     img: 'assets/img/dinosaur.png',  category: 'things' },
    { id: 'trip',      en: 'Trip',      vi: 'Chuyến đi',      img: 'assets/img/trip.png',      category: 'things' }
  ],

  /* ── Phonics (Lesson 6: Letters i, j, k, l) ── */
  phonics: [
    { id: 'insect',    letter: 'Ii', en: 'Insect',    vi: 'Côn trùng',  img: 'assets/img/insect.png' },
    { id: 'jellyfish', letter: 'Jj', en: 'Jellyfish', vi: 'Con sứa',    img: 'assets/img/jellyfish.png' },
    { id: 'kiwi',      letter: 'Kk', en: 'Kiwi',      vi: 'Quả kiwi',   img: 'assets/img/kiwi.png' },
    { id: 'lamp',      letter: 'Ll', en: 'Lamp',      vi: 'Cái đèn',    img: 'assets/img/lamp.png' }
  ],

  /* ── Audio Track Mapping (TR: 37–50) ── */
  audioTracks: {
    'vocab-listen':    'look_sb1_bre_037.mp3',   // L1: Listen and point
    'vocab-repeat':    'look_sb1_bre_038.mp3',   // L1: Listen and repeat
    'grammar1-chant':  'look_sb1_bre_039.mp3',   // L2: Listen and chant
    'grammar1-read':   'look_sb1_bre_040.mp3',   // L2: Listen and read
    'reading-repeat':  'look_sb1_bre_041.mp3',   // L3: Listen and repeat
    'reading-read':    'look_sb1_bre_042.mp3',   // L3: Listen and read
    'grammar2-read':   'look_sb1_bre_043.mp3',   // L4: Listen and read
    'song-read':       'look_sb1_bre_044.mp3',   // L5: Listen and read
    'song-sing1':      'look_sb1_bre_045.mp3',   // L5: Listen and sing
    'song-sing2':      'look_sb1_bre_046.mp3',   // L5: Listen and sing (v2)
    'song-act':        'look_sb1_bre_047.mp3',   // L5: Sing and act
    'phonics-listen':  'look_sb1_bre_048.mp3',   // L6: Listen, point, repeat
    'phonics-chant':   'look_sb1_bre_049.mp3',   // L6: Listen, chant, circle
    'phonics-find':    'look_sb1_bre_050.mp3'    // L6: Listen and find
  },

  /* ── Video Timestamp Segments (seconds) ── */
  videoFile: 'Video - Look 1e.mp4',
  videoSegments: [
    { id: 'seg1', start: 2,  end: 6  },
    { id: 'seg2', start: 8,  end: 12 },
    { id: 'seg3', start: 14, end: 18 },
    { id: 'seg4', start: 20, end: 24 },
    { id: 'seg5', start: 26, end: 30 }
  ],

  /* ── Video Watch & Match ── */
  videoMatch: {
    characters: [
      { id: 'emilia',  name: 'Emilia',  vi: 'Emilia' },
      { id: 'kaitlyn', name: 'Kaitlyn', vi: 'Kaitlyn' },
      { id: 'marcel',  name: 'Marcel',  vi: 'Marcel' }
    ],
    paintings: [
      { id: 'paint1', img: 'assets/img/painting1.png', correctChar: 'emilia'  },
      { id: 'paint2', img: 'assets/img/painting2.png', correctChar: 'kaitlyn' },
      { id: 'paint3', img: 'assets/img/painting3.png', correctChar: 'marcel'  }
    ]
  },

  /* ── Grammar Structures ── */
  grammar: [
    { pattern: "He's a [noun].",                        vi: "Cậu ấy là một [danh từ]." },
    { pattern: "She's a [noun].",                       vi: "Cô ấy là một [danh từ]." },
    { pattern: "Is he a [noun]? Yes, he is.",           vi: "Cậu ấy có phải là …? Vâng." },
    { pattern: "Is she a [noun]? No, she isn't.",       vi: "Cô ấy có phải là …? Không." },
    { pattern: "Who's this? He's/She's my [noun].",     vi: "Đây là ai? Đây là … của tôi." }
  ],

  /* ══════════════════════════════════════════════
     MODULE — ANALYZE (See-Think-Wonder)
     ══════════════════════════════════════════════ */
  analyzeRounds: [
    {
      segmentId: 'seg1',
      prompt: 'What is she doing?',
      promptVi: 'Cô ấy đang làm gì?',
      icons: [
        { id: 'surprised', emoji: '😮', label: 'Surprised', labelVi: 'Ngạc nhiên' },
        { id: 'happy',     emoji: '😊', label: 'Happy',     labelVi: 'Vui vẻ' },
        { id: 'sad',       emoji: '😢', label: 'Sad',       labelVi: 'Buồn' }
      ],
      correct: 'surprised',
      sentence: "She's surprised! She's a student.",
      sentenceVi: "Cô ấy ngạc nhiên! Cô ấy là học sinh."
    },
    {
      segmentId: 'seg2',
      prompt: 'What is he doing?',
      promptVi: 'Cậu ấy đang làm gì?',
      icons: [
        { id: 'painting',  emoji: '🎨', label: 'Painting',  labelVi: 'Vẽ' },
        { id: 'reading',   emoji: '📖', label: 'Reading',   labelVi: 'Đọc sách' },
        { id: 'running',   emoji: '🏃', label: 'Running',   labelVi: 'Chạy' }
      ],
      correct: 'painting',
      sentence: "He's painting. He's a student.",
      sentenceVi: "Cậu ấy đang vẽ. Cậu ấy là học sinh."
    },
    {
      segmentId: 'seg3',
      prompt: 'How is she feeling?',
      promptVi: 'Cô ấy cảm thấy thế nào?',
      icons: [
        { id: 'happy',     emoji: '😊', label: 'Happy',     labelVi: 'Vui vẻ' },
        { id: 'angry',     emoji: '😠', label: 'Angry',     labelVi: 'Tức giận' },
        { id: 'sad',       emoji: '😢', label: 'Sad',       labelVi: 'Buồn' }
      ],
      correct: 'happy',
      sentence: "She's happy! She's my friend.",
      sentenceVi: "Cô ấy vui vẻ! Cô ấy là bạn tôi."
    },
    {
      segmentId: 'seg4',
      prompt: 'What is she doing?',
      promptVi: 'Cô ấy đang làm gì?',
      icons: [
        { id: 'reading',   emoji: '📖', label: 'Reading',   labelVi: 'Đọc sách' },
        { id: 'painting',  emoji: '🎨', label: 'Painting',  labelVi: 'Vẽ' },
        { id: 'singing',   emoji: '🎤', label: 'Singing',   labelVi: 'Hát' }
      ],
      correct: 'reading',
      sentence: "She's reading. She's a teacher.",
      sentenceVi: "Cô ấy đang đọc. Cô ấy là giáo viên."
    },
    {
      segmentId: 'seg5',
      prompt: 'How is she feeling?',
      promptVi: 'Cô ấy cảm thấy thế nào?',
      icons: [
        { id: 'happy',     emoji: '😊', label: 'Happy',     labelVi: 'Vui vẻ' },
        { id: 'surprised', emoji: '😮', label: 'Surprised', labelVi: 'Ngạc nhiên' },
        { id: 'sleepy',    emoji: '😴', label: 'Sleepy',    labelVi: 'Buồn ngủ' }
      ],
      correct: 'happy',
      sentence: "She's happy! She's on a trip.",
      sentenceVi: "Cô ấy vui vẻ! Cô ấy đang đi chơi."
    }
  ],

  /* ══════════════════════════════════════════════
     MODULE — EVALUATE (Spot the Bug)
     ══════════════════════════════════════════════ */
  evaluateRounds: [
    {
      bugSentence: "She's a boy.",
      bugSentenceVi: "(Cô ấy là bé trai.)",
      options: [
        { id: 'opt-a', img: 'assets/img/girl.png', label: "She's a girl.",   labelVi: "Cô ấy là bé gái.",   isCorrect: false },
        { id: 'opt-b', img: 'assets/img/boy.png',  label: "He's a boy.",     labelVi: "Cậu ấy là bé trai.",  isCorrect: true }
      ],
      correction: "He's a boy. ✓",
      correctionVi: "Cậu ấy là bé trai. ✓",
      grammarNote: "He / She"
    },
    {
      bugSentence: "He's a woman.",
      bugSentenceVi: "(Cậu ấy là phụ nữ.)",
      options: [
        { id: 'opt-a', img: 'assets/img/man.png',   label: "He's a man.",     labelVi: "Ông ấy là đàn ông.",   isCorrect: true },
        { id: 'opt-b', img: 'assets/img/woman.png', label: "He's a woman.",   labelVi: "Cậu ấy là phụ nữ.",    isCorrect: false }
      ],
      correction: "He's a man. ✓",
      correctionVi: "Ông ấy là đàn ông. ✓",
      grammarNote: "man / woman"
    },
    {
      bugSentence: "He's a teacher.",
      bugSentenceVi: "(Cậu ấy là giáo viên.)",
      bugContextImg: 'assets/img/teacher.png',
      bugContextHint: 'Look! A woman!',
      bugContextHintVi: 'Nhìn kìa! Phụ nữ!',
      options: [
        { id: 'opt-a', img: 'assets/img/teacher.png',      label: "She's a teacher.",  labelVi: "Cô ấy là giáo viên.",  isCorrect: true },
        { id: 'opt-b', img: 'assets/img/teacher-male.png', label: "He's a teacher.",   labelVi: "Thầy ấy là giáo viên.", isCorrect: false }
      ],
      correction: "She's a teacher. ✓",
      correctionVi: "Cô ấy là giáo viên. ✓",
      grammarNote: "He / She"
    },
    {
      bugSentence: "She's my brother.",
      bugSentenceVi: "(Cô ấy là anh trai tôi.)",
      options: [
        { id: 'opt-a', img: 'assets/img/girl.png', label: "She's my sister.",  labelVi: "Cô ấy là chị tôi.",  isCorrect: true },
        { id: 'opt-b', img: 'assets/img/boy.png',  label: "She's my brother.", labelVi: "Cô ấy là anh tôi.",   isCorrect: false }
      ],
      correction: "She's my sister. ✓",
      correctionVi: "Cô ấy là chị tôi. ✓",
      grammarNote: "She + sister"
    },
    {
      bugSentence: "Is she a teacher? Yes, he is.",
      bugSentenceVi: "(Cô ấy là giáo viên? Vâng, cậu ấy.)",
      options: [
        { id: 'opt-a', img: 'assets/img/teacher.png',      label: "Yes, she is.",   labelVi: "Vâng, cô ấy.",        isCorrect: true },
        { id: 'opt-b', img: 'assets/img/teacher-male.png', label: "Yes, he is.",    labelVi: "Vâng, cậu ấy.",        isCorrect: false }
      ],
      correction: "Is she a teacher? Yes, she is. ✓",
      correctionVi: "Cô ấy là giáo viên? Vâng, cô ấy. ✓",
      grammarNote: "she ↔ she"
    },
    {
      bugSentence: "Who's this? She's my friend.",
      bugSentenceVi: "(Đây là ai? Cô ấy là bạn tôi.)",
      bugContextImg: 'assets/img/boy.png',
      bugContextHint: 'Look! A boy!',
      bugContextHintVi: 'Nhìn kìa! Bé trai!',
      options: [
        { id: 'opt-a', img: 'assets/img/boy.png',  label: "He's my friend.",  labelVi: "Cậu ấy là bạn tôi.",  isCorrect: true },
        { id: 'opt-b', img: 'assets/img/girl.png', label: "She's my friend.", labelVi: "Cô ấy là bạn tôi.",   isCorrect: false }
      ],
      correction: "Who's this? He's my friend. ✓",
      correctionVi: "Đây là ai? Cậu ấy là bạn tôi. ✓",
      grammarNote: "He / She match"
    }
  ],

  /* ══════════════════════════════════════════════
     MODULE — CREATE (Sentence Builder)
     ══════════════════════════════════════════════ */
  createRounds: [
    {
      sceneEmoji: '👦📚',
      sceneLabel: 'A boy with books',
      sceneLabelVi: 'Bé trai với sách',
      targetSentence: ["He's", "a", "student", "."],
      blocks: [
        { word: "He's",    type: 'pronoun' },
        { word: "She's",   type: 'pronoun' },
        { word: "a",       type: 'extra' },
        { word: "student", type: 'noun' },
        { word: "teacher", type: 'noun' },
        { word: ".",       type: 'punct' }
      ]
    },
    {
      sceneEmoji: '👩‍🏫📖',
      sceneLabel: 'A woman reading to children',
      sceneLabelVi: 'Phụ nữ đọc cho trẻ',
      targetSentence: ["She's", "a", "teacher", "."],
      blocks: [
        { word: "She's",   type: 'pronoun' },
        { word: "He's",    type: 'pronoun' },
        { word: "a",       type: 'extra' },
        { word: "teacher", type: 'noun' },
        { word: "boy",     type: 'noun' },
        { word: ".",       type: 'punct' }
      ]
    },
    {
      sceneEmoji: '👧🤝👦',
      sceneLabel: 'A girl and a boy together',
      sceneLabelVi: 'Bé gái và bé trai',
      targetSentence: ["She's", "my", "friend", "."],
      blocks: [
        { word: "She's",    type: 'pronoun' },
        { word: "He's",     type: 'pronoun' },
        { word: "my",       type: 'extra' },
        { word: "a",        type: 'extra' },
        { word: "friend",   type: 'noun' },
        { word: "classmate",type: 'noun' },
        { word: ".",        type: 'punct' }
      ]
    },
    {
      sceneEmoji: '👨🏛️',
      sceneLabel: 'A man at a museum',
      sceneLabelVi: 'Đàn ông ở bảo tàng',
      targetSentence: ["He's", "a", "man", "."],
      blocks: [
        { word: "He's",    type: 'pronoun' },
        { word: "She's",   type: 'pronoun' },
        { word: "a",       type: 'extra' },
        { word: "my",      type: 'extra' },
        { word: "man",     type: 'noun' },
        { word: "woman",   type: 'noun' },
        { word: ".",       type: 'punct' }
      ]
    },
    {
      sceneEmoji: '👧❓',
      sceneLabel: 'Is she a student?',
      sceneLabelVi: 'Cô ấy là học sinh?',
      targetSentence: ["Is", "she", "a", "student", "?"],
      blocks: [
        { word: "Is",      type: 'extra' },
        { word: "she",     type: 'pronoun' },
        { word: "he",      type: 'pronoun' },
        { word: "a",       type: 'extra' },
        { word: "student", type: 'noun' },
        { word: "teacher", type: 'noun' },
        { word: "?",       type: 'punct' },
        { word: ".",       type: 'punct' }
      ]
    },
    {
      sceneEmoji: '👦🎒👋',
      sceneLabel: 'A boy at school waving',
      sceneLabelVi: 'Bé trai ở trường vẫy tay',
      targetSentence: ["He's", "my", "classmate", "."],
      blocks: [
        { word: "He's",     type: 'pronoun' },
        { word: "She's",    type: 'pronoun' },
        { word: "my",       type: 'extra' },
        { word: "a",        type: 'extra' },
        { word: "classmate",type: 'noun' },
        { word: "friend",   type: 'noun' },
        { word: ".",        type: 'punct' },
        { word: "?",        type: 'punct' }
      ]
    }
  ],

  /* ── Sentence Block Color Map ── */
  blockColors: {
    pronoun: { bg: '#E06666', text: '#FFFFFF', label: 'Pronoun' },
    noun:    { bg: '#5B9BD5', text: '#FFFFFF', label: 'Noun' },
    extra:   { bg: '#6AA84F', text: '#FFFFFF', label: 'Extra' },
    punct:   { bg: '#F1C232', text: '#3D3B3B', label: 'Punctuation' }
  },

  /* ══════════════════════════════════════════════
     MODULE — STORY (Scaffolded Story Writing)
     ══════════════════════════════════════════════ */
  storySorting: {
    grownups: {
      label: 'Grown-ups',
      labelVi: 'Người lớn',
      items: ['man', 'woman']
    },
    kids: {
      label: 'Kids',
      labelVi: 'Trẻ em',
      items: ['boy', 'girl']
    },
    completionAudio: 'A man is a grown-up boy! A woman is a grown-up girl!'
  },

  storyBug: {
    bugAudio: 'Hello! I am a classmate.',
    bugAudioVi: 'Xin chào! Tôi là bạn cùng lớp.',
    options: [
      { label: 'I am a student.',  labelVi: 'Tôi là học sinh.',  isCorrect: true },
      { label: 'I am a teacher.',  labelVi: 'Tôi là giáo viên.', isCorrect: false }
    ],
    correctFeedback: 'You are a student! The kids in your class are your classmates.',
    correctFeedbackVi: 'Bạn là học sinh! Các bạn trong lớp là bạn cùng lớp của bạn.'
  },

  storyVenn: {
    zones: [
      { id: 'desk',       label: 'Classmate',                labelVi: 'Bạn cùng lớp',           img: 'assets/img/desk.png' },
      { id: 'both',       label: 'Best Friend in my Class',  labelVi: 'Bạn thân trong lớp',     img: null },
      { id: 'playground', label: 'Friend',                   labelVi: 'Bạn bè',                 img: 'assets/img/playground.png' }
    ]
  },

  storyDrawPrompt: {
    en: "Time to draw in your notebook! Draw your classroom. It doesn't have to be perfect or beautiful—just have fun! Draw your teacher. Draw 7 classmates. Draw a friend. Draw someone who is a classmate AND a friend. Then draw your best friend (bạn thân)!",
    vi: "Hãy vẽ vào vở! Vẽ lớp học. Không cần đẹp — cứ vui là được! Vẽ giáo viên. Vẽ 7 bạn cùng lớp. Vẽ một người bạn. Vẽ người vừa là bạn cùng lớp VÀ bạn bè. Rồi vẽ bạn thân nhất!"
  },

  storySentences: [
    {
      starter: 'My teacher is a',
      options: ['man', 'woman'],
      suffix: '. The name of my teacher is',
      hasNameInput: true
    },
    {
      starter: 'I am a',
      options1: ['boy', 'girl'],
      connector: 'and a',
      options2: ['student', 'teacher'],
      suffix: '.'
    },
    {
      starter: '',
      hasNameInput: true,
      namePrompt: "Friend's name",
      suffix: ' is my classmate.'
    },
    {
      starter: '',
      hasNameInput: true,
      namePrompt: "Friend's name",
      suffix: ' is my classmate AND my friend!, and',
      hasNameInput2: true,
      namePrompt2: "Best friend's name",
      suffix2: ' is my best friend (bạn thân)! This is my class monitor (lớp trưởng), his/her name is',
      hasNameInput3: true,
      namePrompt3: "Monitor's name",
      suffix3: '.'
    }
  ]
};

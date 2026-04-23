/* ============================================================
   VOCAB.JS — Vocabulary Explorer Module
   Multimodal Mapping + Spaced Practice + Vietnamese Fading
   Now with real images + staggered card reveal animation
   ============================================================ */

window.VocabModule = (() => {
  let container = null;
  let mastered = new Set(); // word IDs where Vietnamese has faded
  let quizQueue = [];
  let quizIndex = 0;
  let currentQuizItem = null;
  let mode = 'explore';   // 'explore' | 'quiz' | 'phonics' | 'song' | 'done'
  let correctCount = 0;
  let totalQuizItems = 0;

  function init(el) {
    container = el;
    mastered = new Set();
    mode = 'explore';
    correctCount = 0;
    render();
  }

  function destroy() {
    AudioCtrl.stopAll();
    DragEngine.clearDropZones();
    container = null;
  }

  function getProgress() {
    if (mode === 'done') return 1;
    if (mode === 'quiz') return 0.3 + (quizIndex / Math.max(totalQuizItems, 1)) * 0.4;
    if (mode === 'phonics') return 0.75;
    if (mode === 'song') return 0.9;
    return 0;
  }

  function isComplete() { return mode === 'done'; }

  /* ── Render based on current mode ── */
  function render() {
    if (!container) return;

    switch (mode) {
      case 'explore':   renderExplore(); break;
      case 'quiz':      renderQuiz(); break;
      case 'phonics':   renderPhonics(); break;
      case 'song':      renderSong(); break;
      case 'done':      renderDone(); break;
    }
  }

  /* ── EXPLORE MODE: Animated Vocabulary Cards ── */
  function renderExplore() {
    const vocab = AppData.vocabulary;

    container.innerHTML = `
      <div class="section-header">
        <h1>📖 Words</h1>
        <p class="subtitle">Watch & listen · Tap 🔊 to hear each word</p>
      </div>

      <div class="track-player">
        <button class="audio-btn" id="vocab-track-btn" aria-label="Play vocabulary audio">🔊</button>
        <span class="track-label">Listen and Point (TR: 37)</span>
      </div>

      <div class="vocab-stage mt-md" id="vocab-stage">
        ${vocab.map((w, i) => renderVocabCard(w, i)).join('')}
      </div>

      <button class="start-btn mt-lg vocab-quiz-btn hidden" id="start-quiz-btn">
        <span>Ready to Quiz!</span>
        <span class="btn-icon">🎯</span>
      </button>
    `;

    // Track player
    document.getElementById('vocab-track-btn').addEventListener('click', () => {
      AudioCtrl.playTrack('vocab-listen');
    });

    // Individual word audio (delegated)
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.vocab-audio-btn');
      if (btn) {
        e.stopPropagation();
        AudioCtrl.speak(btn.dataset.word);
      }
    });

    // Start quiz button
    document.getElementById('start-quiz-btn').addEventListener('click', () => {
      mode = 'quiz';
      prepareQuiz();
      render();
    });

    // Animate cards in one by one
    animateCardsIn(vocab.length);
  }

  function renderVocabCard(w, index) {
    const fadedClass = mastered.has(w.id) ? 'faded' : '';
    return `
      <div class="vocab-card card-enter" data-vocab="${w.id}" data-index="${index}"
           style="animation-delay: ${index * 350}ms;">
        <img class="card-img" src="${w.img}" alt="${w.en}" loading="eager">
        <span class="card-word">${w.en}</span>
        <span class="card-vi ${fadedClass}">${w.vi}</span>
        <button class="audio-btn vocab-audio-btn" data-word="${w.en}" aria-label="Listen to ${w.en}">
          🔊
        </button>
      </div>
    `;
  }

  function animateCardsIn(totalCards) {
    // After all cards have animated in, show the quiz button
    const totalDelay = totalCards * 350 + 600; // last card delay + animation duration
    setTimeout(() => {
      const quizBtn = document.getElementById('start-quiz-btn');
      if (quizBtn) {
        quizBtn.classList.remove('hidden');
        quizBtn.classList.add('animate-success');
      }
    }, totalDelay);

    // Auto-speak each word as its card appears
    AppData.vocabulary.forEach((w, i) => {
      setTimeout(() => {
        AudioCtrl.speak(w.en, 'en-US', 0.9);
      }, i * 350 + 200); // slight offset after card appears
    });
  }

  /* ── QUIZ MODE: Audio → Match Image ── */
  function prepareQuiz() {
    const vocab = [...AppData.vocabulary];
    // Shuffle
    for (let i = vocab.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [vocab[i], vocab[j]] = [vocab[j], vocab[i]];
    }
    quizQueue = vocab;
    quizIndex = 0;
    totalQuizItems = vocab.length;
  }

  function renderQuiz() {
    if (quizIndex >= quizQueue.length) {
      mode = 'phonics';
      render();
      return;
    }

    currentQuizItem = quizQueue[quizIndex];
    const distractors = getDistractors(currentQuizItem, 3);
    const options = shuffle([currentQuizItem, ...distractors]);

    container.innerHTML = `
      <div class="section-header">
        <h1>🎯 Listen & Match</h1>
        <p class="subtitle">Tap the picture you hear!</p>
      </div>

      <div class="round-counter">
        <div class="round-dots">
          ${quizQueue.map((_, i) => `
            <span class="round-dot ${i < quizIndex ? 'done' : ''} ${i === quizIndex ? 'current' : ''}"></span>
          `).join('')}
        </div>
      </div>

      <button class="audio-btn mt-md" id="quiz-audio-btn" aria-label="Listen again" style="width:80px;height:80px;font-size:2rem;">
        🔊
      </button>

      <div class="quiz-options mt-md" id="quiz-options">
        ${options.map(o => `
          <button class="quiz-option" data-id="${o.id}" id="quiz-opt-${o.id}">
            <img src="${o.img}" alt="${o.en}" class="quiz-option-img">
            <span class="option-label">${o.en}</span>
            <span class="card-vi ${mastered.has(o.id) ? 'faded' : ''}" style="font-size:0.8rem">${o.vi}</span>
          </button>
        `).join('')}
      </div>

      <button class="next-btn mt-md" id="quiz-next-btn">Next →</button>
    `;

    // Auto-play audio
    setTimeout(() => AudioCtrl.speak(currentQuizItem.en), 400);

    // Replay button
    document.getElementById('quiz-audio-btn').addEventListener('click', () => {
      AudioCtrl.speak(currentQuizItem.en);
    });

    // Option clicks
    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => handleQuizAnswer(btn));
    });
  }

  function handleQuizAnswer(btn) {
    const selectedId = btn.dataset.id;
    const isCorrect = selectedId === currentQuizItem.id;

    // Disable all options
    document.querySelectorAll('.quiz-option').forEach(b => {
      b.style.pointerEvents = 'none';
    });

    if (isCorrect) {
      btn.classList.add('correct');
      Feedback.success(btn);
      correctCount++;

      // Fade Vietnamese for mastered word
      if (!mastered.has(currentQuizItem.id)) {
        mastered.add(currentQuizItem.id);
        fadeVietnamese(currentQuizItem.id);
      }

      // Show next button
      const nextBtn = document.getElementById('quiz-next-btn');
      nextBtn.classList.add('visible');
      nextBtn.addEventListener('click', () => {
        quizIndex++;
        render();
      });
    } else {
      btn.classList.add('incorrect');
      Feedback.retry(btn);

      // Re-add current item later in the queue for spaced repetition
      quizQueue.push(currentQuizItem);
      totalQuizItems++;

      // Reveal correct and re-enable after delay
      setTimeout(() => {
        const correctBtn = document.querySelector(`[data-id="${currentQuizItem.id}"]`);
        if (correctBtn) correctBtn.classList.add('correct');

        // Re-read the word
        AudioCtrl.speak(currentQuizItem.en);

        setTimeout(() => {
          quizIndex++;
          render();
        }, 1500);
      }, 800);
    }
  }

  /* ── PHONICS MODE ── */
  function renderPhonics() {
    const phonics = AppData.phonics;
    let tappedWords = new Set();

    container.innerHTML = `
      <div class="section-header">
        <h1>🔤 Phonics</h1>
        <p class="subtitle">Listen to all the words to unlock the next section!</p>
      </div>

      <div class="track-player">
        <button class="audio-btn" id="phonics-track-btn" aria-label="Play phonics audio">🔊</button>
        <span class="track-label">Listen and Repeat (TR: 48)</span>
      </div>

      <div class="vocab-stage mt-md">
        ${phonics.map((p, i) => `
          <div class="vocab-card card-enter" data-vocab="${p.id}" style="animation-delay: ${i * 400}ms;">
            <span class="phonics-letter">${p.letter}</span>
            <img class="card-img card-img-sm" src="${p.img}" alt="${p.en}" loading="eager">
            <span class="card-word">${p.en}</span>
            <span class="card-vi">${p.vi}</span>
            <button class="audio-btn vocab-audio-btn" data-word="${p.en}" aria-label="Listen to ${p.en}" style="width:52px;height:52px;font-size:1.2rem;">
              🔊
            </button>
          </div>
        `).join('')}
      </div>

      <button class="start-btn mt-lg hidden" id="phonics-next-btn">
        <span>Sing a Song! 🎵</span>
      </button>
    `;

    document.getElementById('phonics-track-btn').addEventListener('click', () => {
      AudioCtrl.playTrack('phonics-listen');
    });

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.vocab-audio-btn');
      if (btn) {
        e.stopPropagation();
        AudioCtrl.speak(btn.dataset.word);
        
        // Track interacted words
        if (mode === 'phonics') {
          tappedWords.add(btn.dataset.word);
          btn.style.boxShadow = 'var(--shadow-glow-success)';
          btn.style.borderColor = 'var(--color-success)';
          
          if (tappedWords.size >= phonics.length) {
            const nextBtn = document.getElementById('phonics-next-btn');
            if (nextBtn && nextBtn.classList.contains('hidden')) {
              nextBtn.classList.remove('hidden');
              nextBtn.classList.add('animate-success');
              Feedback.success(nextBtn);
            }
          }
        }
      }
    });

    document.getElementById('phonics-next-btn').addEventListener('click', () => {
      mode = 'song';
      render();
    });
  }

  /* ── SONG MODE ── */
  function renderSong() {
    container.innerHTML = `
      <div class="section-header">
        <h1>🎵 Song Time!</h1>
        <p class="subtitle">Friends, Friends, Friends!</p>
      </div>

      <div class="song-section">
        <div class="song-card">
          <span class="song-title">🎶 Friends, Friends, Friends! 🎶</span>
          <div class="song-lyrics">
            <p><em>Chorus:</em></p>
            <p><strong>Friends, friends, friends!</strong></p>
            <br>
            <p>This is Jack. He's my friend.</p>
            <p>He's my classmate, too.</p>
            <p>Is he your brother?</p>
            <p>No, he isn't.</p>
            <p>He's my friend and classmate, too.</p>
            <br>
            <p><em>Chorus</em></p>
            <br>
            <p>This is Lily. She's my sister.</p>
            <p>She's my best friend, too.</p>
            <p>Is she your classmate?</p>
            <p>No, she isn't.</p>
            <p>She's my sister and best friend, too.</p>
            <br>
            <p><em>Chorus</em></p>
          </div>
          <div class="song-controls">
            <button class="audio-btn" id="song-play-btn" aria-label="Play song">🎵</button>
            <button class="audio-btn" id="song-sing-btn" aria-label="Sing along" style="background:linear-gradient(135deg, var(--color-plum), #8B6DAA);">🎤</button>
          </div>
        </div>
      </div>

      <button class="start-btn mt-lg" id="vocab-done-btn">
        <span>Words Complete!</span>
        <span class="btn-icon">✅</span>
      </button>
    `;

    document.getElementById('song-play-btn').addEventListener('click', () => {
      AudioCtrl.playTrack('song-read');
    });

    document.getElementById('song-sing-btn').addEventListener('click', () => {
      AudioCtrl.playTrack('song-sing1');
    });

    document.getElementById('vocab-done-btn').addEventListener('click', () => {
      mode = 'done';
      Feedback.showOverlay('Great job! 🌟');
      Feedback.celebration();
      setTimeout(() => {
        render();
        if (window.AppRouter) window.AppRouter.onModuleComplete('vocab');
      }, 1500);
    });
  }

  /* ── DONE ── */
  function renderDone() {
    container.innerHTML = `
      <div class="section-header" style="margin-top: var(--space-xl);">
        <h1>✅ Words Complete!</h1>
        <p class="subtitle">You learned all the vocabulary. Keep going!</p>
      </div>
    `;
  }

  /* ── Helpers ── */
  function getDistractors(target, count) {
    const pool = AppData.vocabulary.filter(w => w.id !== target.id);
    const shuffled = shuffle([...pool]);
    return shuffled.slice(0, count);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fadeVietnamese(wordId) {
    document.querySelectorAll(`[data-vocab="${wordId}"] .card-vi`).forEach(el => {
      el.classList.add('faded');
    });
  }

  return { init, destroy, getProgress, isComplete };
})();

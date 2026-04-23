/* ============================================================
   EVALUATE.JS — Spot the Bug Module (Bloom's: Evaluate)
   Hear a grammar error → select the picture that fixes it
   Now uses real images instead of emoji
   ============================================================ */

window.EvaluateModule = (() => {
  let container = null;
  let roundIndex = 0;
  let rounds = [];
  let completed = false;
  let mastered = new Set();

  function init(el) {
    container = el;
    rounds = AppData.evaluateRounds;
    roundIndex = 0;
    completed = false;
    mastered = new Set();
    render();
  }

  function destroy() {
    AudioCtrl.stopAll();
    container = null;
  }

  function getProgress() {
    if (completed) return 1;
    return roundIndex / Math.max(rounds.length, 1);
  }

  function isComplete() { return completed; }

  function render() {
    if (!container) return;

    if (roundIndex >= rounds.length) {
      completed = true;
      renderComplete();
      return;
    }

    const round = rounds[roundIndex];

    container.innerHTML = `
      <div class="section-header">
        <h1>🐛 Spot the Bug!</h1>
        <p class="subtitle">Listen to the bug. Tap the picture that fixes it!</p>
      </div>

      <div class="round-counter">
        <div class="round-dots">
          ${rounds.map((_, i) => `
            <span class="round-dot ${i < roundIndex ? 'done' : ''} ${i === roundIndex ? 'current' : ''}"></span>
          `).join('')}
        </div>
      </div>

      <div class="evaluate-container">
        <div class="bug-character" id="bug-character">
          <div class="bug-speech">
            <p class="bug-text">"${round.bugSentence}"</p>
            <p class="bug-text-vi">${round.bugSentenceVi}</p>
          </div>
          <div style="display:flex;align-items:center;gap:var(--space-md);">
            <img src="assets/img/bug-mascot.png" alt="Bug" class="bug-mascot-img" id="bug-emoji">
            <button class="audio-btn" id="bug-audio-btn" aria-label="Listen to the bug" style="width:64px;height:64px;">
              🔊
            </button>
          </div>
        </div>

        ${round.bugContextImg ? `
          <div class="bug-context-card">
            <img src="${round.bugContextImg}" alt="Context" class="bug-context-img">
            <p class="bug-context-hint">${round.bugContextHint}</p>
            <p class="bug-context-hint-vi">${round.bugContextHintVi}</p>
          </div>
        ` : ''}

        <div class="bug-options" id="bug-options">
          ${round.options.map(opt => `
            <button class="bug-option" data-id="${opt.id}" data-correct="${opt.isCorrect}" id="eval-opt-${opt.id}">
              <img src="${opt.img}" alt="${opt.label}" class="option-img">
              <span class="option-text">${opt.label}</span>
              <span class="option-text-vi ${mastered.has(opt.id) ? 'faded' : ''}">${opt.labelVi}</span>
            </button>
          `).join('')}
        </div>

        <div class="correction-banner" id="correction-banner">
          <p class="correction-text">${round.correction}</p>
          <p class="grammar-note">Grammar: ${round.grammarNote}</p>
        </div>

        <button class="next-btn" id="eval-next-btn">Next →</button>
      </div>
    `;

    // Auto-speak the buggy sentence
    setTimeout(() => {
      AudioCtrl.speak(round.bugSentence, 'en-US', 0.8);
    }, 600);

    // Replay button
    document.getElementById('bug-audio-btn').addEventListener('click', () => {
      AudioCtrl.speak(round.bugSentence, 'en-US', 0.8);
    });

    // Option clicks
    document.querySelectorAll('.bug-option').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(btn, round));
    });
  }

  function handleAnswer(btn, round) {
    const isCorrect = btn.dataset.correct === 'true';

    // Disable all options
    document.querySelectorAll('.bug-option').forEach(b => {
      b.style.pointerEvents = 'none';
    });

    if (isCorrect) {
      btn.classList.add('correct');
      Feedback.success(btn);

      // Fade Vietnamese for correct option
      const optId = btn.dataset.id;
      if (!mastered.has(optId)) {
        mastered.add(optId);
      }

      // Squish the bug!
      const bugChar = document.getElementById('bug-character');
      bugChar.classList.add('bug-squished');

      // Show correction banner
      setTimeout(() => {
        const banner = document.getElementById('correction-banner');
        banner.classList.add('visible');

        // Read the correction
        AudioCtrl.speak(round.correction.replace(' ✓', ''), 'en-US', 0.8);
      }, 600);

      // Show next button
      const nextBtn = document.getElementById('eval-next-btn');
      setTimeout(() => {
        nextBtn.classList.add('visible');
        nextBtn.addEventListener('click', () => {
          roundIndex++;
          render();
        });
      }, 1200);

    } else {
      btn.classList.add('incorrect');
      Feedback.retry(btn);

      // Re-enable after delay
      setTimeout(() => {
        btn.classList.remove('incorrect');
        document.querySelectorAll('.bug-option').forEach(b => {
          b.style.pointerEvents = 'auto';
        });
        // Bug mascot shakes
        const bugImg = document.getElementById('bug-emoji');
        bugImg.classList.add('animate-shake');
        setTimeout(() => bugImg.classList.remove('animate-shake'), 600);
      }, 900);
    }
  }

  function renderComplete() {
    Feedback.showOverlay('Bug Hunter! 🐛✨');
    Feedback.celebration();

    container.innerHTML = `
      <div class="section-header" style="margin-top: var(--space-xl);">
        <h1>✅ Bug Hunt Complete!</h1>
        <p class="subtitle">You found all the grammar bugs! One more to go!</p>
      </div>
    `;

    setTimeout(() => {
      if (window.AppRouter) window.AppRouter.onModuleComplete('evaluate');
    }, 1500);
  }

  return { init, destroy, getProgress, isComplete };
})();

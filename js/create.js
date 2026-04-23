/* ============================================================
   CREATE.JS — Sentence Builder Module (Bloom's: Create)
   Drag color-coded word blocks to construct sentences
   ============================================================ */

window.CreateModule = (() => {
  let container = null;
  let roundIndex = 0;
  let rounds = [];
  let completed = false;
  let filledSlots = [];   // Array of { slotIndex, word, type }
  let mastered = new Set();

  function init(el) {
    container = el;
    rounds = AppData.createRounds;
    roundIndex = 0;
    completed = false;
    mastered = new Set();
    render();
  }

  function destroy() {
    AudioCtrl.stopAll();
    DragEngine.clearDropZones();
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

    DragEngine.clearDropZones();
    filledSlots = [];

    const round = rounds[roundIndex];
    const shuffledBlocks = shuffle([...round.blocks]);

    container.innerHTML = `
      <div class="section-header">
        <h1>✏️ Sentence Builder</h1>
        <p class="subtitle">Drag the blocks to make a sentence!</p>
      </div>

      <div class="round-counter">
        <div class="round-dots">
          ${rounds.map((_, i) => `
            <span class="round-dot ${i < roundIndex ? 'done' : ''} ${i === roundIndex ? 'current' : ''}"></span>
          `).join('')}
        </div>
      </div>

      <div class="create-container">
        <div class="scene-card">
          <span class="scene-emoji">${round.sceneEmoji}</span>
          <span class="scene-label">${round.sceneLabel}</span>
          <span class="scene-label-vi ${mastered.has('scene-' + roundIndex) ? 'faded' : ''}">${round.sceneLabelVi}</span>
        </div>

        <div class="block-legend">
          <span class="legend-item">
            <span class="legend-swatch" style="background:var(--block-pronoun)"></span> He/She
          </span>
          <span class="legend-item">
            <span class="legend-swatch" style="background:var(--block-noun)"></span> Noun
          </span>
          <span class="legend-item">
            <span class="legend-swatch" style="background:var(--block-extra)"></span> Extra
          </span>
          <span class="legend-item">
            <span class="legend-swatch" style="background:var(--block-punct)"></span> . ?
          </span>
        </div>

        <div class="sentence-slots" id="sentence-slots">
          ${round.targetSentence.map((_, i) => `
            <div class="sentence-slot" data-slot="${i}" id="slot-${i}">
              <span class="slot-word" style="color:transparent;">_</span>
            </div>
          `).join('')}
        </div>

        <div class="word-blocks" id="word-blocks">
          ${shuffledBlocks.map((b, i) => `
            <div class="word-block" data-type="${b.type}" data-word="${b.word}" id="block-${i}">
              ${b.word}
            </div>
          `).join('')}
        </div>

        <button class="check-btn" id="check-btn">
          <span>Check ✓</span>
        </button>

        <div class="result-sentence" id="create-result">
          <p class="sentence-en"></p>
        </div>

        <button class="next-btn" id="create-next-btn">Next →</button>
      </div>
    `;

    setupDragAndDrop(round);
    setupSlotClicks(round);
  }

  function setupDragAndDrop(round) {
    const slotEls = document.querySelectorAll('.sentence-slot');
    const blockEls = document.querySelectorAll('.word-block');

    // Register drop zones for each slot
    slotEls.forEach((slotEl, i) => {
      DragEngine.makeDropZone(slotEl, {
        hitboxPadding: 25,
        accept: (data) => {
          // Accept if slot is empty
          return !filledSlots.find(f => f.slotIndex === i);
        },
        onDrop: (data, dragEl) => {
          fillSlot(i, data.word, data.type, dragEl, round);
        }
      });
    });

    // Register draggable blocks
    blockEls.forEach(blockEl => {
      DragEngine.makeDraggable(blockEl, {
        word: blockEl.dataset.word,
        type: blockEl.dataset.type
      });
    });
  }

  function setupSlotClicks(round) {
    // Allow clicking filled slots to remove blocks
    document.getElementById('sentence-slots').addEventListener('click', (e) => {
      const slotEl = e.target.closest('.sentence-slot');
      if (!slotEl || !slotEl.classList.contains('filled')) return;

      const slotIndex = parseInt(slotEl.dataset.slot);
      const filled = filledSlots.find(f => f.slotIndex === slotIndex);
      if (!filled) return;

      // Remove from slot
      slotEl.classList.remove('filled');
      slotEl.innerHTML = '<span class="slot-word" style="color:transparent;">_</span>';

      // Re-enable the block
      const blockEl = filled.blockEl;
      if (blockEl) {
        blockEl.classList.remove('used');
        // Re-register as draggable
        DragEngine.makeDraggable(blockEl, {
          word: blockEl.dataset.word,
          type: blockEl.dataset.type
        });
      }

      // Remove from filledSlots
      filledSlots = filledSlots.filter(f => f.slotIndex !== slotIndex);
      updateCheckButton(round);
    });
  }

  function fillSlot(slotIndex, word, type, dragEl, round) {
    const slotEl = document.getElementById(`slot-${slotIndex}`);
    if (!slotEl) return;

    // Mark slot as filled
    slotEl.classList.add('filled');
    const colors = AppData.blockColors[type] || { bg: '#999', text: '#fff' };
    slotEl.innerHTML = `<span class="slot-word" style="color:${colors.text};background:${colors.bg};padding:4px 12px;border-radius:8px;">${word}</span>`;
    slotEl.style.borderColor = colors.bg;
    slotEl.style.borderStyle = 'solid';

    // Mark block as used
    dragEl.classList.add('used');

    // Track filled slot
    filledSlots.push({ slotIndex, word, type, blockEl: dragEl });

    // Gentle chime for each placement
    Feedback.chime(600 + slotIndex * 100, 0.1);

    updateCheckButton(round);
  }

  function updateCheckButton(round) {
    const checkBtn = document.getElementById('check-btn');
    const allFilled = filledSlots.length === round.targetSentence.length;

    if (allFilled) {
      checkBtn.classList.add('enabled');
      // Remove old listener and add new
      const newBtn = checkBtn.cloneNode(true);
      checkBtn.parentNode.replaceChild(newBtn, checkBtn);
      newBtn.addEventListener('click', () => checkSentence(round));
    } else {
      checkBtn.classList.remove('enabled');
    }
  }

  function checkSentence(round) {
    // Sort filled slots by index
    const sorted = [...filledSlots].sort((a, b) => a.slotIndex - b.slotIndex);
    const builtWords = sorted.map(f => f.word);
    const targetWords = round.targetSentence;

    const isCorrect = builtWords.length === targetWords.length &&
                      builtWords.every((w, i) => w === targetWords[i]);

    if (isCorrect) {
      // Success!
      Feedback.success(document.getElementById('sentence-slots'));

      // Fade Vietnamese
      mastered.add('scene-' + roundIndex);
      const viEl = container.querySelector('.scene-label-vi');
      if (viEl) viEl.classList.add('faded');

      // Show result
      const resultEl = document.getElementById('create-result');
      
      let notebookPrompt = resultEl.querySelector('.notebook-prompt');
      if (!notebookPrompt) {
        notebookPrompt = document.createElement('p');
        notebookPrompt.className = 'notebook-prompt';
        notebookPrompt.style.fontWeight = 'bold';
        notebookPrompt.style.color = 'var(--color-plum)';
        notebookPrompt.style.marginTop = '10px';
        notebookPrompt.style.animation = 'popIn 0.5s ease-out';
        resultEl.appendChild(notebookPrompt);
      }
      notebookPrompt.innerHTML = '✏️ Now write this in your notebook!';

      resultEl.querySelector('.sentence-en').textContent = targetWords.join(' ');
      resultEl.classList.add('visible');

      // Speak the sentence
      setTimeout(() => {
        AudioCtrl.speak(targetWords.join(' '), 'en-US', 0.8);
      }, 500);

      // Disable all blocks and slots
      document.querySelectorAll('.word-block').forEach(b => b.style.pointerEvents = 'none');
      document.querySelectorAll('.sentence-slot').forEach(s => s.style.pointerEvents = 'none');

      // Highlight all slots green
      document.querySelectorAll('.sentence-slot').forEach(s => {
        s.style.borderColor = 'var(--color-success)';
        s.style.boxShadow = 'var(--shadow-glow-success)';
      });

      // Show next button
      const nextBtn = document.getElementById('create-next-btn');
      setTimeout(() => {
        nextBtn.classList.add('visible');
        nextBtn.addEventListener('click', () => {
          roundIndex++;
          render();
        });
      }, 1200);

    } else {
      // Partially correct: highlight correct/incorrect slots
      const slots = document.querySelectorAll('.sentence-slot');
      sorted.forEach((f, i) => {
        const slotEl = slots[f.slotIndex];
        if (f.word === targetWords[i]) {
          slotEl.style.borderColor = 'var(--color-success)';
        } else {
          slotEl.style.borderColor = 'var(--color-retry)';
          slotEl.style.boxShadow = 'var(--shadow-glow-retry)';
        }
      });

      Feedback.retry(document.getElementById('sentence-slots'));

      // Reset border colors after animation
      setTimeout(() => {
        slots.forEach(s => {
          s.style.borderColor = '';
          s.style.boxShadow = '';
        });
      }, 1500);
    }
  }

  function renderComplete() {
    Feedback.showOverlay('Superstar! ⭐');
    Feedback.celebration();

    container.innerHTML = `
      <div class="section-header" style="margin-top: var(--space-xl);">
        <h1>✅ All Done!</h1>
        <p class="subtitle">You built amazing sentences! Let's tell your parents!</p>
      </div>
    `;

    setTimeout(() => {
      if (window.AppRouter) window.AppRouter.onModuleComplete('create');
    }, 1500);
  }

  /* Helper: shuffle array */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  return { init, destroy, getProgress, isComplete };
})();

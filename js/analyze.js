/* ============================================================
   ANALYZE.JS — See-Think-Wonder Module (Bloom's: Analyze)
   Drag emotion/action icons onto looped video clips
   ============================================================ */

window.AnalyzeModule = (() => {
  let container = null;
  let roundIndex = 0;
  let rounds = [];
  let completed = false;
  let mastered = new Set();

  function init(el) {
    container = el;
    rounds = AppData.analyzeRounds;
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
    const round = rounds[roundIndex];

    container.innerHTML = `
      <div class="section-header">
        <h1>🔍 See · Think · Wonder</h1>
        <p class="subtitle">Watch the video, then drag the right icon!</p>
      </div>

      <div class="round-counter">
        <div class="round-dots">
          ${rounds.map((_, i) => `
            <span class="round-dot ${i < roundIndex ? 'done' : ''} ${i === roundIndex ? 'current' : ''}"></span>
          `).join('')}
        </div>
      </div>

      <div class="analyze-container">
        <div class="video-wrapper" id="video-wrapper">
          <video id="analyze-video"
                 src="${AppData.videoFile}"
                 playsinline muted
                 preload="auto">
          </video>
          <button class="video-overlay-btn" id="video-play-btn">
            <span class="play-circle">▶</span>
          </button>
        </div>

        <p style="font-family:var(--font-heading);font-size:1.3rem;color:var(--color-terra);text-align:center;">
          ${round.prompt}
        </p>
        <p style="font-size:0.9rem;color:var(--color-text-light);font-style:italic;margin-top:-0.5rem;">
          ${round.promptVi}
        </p>

        <div class="drop-zone-area">
          <div class="drop-zone" id="analyze-drop-zone">
            <span class="drop-placeholder">⬇️ Drop here</span>
          </div>
        </div>

        <div class="drag-icons" id="analyze-icons">
          ${round.icons.map(icon => `
            <div class="drag-icon" data-icon-id="${icon.id}" id="icon-${icon.id}">
              <span class="icon-emoji">${icon.emoji}</span>
              <span class="icon-label">${icon.label}</span>
              <span class="icon-label-vi ${mastered.has(icon.id) ? 'faded' : ''}">${icon.labelVi}</span>
            </div>
          `).join('')}
        </div>

        <div class="result-sentence" id="result-sentence">
          <p class="sentence-en">${round.sentence}</p>
          <p class="sentence-vi">${round.sentenceVi}</p>
        </div>

        <button class="next-btn" id="analyze-next-btn">Next →</button>
      </div>
    `;

    setupVideoPlayback(round);
    setupDragAndDrop(round);
  }

  function setupVideoPlayback(round) {
    const video = document.getElementById('analyze-video');
    const playBtn = document.getElementById('video-play-btn');

    // Start playing the segment on load
    video.addEventListener('loadeddata', () => {
      AudioCtrl.playVideoSegment(video, round.segmentId, true);
      playBtn.classList.add('hidden');
    }, { once: true });

    playBtn.addEventListener('click', () => {
      AudioCtrl.playVideoSegment(video, round.segmentId, true);
      playBtn.classList.add('hidden');
    });

    // Fallback: try to auto-play
    setTimeout(() => {
      if (video.paused) {
        AudioCtrl.playVideoSegment(video, round.segmentId, true);
        playBtn.classList.add('hidden');
      }
    }, 500);
  }

  function setupDragAndDrop(round) {
    const dropZone = document.getElementById('analyze-drop-zone');

    // Register drop zone
    DragEngine.makeDropZone(dropZone, {
      hitboxPadding: 30,
      accept: () => true,
      onDrop: (data, dragEl) => {
        handleDrop(data, dragEl, round);
      }
    });

    // Register draggable icons
    round.icons.forEach(icon => {
      const el = document.getElementById(`icon-${icon.id}`);
      if (el) {
        DragEngine.makeDraggable(el, { iconId: icon.id });
      }
    });
  }

  function handleDrop(data, dragEl, round) {
    const dropZone = document.getElementById('analyze-drop-zone');
    const isCorrect = data.iconId === round.correct;

    if (isCorrect) {
      // Fill the drop zone with the icon
      dropZone.classList.add('filled');
      dropZone.innerHTML = `
        <span style="font-size:3rem">${dragEl.querySelector('.icon-emoji').textContent}</span>
        <span style="font-family:var(--font-heading);font-size:1.1rem;color:var(--color-sage);">
          ${dragEl.querySelector('.icon-label').textContent}
        </span>
      `;

      // Success feedback
      Feedback.success(dropZone);

      // Fade Vietnamese for this icon
      mastered.add(data.iconId);

      // Stop video
      AudioCtrl.stopVideo();

      // Show result sentence
      const resultEl = document.getElementById('result-sentence');
      resultEl.classList.add('visible');

      // Read the sentence
      setTimeout(() => {
        AudioCtrl.speak(round.sentence, 'en-US', 0.8);
      }, 600);

      // Disable remaining icons
      document.querySelectorAll('.drag-icon').forEach(el => {
        el.style.pointerEvents = 'none';
        el.style.opacity = '0.4';
      });
      dragEl.style.opacity = '0';

      // Show next button
      const nextBtn = document.getElementById('analyze-next-btn');
      nextBtn.classList.add('visible');
      nextBtn.addEventListener('click', () => {
        roundIndex++;
        render();
      });
    } else {
      // Retry feedback on the drop zone
      Feedback.retry(dropZone);
      dropZone.classList.remove('drag-over');
    }
  }

  function renderComplete() {
    completed = true;
    Feedback.showOverlay('Amazing! 🔍');
    Feedback.celebration();

    container.innerHTML = `
      <div class="section-header" style="margin-top: var(--space-xl);">
        <h1>✅ Analyze Complete!</h1>
        <p class="subtitle">You're a great observer! Keep going!</p>
      </div>
    `;

    setTimeout(() => {
      if (window.AppRouter) window.AppRouter.onModuleComplete('analyze');
    }, 1500);
  }

  return { init, destroy, getProgress, isComplete };
})();

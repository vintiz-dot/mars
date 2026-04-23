/* ============================================================
   VIDEO.JS — Video Comprehension Module
   Full video watch → Watch & Match drag activity
   ============================================================ */

window.VideoModule = (() => {
  let container = null;
  let completed = false;
  let phase = 'watch'; // 'watch' | 'match' | 'done'
  let matches = {};    // paintingId → characterId

  function init(el) {
    container = el;
    completed = false;
    phase = 'watch';
    matches = {};
    render();
  }

  function destroy() {
    AudioCtrl.stopAll();
    DragEngine.clearDropZones();
    container = null;
  }

  function getProgress() {
    if (completed) return 1;
    if (phase === 'match') return 0.5;
    return 0;
  }

  function isComplete() { return completed; }

  function render() {
    if (!container) return;
    switch (phase) {
      case 'watch': renderWatch(); break;
      case 'match': renderMatch(); break;
      case 'done':  renderDone(); break;
    }
  }

  /* ── PHASE 1: Watch the full video ── */
  function renderWatch() {
    container.innerHTML = `
      <div class="section-header">
        <h1>🎬 Watch the Video</h1>
        <p class="subtitle">Watch the whole video, then answer questions!</p>
      </div>

      <div class="video-wrapper video-full" id="video-full-wrapper">
        <video id="full-video"
               src="${AppData.videoFile}"
               playsinline controls
               preload="auto">
        </video>
      </div>

      <p class="video-hint" id="video-hint">
        ▶️ Press play and watch until the end!
      </p>

      <button class="next-btn-mega locked" id="video-next-btn">
        🔒 Watch the video first
      </button>
    `;

    const video = document.getElementById('full-video');
    const nextBtn = document.getElementById('video-next-btn');
    const hint = document.getElementById('video-hint');

    video.addEventListener('ended', () => {
      nextBtn.classList.remove('locked');
      nextBtn.classList.add('visible');
      nextBtn.textContent = 'Next → Match the Paintings!';
      hint.textContent = '✅ Great watching! Now let\'s match!';
      Feedback.success(nextBtn);
    });

    nextBtn.addEventListener('click', () => {
      if (nextBtn.classList.contains('locked')) return;
      phase = 'match';
      render();
    });
  }

  /* ── PHASE 2: Watch & Match ── */
  function renderMatch() {
    DragEngine.clearDropZones();
    const { characters, paintings } = AppData.videoMatch;

    container.innerHTML = `
      <div class="section-header">
        <h1>🎨 Watch & Match</h1>
        <p class="subtitle">Drag each name to the correct painting!</p>
      </div>

      <div class="match-layout">
        <div class="match-names" id="match-names">
          ${characters.map((c, i) => `
            <div class="match-name-chip" data-char-id="${c.id}" id="char-${c.id}">
              <span class="chip-number">${i + 1}</span>
              <span class="chip-name">${c.name}</span>
            </div>
          `).join('')}
        </div>

        <div class="match-paintings" id="match-paintings">
          ${paintings.map(p => `
            <div class="match-painting-card" data-paint-id="${p.id}" id="paint-${p.id}">
              <img src="${p.img}" alt="Painting" class="painting-img">
              <div class="painting-label" id="label-${p.id}">?</div>
            </div>
          `).join('')}
        </div>
      </div>

      <button class="next-btn-mega" id="match-next-btn">
        Next →
      </button>
    `;

    // Register drop zones on paintings
    paintings.forEach(p => {
      const paintEl = document.getElementById(`paint-${p.id}`);
      DragEngine.makeDropZone(paintEl, {
        hitboxPadding: 25,
        accept: () => !matches[p.id],
        onDrop: (data) => {
          handleMatch(data.charId, p.id, p.correctChar);
        }
      });
    });

    // Register draggable name chips
    characters.forEach(c => {
      const chipEl = document.getElementById(`char-${c.id}`);
      DragEngine.makeDraggable(chipEl, { charId: c.id });
    });

    // Next button
    const nextBtn = document.getElementById('match-next-btn');
    nextBtn.addEventListener('click', () => {
      if (Object.keys(matches).length < paintings.length) return;
      phase = 'done';
      completed = true;
      Feedback.showOverlay('Video Master! 🎬');
      Feedback.celebration();
      render();
      setTimeout(() => {
        if (window.AppRouter) window.AppRouter.onModuleComplete('video');
      }, 1500);
    });
  }

  function handleMatch(charId, paintId, correctCharId) {
    const labelEl = document.getElementById(`label-${paintId}`);
    const chipEl = document.getElementById(`char-${charId}`);
    const paintEl = document.getElementById(`paint-${paintId}`);
    const char = AppData.videoMatch.characters.find(c => c.id === charId);

    if (charId === correctCharId) {
      matches[paintId] = charId;
      labelEl.textContent = char.name;
      labelEl.classList.add('matched');
      paintEl.classList.add('matched');
      chipEl.classList.add('used');
      Feedback.success(paintEl);

      // Check if all matched
      if (Object.keys(matches).length === AppData.videoMatch.paintings.length) {
        const nextBtn = document.getElementById('match-next-btn');
        nextBtn.classList.add('visible');
      }
    } else {
      Feedback.retry(paintEl);
    }
  }

  function renderDone() {
    container.innerHTML = `
      <div class="section-header" style="margin-top: var(--space-xl);">
        <h1>✅ Video Complete!</h1>
        <p class="subtitle">You matched all the paintings! Keep going!</p>
      </div>
    `;
  }

  return { init, destroy, getProgress, isComplete };
})();

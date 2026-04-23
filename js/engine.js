/* ============================================================
   ENGINE.JS — Core Systems: Audio, Feedback, Drag-and-Drop
   Unit 3 "People" Revision App · Grade 1 ESL
   ============================================================ */

/* ══════════════════════════════════════════════
   1. AUDIO CONTROLLER
   ══════════════════════════════════════════════ */
window.AudioCtrl = (() => {
  const cache = {};
  let currentAudio = null;
  let videoEl = null;
  let videoTimer = null;

  /* Preload an MP3 by track key */
  function preload(trackKey) {
    const filename = AppData.audioTracks[trackKey];
    if (!filename || cache[trackKey]) return;
    const a = new Audio(filename);
    a.preload = 'auto';
    cache[trackKey] = a;
  }

  /* Preload all tracks */
  function preloadAll() {
    Object.keys(AppData.audioTracks).forEach(preload);
  }

  /* Play a track by key */
  function playTrack(trackKey, onEnd) {
    stopAll();
    const filename = AppData.audioTracks[trackKey];
    if (!filename) return;
    if (!cache[trackKey]) {
      cache[trackKey] = new Audio(filename);
    }
    currentAudio = cache[trackKey];
    currentAudio.currentTime = 0;
    if (onEnd) currentAudio.onended = onEnd;
    currentAudio.play().catch(() => {});
  }

  /* Speak a word/sentence using generated MP3s or Web Speech API fallback */
  function speak(text, lang = 'en-US', rate = 0.85, onEnd) {
    if (!text) return;
    
    stopAll();

    // Check if we have a generated audio file for this exact text
    if (window.TTS_AUDIO_MAP && window.TTS_AUDIO_MAP[text]) {
      const audioUrl = window.TTS_AUDIO_MAP[text];
      currentAudio = new Audio(audioUrl);
      currentAudio.currentTime = 0;
      if (onEnd) currentAudio.onended = onEnd;
      currentAudio.play().catch(() => {});
      return;
    }

    // Fallback to SpeechSynthesis
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    u.pitch = 1.1;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  }

  /* Play a video segment (looping) */
  function playVideoSegment(video, segmentId, loop = true) {
    videoEl = video;
    const seg = AppData.videoSegments.find(s => s.id === segmentId);
    if (!seg) return;

    clearInterval(videoTimer);
    video.currentTime = seg.start;
    video.play().catch(() => {});

    if (loop) {
      videoTimer = setInterval(() => {
        if (video.currentTime >= seg.end) {
          video.currentTime = seg.start;
        }
      }, 100);
    } else {
      const handler = () => {
        if (video.currentTime >= seg.end) {
          video.pause();
          video.removeEventListener('timeupdate', handler);
        }
      };
      video.addEventListener('timeupdate', handler);
    }
  }

  function stopVideo() {
    clearInterval(videoTimer);
    if (videoEl) videoEl.pause();
  }

  function stopAll() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio.onended = null;
    }
    window.speechSynthesis && window.speechSynthesis.cancel();
    stopVideo();
  }

  return { preloadAll, playTrack, speak, playVideoSegment, stopVideo, stopAll };
})();


/* ══════════════════════════════════════════════
   2. FEEDBACK ENGINE
   ══════════════════════════════════════════════ */
window.Feedback = (() => {
  let audioCtx = null;

  function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }

  /* Play a gentle chime */
  function chime(freq = 880, duration = 0.2, type = 'sine') {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch (e) { /* silent fail */ }
  }

  /* Success feedback: ascending chime + sparkle */
  function success(targetEl) {
    chime(660, 0.15);
    setTimeout(() => chime(880, 0.15), 120);
    setTimeout(() => chime(1100, 0.2), 240);

    if (targetEl) {
      targetEl.classList.add('animate-success');
      setTimeout(() => targetEl.classList.remove('animate-success'), 700);
    }

    spawnSparkles(targetEl);
  }

  /* Retry feedback: soft low tone + gentle shake */
  function retry(targetEl) {
    chime(330, 0.15, 'triangle');

    if (targetEl) {
      targetEl.classList.add('animate-shake');
      setTimeout(() => targetEl.classList.remove('animate-shake'), 600);
    }
  }

  /* Completion: celebratory cascade */
  function celebration() {
    const notes = [523, 659, 784, 1047, 1319, 1568];
    notes.forEach((f, i) => {
      setTimeout(() => chime(f, 0.25), i * 100);
    });
    // Spawn lots of sparkles across the viewport
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnSparkles(null, 8), i * 200);
    }
  }

  /* Spawn sparkle particles near an element or randomly */
  function spawnSparkles(anchor, count = 5) {
    let container = document.querySelector('.sparkle-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'sparkle-container';
      document.body.appendChild(container);
    }

    const emojis = ['✨', '⭐', '🌟', '💫', '🎉'];
    const rect = anchor ? anchor.getBoundingClientRect() : null;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'sparkle-particle';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

      const x = rect
        ? rect.left + rect.width / 2 + (Math.random() - 0.5) * 100
        : Math.random() * window.innerWidth;
      const y = rect
        ? rect.top + (Math.random() - 0.5) * 40
        : Math.random() * window.innerHeight * 0.6 + window.innerHeight * 0.2;

      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.animationDelay = (Math.random() * 0.3) + 's';

      container.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }
  }

  /* Show a brief overlay text (e.g. "Great job!") */
  function showOverlay(text, duration = 1200) {
    let overlay = document.querySelector('.feedback-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'feedback-overlay';
      overlay.innerHTML = '<span class="feedback-text"></span>';
      document.body.appendChild(overlay);
    }
    overlay.querySelector('.feedback-text').textContent = text;
    overlay.classList.add('visible');
    setTimeout(() => overlay.classList.remove('visible'), duration);
  }

  return { success, retry, celebration, chime, showOverlay, spawnSparkles };
})();


/* ══════════════════════════════════════════════
   3. TOUCH-FIRST DRAG-AND-DROP ENGINE
   ══════════════════════════════════════════════ */
window.DragEngine = (() => {
  let activeDrag = null;
  let ghost = null;
  let dropZones = [];
  let offsetX = 0, offsetY = 0;

  /* Register a draggable element */
  function makeDraggable(el, data = {}) {
    el.setAttribute('draggable', 'false'); // we handle manually
    el.dataset.dragData = JSON.stringify(data);

    el.addEventListener('touchstart', onTouchStart, { passive: false });
    el.addEventListener('mousedown', onMouseDown);
  }

  /* Register a drop zone */
  function makeDropZone(el, opts = {}) {
    const zone = {
      el,
      accept: opts.accept || (() => true),
      onDrop: opts.onDrop || (() => {}),
      onDragOver: opts.onDragOver || (() => {}),
      onDragLeave: opts.onDragLeave || (() => {}),
      hitboxPadding: opts.hitboxPadding || 20
    };
    dropZones.push(zone);
    return zone;
  }

  /* Remove all registered drop zones */
  function clearDropZones() {
    dropZones = [];
  }

  /* ── Touch Handlers ── */
  function onTouchStart(e) {
    if (activeDrag) return;
    const touch = e.touches[0];
    startDrag(e.currentTarget, touch.clientX, touch.clientY);
    e.preventDefault();
  }

  function onTouchMove(e) {
    if (!activeDrag) return;
    const touch = e.touches[0];
    moveDrag(touch.clientX, touch.clientY);
    e.preventDefault();
  }

  function onTouchEnd(e) {
    if (!activeDrag) return;
    const touch = e.changedTouches[0];
    endDrag(touch.clientX, touch.clientY);
  }

  /* ── Mouse Handlers ── */
  function onMouseDown(e) {
    if (activeDrag) return;
    startDrag(e.currentTarget, e.clientX, e.clientY);
    e.preventDefault();
  }

  function onMouseMove(e) {
    if (!activeDrag) return;
    moveDrag(e.clientX, e.clientY);
  }

  function onMouseUp(e) {
    if (!activeDrag) return;
    endDrag(e.clientX, e.clientY);
  }

  /* ── Core Logic ── */
  function startDrag(el, x, y) {
    activeDrag = el;
    el.classList.add('dragging');

    // Create ghost
    ghost = el.cloneNode(true);
    ghost.className = el.className + ' drag-ghost';
    ghost.classList.remove('dragging');
    const rect = el.getBoundingClientRect();
    offsetX = x - rect.left;
    offsetY = y - rect.top;
    ghost.style.width = rect.width + 'px';
    ghost.style.height = rect.height + 'px';
    ghost.style.left = (x - offsetX) + 'px';
    ghost.style.top = (y - offsetY) + 'px';
    document.body.appendChild(ghost);

    // Bind move/end to document
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    document.addEventListener('touchend', onTouchEnd);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }

  function moveDrag(x, y) {
    if (!ghost) return;
    ghost.style.left = (x - offsetX) + 'px';
    ghost.style.top = (y - offsetY) + 'px';

    // Check proximity to drop zones
    dropZones.forEach(zone => {
      const rect = zone.el.getBoundingClientRect();
      const pad = zone.hitboxPadding;
      const inside = x >= rect.left - pad && x <= rect.right + pad &&
                     y >= rect.top - pad && y <= rect.bottom + pad;

      if (inside) {
        zone.el.classList.add('drag-over');
        zone.onDragOver(activeDrag);
      } else {
        zone.el.classList.remove('drag-over');
        zone.onDragLeave(activeDrag);
      }
    });
  }

  function endDrag(x, y) {
    if (!activeDrag) return;
    const dragEl = activeDrag;
    const data = JSON.parse(dragEl.dataset.dragData || '{}');

    // Find matching drop zone
    let dropped = false;
    for (const zone of dropZones) {
      const rect = zone.el.getBoundingClientRect();
      const pad = zone.hitboxPadding;
      const inside = x >= rect.left - pad && x <= rect.right + pad &&
                     y >= rect.top - pad && y <= rect.bottom + pad;

      zone.el.classList.remove('drag-over');

      if (inside && zone.accept(data, dragEl)) {
        zone.onDrop(data, dragEl, zone.el);
        dropped = true;
        break;
      }
    }

    // Clean up
    dragEl.classList.remove('dragging');
    if (ghost) {
      ghost.remove();
      ghost = null;
    }
    activeDrag = null;

    document.removeEventListener('touchmove', onTouchMove);
    document.removeEventListener('touchend', onTouchEnd);
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);

    return dropped;
  }

  /* Remove draggable handlers from element */
  function removeDraggable(el) {
    el.removeEventListener('touchstart', onTouchStart);
    el.removeEventListener('mousedown', onMouseDown);
  }

  return { makeDraggable, makeDropZone, clearDropZones, removeDraggable };
})();

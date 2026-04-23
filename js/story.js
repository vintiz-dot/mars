/* ============================================================
   STORY.JS — Scaffolded Story Writing Module
   Step 1: Age/Gender Sorting
   Step 2: Relational Error Catching
   Step 3: Classmate vs Friend Venn
   Step 4: Drawing Prompt + Sentence Builder
   ============================================================ */

window.StoryModule = (() => {
  let container = null;
  let completed = false;
  let step = 1; // 1-4
  let sortedItems = { grownups: [], kids: [] };
  let vennPlacements = {};
  let storyAnswers = {};

  function init(el) {
    container = el;
    completed = false;
    step = 1;
    sortedItems = { grownups: [], kids: [] };
    vennPlacements = {};
    storyAnswers = {};
    render();
  }

  function destroy() {
    AudioCtrl.stopAll();
    DragEngine.clearDropZones();
    container = null;
  }

  function getProgress() {
    if (completed) return 1;
    return (step - 1) / 4;
  }

  function isComplete() { return completed; }

  function render() {
    if (!container) return;
    DragEngine.clearDropZones();
    switch (step) {
      case 1: renderStep1(); break;
      case 2: renderStep2(); break;
      case 3: renderStep3(); break;
      case 4: renderStep4(); break;
    }
  }

  /* ══════════════════════════════════════════════
     STEP 1: Age & Gender Sorting
     ══════════════════════════════════════════════ */
  function renderStep1() {
    const data = AppData.storySorting;
    const allItems = [...data.grownups.items, ...data.kids.items];
    const shuffled = shuffle(allItems);

    container.innerHTML = `
      <div class="section-header">
        <h1>📦 Sort the People!</h1>
        <p class="subtitle">Drag each person to the right box</p>
      </div>

      <div class="sort-layout">
        <div class="sort-box" id="sort-grownups">
          <div class="sort-box-header">
            <span class="sort-label">${data.grownups.label}</span>
            <span class="sort-label-vi">${data.grownups.labelVi}</span>
          </div>
          <div class="sort-box-area" id="drop-grownups"></div>
        </div>

        <div class="sort-box" id="sort-kids">
          <div class="sort-box-header">
            <span class="sort-label">${data.kids.label}</span>
            <span class="sort-label-vi">${data.kids.labelVi}</span>
          </div>
          <div class="sort-box-area" id="drop-kids"></div>
        </div>
      </div>

      <div class="sort-items" id="sort-items">
        ${shuffled.map(id => {
          const vocab = AppData.vocabulary.find(v => v.id === id);
          return `
            <div class="sort-item" data-item-id="${id}" id="sort-${id}">
              <img src="${vocab.img}" alt="${vocab.en}" class="sort-item-img">
              <span class="sort-item-label">${vocab.en}</span>
              <span class="sort-item-vi">${vocab.vi}</span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="sort-result" id="sort-result"></div>

      <button class="next-btn-mega" id="step1-next">Next →</button>
    `;

    // Drop zones
    DragEngine.makeDropZone(document.getElementById('drop-grownups'), {
      hitboxPadding: 30,
      accept: () => true,
      onDrop: (data, dragEl) => handleSort(data.itemId, 'grownups', dragEl)
    });

    DragEngine.makeDropZone(document.getElementById('drop-kids'), {
      hitboxPadding: 30,
      accept: () => true,
      onDrop: (data, dragEl) => handleSort(data.itemId, 'kids', dragEl)
    });

    // Draggables
    shuffled.forEach(id => {
      const el = document.getElementById(`sort-${id}`);
      DragEngine.makeDraggable(el, { itemId: id });
    });

    document.getElementById('step1-next').addEventListener('click', () => {
      const totalNeeded = AppData.storySorting.grownups.items.length + AppData.storySorting.kids.items.length;
      if (sortedItems.grownups.length + sortedItems.kids.length < totalNeeded) return;
      step = 2;
      render();
    });
  }

  function handleSort(itemId, zone, dragEl) {
    const data = AppData.storySorting;
    const isCorrect = (zone === 'grownups' && data.grownups.items.includes(itemId)) ||
                      (zone === 'kids' && data.kids.items.includes(itemId));

    if (isCorrect) {
      sortedItems[zone].push(itemId);
      const dropArea = document.getElementById(`drop-${zone}`);
      const vocab = AppData.vocabulary.find(v => v.id === itemId);

      // Add to drop area
      const placed = document.createElement('div');
      placed.className = 'sort-placed';
      placed.innerHTML = `<img src="${vocab.img}" alt="${vocab.en}" class="sort-placed-img"><span>${vocab.en}</span>`;
      dropArea.appendChild(placed);

      dragEl.classList.add('used');
      Feedback.success(dropArea);

      // Check completion
      const total = data.grownups.items.length + data.kids.items.length;
      if (sortedItems.grownups.length + sortedItems.kids.length >= total) {
        // All sorted! Play audio explanation
        setTimeout(() => {
          const resultEl = document.getElementById('sort-result');
          resultEl.innerHTML = `
            <p class="sort-complete-text">🎉 A man is a grown-up (người lớn) boy!</p>
            <p class="sort-complete-text">🎉 A woman is a grown-up (người lớn) girl!</p>
          `;
          resultEl.classList.add('visible');
          AudioCtrl.speak('A man is a grown-up boy! A woman is a grown-up girl!', 'en-US', 0.8);

          const nextBtn = document.getElementById('step1-next');
          nextBtn.classList.add('visible');
        }, 500);
      }
    } else {
      Feedback.retry(dragEl);
    }
  }

  /* ══════════════════════════════════════════════
     STEP 2: Relational Error Catching
     ══════════════════════════════════════════════ */
  function renderStep2() {
    const bug = AppData.storyBug;

    container.innerHTML = `
      <div class="section-header">
        <h1>🐛 Spot the Bug!</h1>
        <p class="subtitle">Listen to the child. Find the mistake!</p>
      </div>

      <div class="evaluate-container">
        <div class="bug-character" id="bug-char-2">
          <div class="bug-speech">
            <p class="bug-text">"${bug.bugAudio}"</p>
            <p class="bug-text-vi">${bug.bugAudioVi}</p>
          </div>
          <div style="display:flex;align-items:center;gap:var(--space-md);">
            <img src="assets/img/bug-mascot.png" alt="Bug" class="bug-mascot-img" id="bug2-img">
            <button class="audio-btn" id="bug2-audio" style="width:64px;height:64px;">🔊</button>
          </div>
        </div>

        <div class="bug-options" id="bug2-options">
          ${bug.options.map((opt, i) => `
            <button class="bug-option" data-correct="${opt.isCorrect}" id="bug2-opt-${i}">
              <img src="assets/img/${opt.isCorrect ? 'student' : 'teacher'}.png" alt="${opt.label}" class="option-img">
              <span class="option-text">${opt.label}</span>
              <span class="option-text-vi">${opt.labelVi}</span>
            </button>
          `).join('')}
        </div>

        <div class="correction-banner" id="bug2-correction">
          <p class="correction-text">${bug.correctFeedback}</p>
          <p class="grammar-note">${bug.correctFeedbackVi}</p>
        </div>

        <button class="next-btn-mega" id="step2-next">Next →</button>
      </div>
    `;

    setTimeout(() => AudioCtrl.speak(bug.bugAudio, 'en-US', 0.8), 500);

    document.getElementById('bug2-audio').addEventListener('click', () => {
      AudioCtrl.speak(bug.bugAudio, 'en-US', 0.8);
    });

    document.querySelectorAll('.bug-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.dataset.correct === 'true';
        document.querySelectorAll('.bug-option').forEach(b => b.style.pointerEvents = 'none');

        if (isCorrect) {
          btn.classList.add('correct');
          Feedback.success(btn);

          const bugChar = document.getElementById('bug-char-2');
          bugChar.classList.add('bug-squished');

          setTimeout(() => {
            const banner = document.getElementById('bug2-correction');
            banner.classList.add('visible');
            AudioCtrl.speak(bug.correctFeedback, 'en-US', 0.75);
          }, 600);

          setTimeout(() => {
            document.getElementById('step2-next').classList.add('visible');
          }, 1200);
        } else {
          btn.classList.add('incorrect');
          Feedback.retry(btn);
          setTimeout(() => {
            btn.classList.remove('incorrect');
            document.querySelectorAll('.bug-option').forEach(b => b.style.pointerEvents = 'auto');
          }, 900);
        }
      });
    });

    document.getElementById('step2-next').addEventListener('click', () => {
      step = 3;
      render();
    });
  }

  /* ══════════════════════════════════════════════
     STEP 3: Classmate vs Friend Venn Diagram
     ══════════════════════════════════════════════ */
  function renderStep3() {
    container.innerHTML = `
      <div class="section-header">
        <h1>🔵🟢 Classmate or Friend?</h1>
        <p class="subtitle">Drag each label to the right place!</p>
      </div>

      <div class="venn-layout">
        <div class="venn-zone venn-left" id="venn-desk">
          <img src="assets/img/desk.png" alt="School desk" class="venn-bg-img">
          <span class="venn-zone-label">At School</span>
          <span class="venn-zone-label-vi">Ở trường</span>
          <div class="venn-drop" id="drop-desk"></div>
        </div>
        <div class="venn-zone venn-middle" id="venn-both">
          <span class="venn-overlap-label">Both!</span>
          <span class="venn-zone-label-vi">Cả hai!</span>
          <div class="venn-drop" id="drop-both"></div>
        </div>
        <div class="venn-zone venn-right" id="venn-playground">
          <img src="assets/img/playground.png" alt="Playground" class="venn-bg-img">
          <span class="venn-zone-label">Everywhere</span>
          <span class="venn-zone-label-vi">Mọi nơi</span>
          <div class="venn-drop" id="drop-playground"></div>
        </div>
      </div>

      <div class="venn-chips" id="venn-chips">
        <div class="venn-chip" data-zone="desk" id="chip-classmate">
          <span>👋 Classmate</span>
          <span class="venn-chip-vi">Bạn cùng lớp</span>
        </div>
        <div class="venn-chip" data-zone="playground" id="chip-friend">
          <span>🤝 Friend</span>
          <span class="venn-chip-vi">Bạn bè</span>
        </div>
        <div class="venn-chip" data-zone="both" id="chip-bestfriend">
          <span>⭐ Best Friend in my Class</span>
          <span class="venn-chip-vi">Bạn thân trong lớp</span>
        </div>
      </div>

      <button class="next-btn-mega" id="step3-next">Next →</button>
    `;

    const zones = ['desk', 'both', 'playground'];
    zones.forEach(z => {
      DragEngine.makeDropZone(document.getElementById(`drop-${z}`), {
        hitboxPadding: 30,
        accept: (data) => data.zone === z && !vennPlacements[z],
        onDrop: (data, dragEl) => {
          vennPlacements[z] = true;
          const dropEl = document.getElementById(`drop-${z}`);
          dropEl.innerHTML = dragEl.innerHTML;
          dropEl.classList.add('filled');
          dragEl.classList.add('used');
          Feedback.success(dropEl);

          if (Object.keys(vennPlacements).length >= 3) {
            document.getElementById('step3-next').classList.add('visible');
            Feedback.showOverlay('Great thinking! 🧠');
          }
        }
      });
    });

    ['chip-classmate', 'chip-friend', 'chip-bestfriend'].forEach(id => {
      const el = document.getElementById(id);
      DragEngine.makeDraggable(el, { zone: el.dataset.zone });
    });

    document.getElementById('step3-next').addEventListener('click', () => {
      step = 4;
      render();
    });
  }

  /* ══════════════════════════════════════════════
     STEP 4: Drawing Prompt + Sentence Builder
     ══════════════════════════════════════════════ */
  function renderStep4() {
    const prompt = AppData.storyDrawPrompt;
    const studentName = window.AppState ? window.AppState.studentName : '';
    const isDouble = AppData.doubleWriteNames.includes(studentName);
    const writeTimes = isDouble ? 'TWO' : 'ONE';

    container.innerHTML = `
      <div class="section-header">
        <h1>✏️ Draw & Write Your Story!</h1>
        <p class="subtitle">First draw, then build your sentences!</p>
      </div>

      <!-- Drawing Prompt -->
      <div class="draw-prompt-card">
        <div class="draw-prompt-header">
          <span style="font-size:2.5rem">🎨📓</span>
          <h2>Drawing Time!</h2>
        </div>
        <p class="draw-prompt-text">${prompt.en}</p>
        <p class="draw-prompt-vi">${prompt.vi}</p>
        <button class="audio-btn" id="draw-audio" style="width:56px;height:56px;">🔊</button>
      </div>

      <!-- Sentence Builder Section -->
      <div class="story-builder" id="story-builder">
        <h2 class="story-builder-title">📝 Build Your Story</h2>

        <!-- Sentence 1: My teacher is a [man/woman]. The name of my teacher is ___ -->
        <div class="story-sentence" id="sent-1">
          <span class="sent-text">My teacher is a </span>
          <select class="sent-select" id="sel-gender-teacher">
            <option value="">—</option>
            <option value="man">man</option>
            <option value="woman">woman</option>
          </select>
          <span class="sent-text">. The name of my teacher is </span>
          <input type="text" class="sent-input" id="inp-teacher-name" placeholder="teacher's name" maxlength="20">
          <span class="sent-text">.</span>
        </div>

        <!-- Sentence 2: I am a [boy/girl] and a [student/teacher]. -->
        <div class="story-sentence" id="sent-2">
          <span class="sent-text">I am a </span>
          <select class="sent-select" id="sel-me-gender">
            <option value="">—</option>
            <option value="boy">boy</option>
            <option value="girl">girl</option>
          </select>
          <span class="sent-text"> and a </span>
          <select class="sent-select" id="sel-me-role">
            <option value="">—</option>
            <option value="student">student</option>
            <option value="teacher">teacher</option>
          </select>
          <span class="sent-text">.</span>
        </div>

        <!-- Sentence 3: [Name] is my classmate. -->
        <div class="story-sentence" id="sent-3">
          <input type="text" class="sent-input" id="inp-classmate-name" placeholder="classmate's name" maxlength="20">
          <span class="sent-text"> is my classmate.</span>
        </div>

        <!-- Sentence 4: Complex -->
        <div class="story-sentence" id="sent-4">
          <input type="text" class="sent-input" id="inp-friend-name" placeholder="friend's name" maxlength="20">
          <span class="sent-text"> is my classmate AND my friend!, and </span>
          <input type="text" class="sent-input" id="inp-bestfriend-name" placeholder="best friend's name" maxlength="20">
          <span class="sent-text"> is my best friend (bạn thân /bạn tʰən/)!</span>
        </div>

        <div class="story-sentence" id="sent-5">
          <span class="sent-text">This is my class monitor (lớp trưởng), </span>
          <select class="sent-select" id="sel-monitor-gender">
            <option value="">—</option>
            <option value="his">his</option>
            <option value="her">her</option>
          </select>
          <span class="sent-text"> name is </span>
          <input type="text" class="sent-input" id="inp-monitor-name" placeholder="monitor's name" maxlength="20">
          <span class="sent-text">.</span>
        </div>
      </div>

      <!-- Writing Rule -->
      <div class="writing-rule-card">
        <p class="writing-rule-text">
          ${isDouble
            ? '✏️ <strong>Write your story TWO times</strong> in your notebook!'
            : '✏️ <strong>Write your story ONE time</strong> in your notebook!'
          }
        </p>
        <p class="writing-rule-date">📓 Bring your notebook to class on <strong>Wednesday 6th May 2026</strong>.</p>
      </div>

      <button class="next-btn-mega visible" id="step4-next">
        I'm Done! ✅
      </button>
    `;

    document.getElementById('draw-audio').addEventListener('click', () => {
      AudioCtrl.speak(prompt.en, 'en-US', 0.75);
    });

    document.getElementById('step4-next').addEventListener('click', () => {
      completed = true;
      Feedback.showOverlay('Story Star! ⭐');
      Feedback.celebration();

      setTimeout(() => {
        if (window.AppRouter) window.AppRouter.onModuleComplete('story');
      }, 1500);
    });
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  return { init, destroy, getProgress, isComplete };
})();

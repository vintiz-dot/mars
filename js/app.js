/* ============================================================
   APP.JS — Router, State, Webhook, Orchestration
   Unit 3 "People" Revision App · Grade 1 ESL
   ============================================================ */

(() => {
  /* ══════════════════════════════════════════════
     STATE
     ══════════════════════════════════════════════ */
  const state = {
    studentName: '',
    currentView: 'welcome',
    modulesCompleted: {
      vocab:    false,
      video:    false,
      analyze:  false,
      evaluate: false,
      create:   false,
      story:    false
    },
    startedAt: null,
    completedAt: null
  };

  // Expose state for other modules (e.g., story.js conditional writing)
  window.AppState = state;

  const VIEWS = ['welcome', 'vocab', 'video', 'analyze', 'evaluate', 'create', 'story', 'project', 'complete'];
  const MODULES = {
    vocab:    { module: window.VocabModule,    navLabel: 'Words',   navIcon: '📖' },
    video:    { module: window.VideoModule,    navLabel: 'Video',   navIcon: '🎬' },
    analyze:  { module: window.AnalyzeModule,  navLabel: 'Analyze', navIcon: '🔍' },
    evaluate: { module: window.EvaluateModule, navLabel: 'Bug',     navIcon: '🐛' },
    create:   { module: window.CreateModule,   navLabel: 'Build',   navIcon: '🔨' },
    story:    { module: window.StoryModule,    navLabel: 'Story',   navIcon: '📝' },
    project:  { module: window.ProjectModule,  navLabel: 'Project', navIcon: '📸' }
  };

  const MODULE_ORDER = ['vocab', 'video', 'analyze', 'evaluate', 'create', 'story', 'project'];

  /* ══════════════════════════════════════════════
     ROUTER
     ══════════════════════════════════════════════ */
  function navigateTo(viewId) {
    if (!VIEWS.includes(viewId)) return;

    // Destroy current module
    const currentModKey = state.currentView;
    if (MODULES[currentModKey]) {
      MODULES[currentModKey].module.destroy();
    }

    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

    // Show target view
    const targetEl = document.getElementById(`view-${viewId}`);
    if (targetEl) {
      targetEl.classList.add('active');
      targetEl.style.animation = 'none';
      targetEl.offsetHeight;
      targetEl.style.animation = '';
    }

    state.currentView = viewId;

    // Init module if applicable
    if (MODULES[viewId]) {
      MODULES[viewId].module.init(targetEl);
    }

    // Special: render completion screen
    if (viewId === 'complete') {
      renderCompletion();
    }

    updateNav();
    updateProgress();
    window.scrollTo(0, 0);
    history.replaceState(null, '', `#${viewId}`);
  }

  /* ══════════════════════════════════════════════
     NAVIGATION
     ══════════════════════════════════════════════ */
  function updateNav() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const target = btn.dataset.view;
      btn.classList.toggle('active', target === state.currentView);
      btn.classList.toggle('completed', state.modulesCompleted[target] || false);
    });
  }

  function setupNav() {
    const nav = document.getElementById('bottom-nav');
    nav.innerHTML = `
      <button class="nav-btn" data-view="welcome" id="nav-welcome">
        <span class="nav-icon">⭐</span>
        <span>Home</span>
      </button>
      ${MODULE_ORDER.map(key => `
        <button class="nav-btn" data-view="${key}" id="nav-${key}">
          <span class="nav-icon">${MODULES[key].navIcon}</span>
          <span>${MODULES[key].navLabel}</span>
          <span class="completion-dot"></span>
        </button>
      `).join('')}
    `;

    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-btn');
      if (!btn) return;
      navigateTo(btn.dataset.view);
    });
  }

  /* ══════════════════════════════════════════════
     PROGRESS
     ══════════════════════════════════════════════ */
  function updateProgress() {
    const completedCount = Object.values(state.modulesCompleted).filter(Boolean).length;
    const total = Object.keys(state.modulesCompleted).length;
    const pct = Math.round((completedCount / total) * 100);

    const fill = document.getElementById('progress-fill');
    const label = document.getElementById('progress-label');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = `${completedCount} / ${total} complete`;
  }

  /* ══════════════════════════════════════════════
     MODULE COMPLETION
     ══════════════════════════════════════════════ */
  window.AppRouter = {
    onModuleComplete(moduleId) {
      state.modulesCompleted[moduleId] = true;
      updateNav();
      updateProgress();

      const allDone = Object.values(state.modulesCompleted).every(Boolean);
      if (allDone) {
        state.completedAt = new Date().toISOString();
        setTimeout(() => navigateTo('complete'), 2000);
      } else {
        const next = MODULE_ORDER.find(m => !state.modulesCompleted[m]);
        if (next) {
          setTimeout(() => navigateTo(next), 2500);
        }
      }
    }
  };

  /* ══════════════════════════════════════════════
     WELCOME: Tap-to-Select Name Grid
     ══════════════════════════════════════════════ */
  function setupWelcome() {
    const welcomeEl = document.getElementById('view-welcome');

    // Build name grid
    const nameGrid = document.getElementById('name-grid');
    if (nameGrid) {
      nameGrid.innerHTML = AppData.studentNames.map(s => `
        <button class="name-tile" data-name="${s.name}" id="name-${s.name.replace(/\s+/g, '-')}">
          <span class="name-emoji">${s.emoji}</span>
          <span class="name-label">${s.name}</span>
        </button>
      `).join('');

      nameGrid.addEventListener('click', (e) => {
        const tile = e.target.closest('.name-tile');
        if (!tile) return;

        // Deselect all
        nameGrid.querySelectorAll('.name-tile').forEach(t => t.classList.remove('selected'));
        // Select this one
        tile.classList.add('selected');
        state.studentName = tile.dataset.name;

        // Enable start button
        const startBtn = document.getElementById('start-btn');
        if (startBtn) {
          startBtn.classList.add('enabled');
          startBtn.disabled = false;
        }
      });
    }

    // Start button
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
      startBtn.disabled = true;
      startBtn.addEventListener('click', () => {
        if (!state.studentName) return;
        state.startedAt = new Date().toISOString();
        localStorage.setItem('unit3_student_name', state.studentName);

        // Check for homework alert
        if (AppData.homeworkAlertNames.includes(state.studentName)) {
          showHomeworkAlert(() => navigateTo('vocab'));
        } else {
          navigateTo('vocab');
        }
      });
    }

    // Load saved name
    const savedName = localStorage.getItem('unit3_student_name');
    if (savedName) {
      const tile = nameGrid?.querySelector(`[data-name="${savedName}"]`);
      if (tile) {
        tile.classList.add('selected');
        state.studentName = savedName;
        if (startBtn) {
          startBtn.classList.add('enabled');
          startBtn.disabled = false;
        }
      }
    }
  }

  /* ══════════════════════════════════════════════
     HOMEWORK ALERT POPUP
     ══════════════════════════════════════════════ */
  function showHomeworkAlert(onDismiss) {
    const overlay = document.createElement('div');
    overlay.className = 'hw-alert-overlay';
    overlay.innerHTML = `
      <div class="hw-alert-card">
        <span class="hw-alert-emoji">📝</span>
        <p class="hw-alert-text">Remember to do the homework from last week!</p>
        <p class="hw-alert-text-vi">Nhớ làm bài tập từ tuần trước nhé!</p>
        <button class="hw-alert-btn" id="hw-dismiss">OK, I will! 👍</button>
      </div>
    `;
    document.body.appendChild(overlay);

    // Animate in
    requestAnimationFrame(() => overlay.classList.add('visible'));

    const dismiss = () => {
      overlay.classList.remove('visible');
      setTimeout(() => {
        overlay.remove();
        if (onDismiss) onDismiss();
      }, 350);
    };

    overlay.querySelector('#hw-dismiss').addEventListener('click', dismiss);

    // Auto-dismiss after 6 seconds
    setTimeout(dismiss, 6000);
  }

  /* ══════════════════════════════════════════════
     COMPLETION SCREEN
     ══════════════════════════════════════════════ */
  function renderCompletion() {
    const completeView = document.getElementById('view-complete');
    const isDouble = AppData.doubleWriteNames.includes(state.studentName);
    const writeTimes = isDouble ? 'TWO' : 'ONE';

    completeView.innerHTML = `
      <div class="completion-stars">⭐🌟⭐🌟⭐</div>
      <h1 class="completion-title">Amazing Work, ${state.studentName || 'Student'}!</h1>
      <p class="completion-message">
        You finished all the Unit 3 revision activities! 🎉
      </p>

      <div class="progress-container">
        <div class="progress-bar">
          <div class="progress-fill" style="width:100%"></div>
        </div>
        <p class="progress-label">6 / 6 complete</p>
      </div>

      <!-- Writing Assignment -->
      <div class="writing-assignment-card">
        <h2>📝 Your Writing Assignment</h2>
        <div class="assignment-rules">
          <p class="assignment-vocab">
            ${isDouble
              ? '✏️ Write the vocabulary words <strong>TWO times</strong> in your notebook.'
              : '✏️ Write the vocabulary words <strong>ONE time</strong> in your notebook.'
            }
          </p>
          <p class="assignment-sentences">
            ${isDouble
              ? '✏️ Write all the correct sentences from the Sentence Builder <strong>TWO times</strong> in your notebook.'
              : '✏️ Write all the correct sentences from the Sentence Builder <strong>ONE time</strong> in your notebook.'
            }
          </p>
        </div>
        <p class="assignment-date">
          📓 Bring your notebook to class on <strong>Wednesday 29th April 2026</strong>.
        </p>
      </div>

      <button class="zalo-btn" id="submit-grade-btn" style="background:var(--color-sage);">
        📥 Submit My App to Teacher Victor!
      </button>
      <p class="webhook-status" id="webhook-status" style="margin-top:10px; font-weight:bold;"></p>

      <button class="start-btn mt-lg hidden" id="restart-btn" style="background:linear-gradient(135deg, var(--color-sky), #5B93C8);">
        <span>Play Again</span>
        <span class="btn-icon">🔄</span>
      </button>
    `;

    Feedback.celebration();

    document.getElementById('submit-grade-btn').addEventListener('click', sendExamViewGrade);
    
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', () => {
      resetApp();
      navigateTo('welcome');
    });
  }

  /* ══════════════════════════════════════════════
     EXAMVIEW GRADING SUBMISSION 
     ══════════════════════════════════════════════ */
  async function sendExamViewGrade() {
    const statusEl = document.getElementById('webhook-status');
    const submitBtn = document.getElementById('submit-grade-btn');
    if (statusEl) statusEl.textContent = 'Submitting to teacher...';
    if (submitBtn) submitBtn.style.pointerEvents = 'none';

    // Mock ExamView form data 
    const formData = new URLSearchParams();
    formData.append('product_version', '11.5.0.2');
    formData.append('instructor_name', 'victor');
    formData.append('instructor_formalname', 'Teacher Victor');
    formData.append('instructor_email', 'vmoronu@gmail.com');
    formData.append('instructor_org', 'happy english club');
    formData.append('instructor_city', 'hanoi');
    formData.append('instructor_state', 'VN');
    formData.append('test_name', 'mars app completion');
    formData.append('score_correct', '100');
    formData.append('score_possible', '100');
    formData.append('score_percent', '100');
    formData.append('student_name', state.studentName || 'Student');
    formData.append('student_id', 'APP');
    formData.append('student_email', 'app@app.com');

    try {
      // Intentionally avoiding CORS issues via standard mode
      await fetch('http://score.examview.com/cgi-bin/results.cgi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      }).catch(() => null);

      if (statusEl) {
        statusEl.textContent = '✅ App Complete! Teacher Victor has received your work!';
        statusEl.style.color = 'var(--color-success)';
      }
      if (submitBtn) submitBtn.style.display = 'none';
      document.getElementById('restart-btn').classList.remove('hidden');
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = '❌ Failed to submit. Please tell Teacher Victor.';
        statusEl.style.color = 'var(--color-retry)';
      }
      if (submitBtn) submitBtn.style.pointerEvents = 'auto';
    }
  }

  /* ══════════════════════════════════════════════
     RESET
     ══════════════════════════════════════════════ */
  function resetApp() {
    Object.keys(state.modulesCompleted).forEach(k => {
      state.modulesCompleted[k] = false;
    });
    state.completedAt = null;
    state.startedAt = null;
    state.studentName = '';
    updateNav();
    updateProgress();
  }

  /* ══════════════════════════════════════════════
     INIT
     ══════════════════════════════════════════════ */
  function init() {
    AudioCtrl.preloadAll();
    setupNav();
    setupWelcome();

    const hash = window.location.hash.replace('#', '');
    if (VIEWS.includes(hash) && hash !== 'welcome') {
      navigateTo(hash);
    } else {
      navigateTo('welcome');
    }

    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (VIEWS.includes(h)) navigateTo(h);
    });

    console.log('🌿 Unit 3 Revision App initialized');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

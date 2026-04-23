/* ============================================================
   PROJECT.JS — Final Project Portfolio Upload
   Students demonstrate they have completed notebook tasks
   by uploading a picture of their physical work.
   ============================================================ */

window.ProjectModule = (() => {
  let container = null;
  let checks = { draw: false, write: false, read: false };
  let photoUploaded = false;

  function init(el) {
    container = el;
    checks = { draw: false, write: false, read: false };
    photoUploaded = false;
    render();
  }

  function destroy() {
    container = null;
  }

  function getProgress() {
    return photoUploaded && checks.draw && checks.write && checks.read ? 1 : 0;
  }

  function isComplete() {
    return photoUploaded && checks.draw && checks.write && checks.read;
  }

  function render() {
    if (!container) return;

    container.innerHTML = `
      <div class="section-header">
        <h1>📸 Show and Tell!</h1>
        <p class="subtitle">Upload a picture of your notebook to Teacher Victor</p>
      </div>

      <div class="project-checklist" style="max-width: 600px; margin: 0 auto; background: var(--bg-card); padding: 20px; border-radius: 16px; margin-top:20px; box-shadow: var(--shadow-sm);">
        <h2 style="margin-bottom: 20px; color: var(--color-plum);">My Checklist</h2>
        
        <label style="display:flex; align-items:center; gap: 15px; font-size: 1.2rem; cursor:pointer; margin-bottom: 15px;">
          <input type="checkbox" id="chk-draw" style="width: 24px; height: 24px;" ${checks.draw ? 'checked' : ''}>
          <span>🎨 I drew my classroom</span>
        </label>
        
        <label style="display:flex; align-items:center; gap: 15px; font-size: 1.2rem; cursor:pointer; margin-bottom: 15px;">
          <input type="checkbox" id="chk-write" style="width: 24px; height: 24px;" ${checks.write ? 'checked' : ''}>
          <span>✏️ I wrote my sentences in my notebook</span>
        </label>
        
        <label style="display:flex; align-items:center; gap: 15px; font-size: 1.2rem; cursor:pointer; margin-bottom: 15px;">
          <input type="checkbox" id="chk-read" style="width: 24px; height: 24px;" ${checks.read ? 'checked' : ''}>
          <span>🗣️ I read my story out loud to my parents</span>
        </label>
      </div>

      <div class="upload-section" style="max-width: 600px; margin: 30px auto; text-align: center; border: 3px dashed var(--color-sage); border-radius: 16px; padding: 40px;">
        <div id="upload-preview" style="font-size: 4rem; display: ${photoUploaded ? 'none' : 'block'};">📷</div>
        <img id="image-preview" src="" style="max-width: 100%; max-height: 200px; border-radius:10px; display: ${photoUploaded ? 'inline-block' : 'none'}; box-shadow: var(--shadow-sm);"/>
        
        <h3 id="upload-status" style="margin-top: 20px; color: ${photoUploaded ? 'var(--color-success)' : 'var(--color-sage)'}">
          ${photoUploaded ? "Looking great! ✅" : "Take a picture of your notebook!"}
        </h3>
        
        <label class="start-btn mt-md" style="cursor: pointer; background: ${photoUploaded ? 'var(--color-sky)' : 'var(--color-sage)'};">
          <span id="upload-btn-text">${photoUploaded ? 'Retake Photo 🔄' : 'Take a Photo 📸'}</span>
          <input type="file" accept="image/*" capture="environment" id="file-upload" style="display: none;">
        </label>
      </div>

      <button class="next-btn-mega" id="project-next" style="display: ${isComplete() ? 'flex' : 'none'};">
        Submit to Teacher ✅
      </button>
    `;

    document.getElementById('chk-draw').addEventListener('change', (e) => { checks.draw = e.target.checked; checkStatus(); });
    document.getElementById('chk-write').addEventListener('change', (e) => { checks.write = e.target.checked; checkStatus(); });
    document.getElementById('chk-read').addEventListener('change', (e) => { checks.read = e.target.checked; checkStatus(); });

    document.getElementById('file-upload').addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        photoUploaded = true;
        const reader = new FileReader();
        reader.onload = function(e) {
          document.getElementById('image-preview').src = e.target.result;
          render();
        }
        reader.readAsDataURL(e.target.files[0]);
      }
    });

    const nextBtn = document.getElementById('project-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (window.AppRouter) window.AppRouter.onModuleComplete('project');
      });
    }
  }

  function checkStatus() {
    const nextBtn = document.getElementById('project-next');
    if (isComplete()) {
      nextBtn.style.display = 'flex';
      nextBtn.classList.add('animate-success');
    } else {
      nextBtn.style.display = 'none';
      nextBtn.classList.remove('animate-success');
    }
  }

  return { init, destroy, getProgress, isComplete };
})();

(() => {
  const questionMenu = document.querySelector('.erm-question-menu');
  const compactLayout = matchMedia('(max-width: 900px)');
  const setQuestionMenu = () => { questionMenu.open = !compactLayout.matches; };
  setQuestionMenu();
  compactLayout.addEventListener('change', setQuestionMenu);

  const progress = document.querySelector('[data-erm-progress]');
  const questionId = progress.dataset.ermProgress;
  const doneBox = progress.querySelector('.done-box');
  const star = progress.querySelector('.save');
  const progressStatus = progress.querySelector('[role="status"]');
  const {ermAnswers:key,ermDone,ermSaved} = studyDataKeys;

  function showFlags() {
    try {
      const done = studyProgress.readFlags(ermDone);
      const saved = studyProgress.readFlags(ermSaved);
      doneBox.checked = done.includes(questionId);
      const starred = saved.includes(questionId);
      star.textContent = starred ? '★' : '☆';
      star.setAttribute('aria-pressed',String(starred));
    } catch {
      // Keep the displayed state if browser storage cannot be read.
    }
  }

  async function updateFlag(storageKey, enabled) {
    await recovery;
    try {
      const flags = new Set(studyProgress.readFlags(storageKey));
      if (enabled) flags.add(questionId);
      else flags.delete(questionId);
      localStorage.setItem(storageKey,JSON.stringify([...flags]));
      studyProgress.changed();
      progressStatus.textContent = '';
    } catch {
      studyProgress.changed(false);
      progressStatus.textContent = 'Could not save your progress on this device.';
    }
    showFlags();
  }

  const editors = [...document.querySelectorAll('[data-erm-answer]')].map(form=>({
    form,
    id: form.dataset.ermAnswer,
    input: form.querySelector('textarea'),
    status: form.querySelector('[role="status"]'),
    saved: ''
  }));
  const backup = document.getElementById('erm-backup');
  const backupStatus = document.getElementById('erm-backup-status');

  function readAnswers() {
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    return Object.fromEntries(Object.entries(data || {}).filter(([id,value])=>/^q\d+$/.test(id) && typeof value === 'string'));
  }

  function syncEditors(message) {
    try {
      const answers = readAnswers();
      for (const editor of editors) {
        if (editor.input.value !== editor.saved) continue;
        const previous = editor.saved;
        editor.saved = answers[editor.id] || '';
        editor.input.value = editor.saved;
        if (message && previous !== editor.saved) editor.status.textContent = message;
      }
    } catch {
      // Leave any entered text available if browser storage is blocked.
    }
  }

  showFlags();
  syncEditors();
  const recovery = studyProgress.restore().then(restored=>{
    showFlags();
    if (restored.includes('ermAnswers')) syncEditors('Answer restored from your local backup.');
  }).catch(()=>{});

  doneBox.addEventListener('change',()=>updateFlag(ermDone,doneBox.checked));
  star.addEventListener('click',()=>updateFlag(ermSaved,star.getAttribute('aria-pressed') !== 'true'));

  for (const editor of editors) {
    const {form,id,input,status} = editor;
    input.addEventListener('input',()=>{
      if (studyProfile.uid) {
        try {
          const answers=readAnswers();
          answers[id]=input.value;
          localStorage.setItem(key,JSON.stringify(answers));
          editor.saved=input.value;
          studyProgress.changed();
          status.textContent='Draft saved on this device.';
        } catch {
          studyProgress.changed(false);
          status.textContent='Could not save this draft. Keep a copy before leaving.';
        }
      } else status.textContent = input.value === editor.saved ? '' : 'Unsaved changes.';
    });
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      await recovery;
      try {
        const answers = readAnswers();
        answers[id] = input.value;
        localStorage.setItem(key,JSON.stringify(answers));
        studyProgress.changed();
        editor.saved = input.value;
        status.textContent = 'Answer saved on this device.';
      } catch {
        studyProgress.changed(false);
        status.textContent = 'Could not save the answer. Check that browser storage is enabled.';
      }
    });
  }

  window.addEventListener('storage',event=>{
    if (event.key === ermDone || event.key === ermSaved || event.key === null) showFlags();
    if (event.key === key || event.key === null) syncEditors('Saved answer updated from another tab.');
  });
  backup.addEventListener('click',async ()=>{
    backup.disabled = true;
    backupStatus.textContent = 'Saving backup…';
    try {
      await studyProgress.save();
      backupStatus.textContent = editors.some(editor=>editor.input.value !== editor.saved)
        ? 'Backup saved. Use Save answer to keep any unsaved changes.'
        : 'Backup saved on this device.';
    } catch {
      backupStatus.textContent = 'Could not save a backup. Check that cookies and browser storage are enabled.';
    } finally {
      backup.disabled = false;
    }
  });
})();

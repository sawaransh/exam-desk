(() => {
  const key = 'cognitive-exam-desk.theme.v1';
  const preference = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  const fontKey='exam-desk.font.v1';
  function readFont() {
    try { return localStorage.getItem(fontKey) || 'dm'; } catch { return 'dm'; }
  }
  root.dataset.font=readFont();
  window.addEventListener('storage',event=>{
    if (event.key===fontKey || event.key===null) root.dataset.font=readFont();
  });
  document.addEventListener('change',event=>{
    if(event.target.id!=='account-font') return;
    root.dataset.font=event.target.value;
    try {localStorage.setItem(fontKey,event.target.value);} catch {}
  });
  let toggle;
  let chosen = readTheme();

  function readTheme() {
    try {
      const value = localStorage.getItem(key);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const theme = chosen ?? (preference.matches ? 'dark' : 'light');
    const dark = theme === 'dark';
    root.dataset.theme = theme;
    chromeColor?.setAttribute('content',dark ? '#22252d' : '#f7f8fd');
    if (toggle) {
      toggle.setAttribute('aria-pressed',String(dark));
      const symbol=dark
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'
        : '<path d="M20.8 14.2A9 9 0 0 1 9.8 3.2a7.4 7.4 0 0 0 11 11Z"/>';
      toggle.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbol+'</svg>';
      toggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
  }

  applyTheme();
  document.addEventListener('DOMContentLoaded',()=>{
    toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    applyTheme();
    toggle.addEventListener('click',()=>{
      chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key,chosen); } catch {}
      applyTheme();
    });
  },{once:true});

  preference.addEventListener('change',()=>{
    if (!chosen) applyTheme();
  });
  window.addEventListener('storage',event=>{
    if (event.key !== key && event.key !== null) return;
    chosen = readTheme();
    applyTheme();
  });
})();

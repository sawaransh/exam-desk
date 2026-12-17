(() => {
  const {uid,prefix,key,read}=studyProfile;
  const drive=document.querySelector('.drive-indicator');
  if (!drive || location.protocol==='file:') return;
  const button=document.createElement('button');
  button.type='button';
  button.className='drive-indicator account-trigger';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML=`<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span></span>`;
  drive.after(button);
  // Keep the existing Drive status visible to guests who have connected it.
  function updateTrigger(){
    const useDrive=!uid && drive.dataset.state!=='local';
    drive.hidden=!useDrive;
    button.hidden=useDrive && !document.getElementById('subjects') && !document.getElementById('showcase');
  }
  new MutationObserver(updateTrigger).observe(drive,{attributes:true,attributeFilter:['data-state']});
  updateTrigger();
  const modal=document.createElement('dialog');
  modal.className='account-dialog';
  modal.setAttribute('aria-labelledby','account-title');
  modal.innerHTML=`
    <div class="account-top"><h2 id="account-title">Study account</h2><button class="secondary" aria-label="Close study account" type="button">×</button></div>
    <div class="account-body">
      <strong id="account-email"></strong>
      <p id="account-status" role="status"></p>
      <div class="font-setting" role="group" aria-label="Appearance">
        <label for="account-font">Site font</label>
        <select id="account-font"><option value="dm">DM Sans</option><option value="jakarta">Plus Jakarta Sans</option><option value="source">Source Sans 3</option></select>
      </div>
      <div id="account-login">
        <p>Sync your checks, stars, remarks, ERM drafts and formula quiz across devices. You can keep studying offline.</p>
        <label id="account-copy" hidden><input type="checkbox">Copy this browser’s guest progress into my account. Existing account notes take priority.</label>
        <button id="account-signin" class="secondary" disabled>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.29-2.66l-3.57-2.76c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11a6.62 6.62 0 0 1 0-4.22V7.05H2.16a11 11 0 0 0 0 9.9Z"/><path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.55 10.55 0 0 0 12 1a11 11 0 0 0-9.84 6.05l3.68 2.84C6.71 7.29 9.14 5.36 12 5.36Z"/></svg>
          Sign in with Google
        </button>
        <small>Sign-in is optional. Guest data stays separate unless you copy it. No Drive permission is required.</small>
      </div>
      <div id="account-active" hidden>
        <div class="account-actions"><button id="account-now" class="secondary backup-button">Sync now</button><button id="account-out" class="secondary">Sign out</button></div>
        <small>Changes save on this device first. Signing out returns you to guest mode. On a shared device, clear site data after syncing and signing out.</small>
      </div>
      <div class="account-links"><a href="drive-backup.html">Google Drive backup</a><a href="privacy.html">Privacy</a></div>
    </div>`;
  document.body.append(modal);
  const get=id=>modal.querySelector('#account-'+id);
  const signin=get('signin'), now=get('now'), leave=get('out'), copy=get('copy');
  const status=get('status'), email=get('email');
  let api, store, timer, busy, ready, retry=2000, signingOut=false, failed=false;
  const current=()=>!signingOut && uid && read()===uid && api?.user()?.uid===uid;
  function report(state,label,detail){
    button.dataset.state=state;
    button.querySelector('span').textContent=label;
    button.title=detail || 'Sign in with Google to sync progress';
    button.setAttribute('aria-label','Study account · '+button.title);
    status.textContent=detail;
    now.disabled=state==='syncing';
  }
  function guest(){
    get('login').hidden=false;
    get('active').hidden=true;
    report('local','Sign in','');
  }
  function showGuestChoice(){
    try{
      copy.hidden=!Object.values(studyProgress.snapshotLocal()).some(v=>v && typeof v==='object' && Object.keys(v).length) && !localStorage.getItem('exam-desk:c2c-formula-quiz:v2');
    }catch{copy.hidden=true;}
  }
  function open(){
    get('font').value=document.documentElement.dataset.font;
    get('font').dispatchEvent(new Event('change'));
    if(!modal.open) modal.showModal();
    if(!uid) showGuestChoice();
    init();
  }
  button.onclick=open;
  for(const link of document.querySelectorAll('[data-account]')) link.onclick=e=>{e.preventDefault();open();};
  const footer=document.querySelector('.desk-footer [data-account]');
  if(footer && !uid) footer.textContent='Sign in with Google';
  if(document.getElementById('drive-title')){
    const accountLink=document.createElement('button');
    accountLink.className='secondary';
    accountLink.textContent=uid?'Study account':'Sign in with Google';
    accountLink.onclick=open;
    document.querySelector('.erm-actions')?.prepend(accountLink);
  }
  modal.querySelector('.account-top button').onclick=()=>modal.close();
  function schedule(ms=1500){
    clearTimeout(timer);
    if (!uid || signingOut || failed) return;
    if(!navigator.onLine){report('offline','Offline','Offline. Changes will sync when you reconnect.');return;}
    if(ms>0) report('pending','Queued','Changes saved locally. Waiting to sync.');
    timer=setTimeout(()=>sync(),ms);
  }
  async function sync(force=false){
    if(!current() || !store || failed) return;
    if(busy) {if(force) await busy; else return;}
    if(!current()) return;
    clearTimeout(timer);
    if(!navigator.onLine){schedule();return;}
    report('syncing','Saving','Syncing progress…');
    const run=()=>store.sync(current,force);
    busy=(async()=>{
      try{
        if(navigator.locks) await navigator.locks.request(prefix+'sync',run);
        else await run();
        if(!current() || failed) return;
        retry=2000;
        if(store.pending()) {schedule();return;}
        const time=new Date(store.last()).toLocaleString();
        report('synced','Synced','Progress synced · '+time);
      }catch(e){
        if(!current())return;
        const problem=e.code==='permission-denied'?'Sync was denied. Sign in again or contact support.':
          e.message==='size'?'Your progress is too large to sync. Shorten long drafts.':
          e.message==='format'?'Unrecognized progress format. No cloud data was replaced.':
          e.code==='resource-exhausted'?'The free sync limit was reached. Try again later.':
          'Sync failed. Your local changes are queued.';
        report('retry','Retry',problem);
        if(!['size','format'].includes(e.message) && e.code!=='permission-denied'){
          retry=Math.min(300000,retry*2);
          timer=setTimeout(()=>sync(true),retry);
        }
      }
    })();
    try {await busy;} finally {busy=null;}
  }
  async function init(){
    if(ready) return ready;
    ready=(async()=>{
      try{
        if(!uid){
          localStorage.setItem('exam-desk.storage-check','1');
          localStorage.removeItem('exam-desk.storage-check');
        }
        api=await import('./firebase-account.js');
        await api.ready();
        if(!uid){
          await studyProgress.restore().catch(()=>{});
          showGuestChoice();
          signin.disabled=false;
          return;
        }
        if(!current()){
          if(read()===uid) localStorage.removeItem(key);
          location.reload();return;
        }
        email.textContent=api.user().email;
        store=api.store(uid,guestDataKeys,prefix);
        api.watch(user=>{
          if(!signingOut && user?.uid!==uid && read()===uid){
            localStorage.removeItem(key);
            location.reload();
          }
        });
        await studyProgress.restore().catch(()=>{});
        await sync();
      } catch(e){
        ready=null;
        report('retry',uid?'Retry':'Sign in','Cannot start Google sync. Check your connection and allow site storage, then reload.');
      }
    })();
    return ready;
  }
  signin.onclick=async()=>{
    signin.disabled=true;
    status.textContent='Waiting for Google…';
    try{
      const result=await api.login();
      const user=result.user.uid;
      if(!copy.hidden && copy.querySelector('input').checked) localStorage.setItem('exam-desk.user.'+user+'.import','1');
      localStorage.setItem(key,user);
      if (document.getElementById('showcase')) location.replace('desk.html');
      else location.reload();
    }catch(e){
      status.textContent=({
        'auth/popup-closed-by-user':'Sign-in cancelled. You’re still in guest mode.',
        'auth/popup-blocked':'Allow pop-ups for Exam Desk, then try again.',
        'auth/network-request-failed':'Google could not be reached. Check your connection.',
        'auth/unauthorized-domain':'This site is not authorized for Google sign-in.'
      })[e.code] || 'Sign-in did not finish. Try again or keep studying as a guest.';
      signin.disabled=false;
    }
  };
  now.onclick=()=>{
    if(failed) {status.textContent='Save your last edit on this device before retrying sync.';return;}
    if(store) sync(true);
    else init();
  };
  leave.onclick=async()=>{
    if(!api) {status.textContent='Reconnect and reload to finish signing out.';return;}
    leave.disabled=true;
    try{
      if(store?.pending() && navigator.onLine) await sync(true);
      if((!store || failed || store.pending()) && !confirm('Some changes may still be local. Sign out and resume syncing next time you sign in on this device?')) return;
      signingOut=true;
      await api.logout();
      if(read()===uid) localStorage.removeItem(key);
      location.reload();
    }catch{signingOut=false;status.textContent='Sign-out could not finish. Please try again.';}
    finally{leave.disabled=false;}
  };
  if(!uid){guest();return;}
  get('login').hidden=true;
  get('active').hidden=false;
  report('syncing','Checking','Checking your study account…');
  window.addEventListener('exam-desk-progress',e=>{
    failed=e.detail?.saved===false;
    if(failed) report('blocked','Blocked','Browser storage is full or blocked. Your last edit could not be saved.');
    else schedule();
  });
  window.addEventListener('offline',()=>schedule());
  window.addEventListener('online',()=>store?sync(true):init());
  window.addEventListener('storage',e=>{
    if(e.key===prefix+'checked' || Object.values(studyDataKeys).includes(e.key)) schedule(0);
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) {if(button.dataset.state==='pending') sync();}
    else if(store) sync();
    else init();
  });
  init();
})();

(() => {
  const clientId = typeof examDeskDriveClientId === 'string' ? examDeskDriveClientId : '';
  const status = document.getElementById('drive-status');
  const indicator = document.querySelector('.drive-indicator');
  const announcement = document.getElementById('drive-announcement');
  const indicatorStates = {
    local:['☁','Local','Drive backup is off. Progress stays in this browser.'],
    reconnect:['!','Reconnect','Reconnect Google Drive to resume automatic backup.'],
    blocked:['!','Blocked','Browser storage is blocked. Changes may not be saved.'],
    pending:['…','Queued','Changes are waiting for Drive backup.'],
    ready:['☁','Ready','Drive is connected. There is no progress to back up yet.'],
    syncing:['↑','Saving','Uploading study progress to Google Drive.'],
    synced:['✓','Saved','Current study progress is saved to Google Drive.'],
    offline:['–','Offline','Offline. Drive backup will resume when you are back online.'],
    retry:['↻','Retry','Drive backup failed. Exam Desk will retry automatically.'],
    paused:['Ⅱ','Paused','Drive backup is paused while you preview a restore.']
  };
  const connect = document.getElementById('drive-connect');
  const disconnect = document.getElementById('drive-disconnect');
  const restore = document.getElementById('drive-restore');
  const preview = document.getElementById('drive-preview');
  const picker = document.getElementById('drive-file');
  const apply = document.getElementById('drive-apply');
  const credentialKey = studyProfile.prefix+'exam-desk.drive.session.v1';
  const connectionKey = studyProfile.prefix+'exam-desk.drive.connection.v1';
  const sentKey = studyProfile.prefix+'exam-desk.drive.sent.v1';
  const sentAtKey = studyProfile.prefix+'exam-desk.drive.sent-at.v1';
  const deviceKey = studyProfile.prefix+'exam-desk.drive.device.v1';
  const api = 'https://www.googleapis.com/drive/v3';
  const uploadApi = 'https://www.googleapis.com/upload/drive/v3/files';
  const scope = 'https://www.googleapis.com/auth/drive.appdata';
  const labels = {
    saved:'Saved exam questions',
    done:'Completed exam questions',
    remarks:'Exam question remarks',
    diagramStars:'UCS 420 diagram stars',
    ucs503DiagramStars:'UCS 503 diagram stars',
    ucs553DiagramStars:'UCS 553 diagram stars',
    mlDiagramStars:'UML 501 diagram stars',
    c2cDiagramStars:'C2C diagram stars',
    caoDiagramStars:'UCS 510 diagram stars',
    ermDiagramStars:'ERM diagram stars',
    ermAnswers:'ERM answers',
    ermSaved:'Saved ERM questions',
    ermDone:'Completed ERM questions'
  };
  for (const course of pathway.courses) {
    if (course.pages.diagrams) labels[diagramField(course.prefix)] ??= course.code+' diagram stars';
  }
  const fields = Object.keys(labels);
  let credentials;
  let connection;
  let device;
  let tokenClient;
  let timer;
  let expiryTimer;
  let saving = false;
  let restoring = false;
  let shown;
  let storageFailed = false;

  function backupStatus(state) {
    if (!indicator) return;
    if (storageFailed) state = 'blocked';
    const [symbol,label,description] = indicatorStates[state];
    let detail = description;
    if (state === 'synced') {
      const last = Number(sessionStorage.getItem(sentAtKey));
      if (last) detail += ' Last backup ' + new Date(last).toLocaleString() + '.';
    }
    indicator.querySelector('.drive-indicator-icon').textContent = symbol;
    indicator.querySelector('.drive-indicator-label').textContent = label;
    indicator.dataset.state = state;
    indicator.title = detail;
    indicator.setAttribute('aria-label',detail);
    if (announcement.textContent !== description) announcement.textContent = description;
  }

  function message(text) {
    if (status) status.textContent = text;
  }

  if (!/^[\w.-]+\.apps\.googleusercontent\.com$/.test(clientId)) {
    if (connect) connect.disabled = true;
    message('Google Drive setup is pending. Your progress still saves locally.');
    return;
  }

  try {
    device = localStorage.getItem(deviceKey);
    if (!device) {
      device = crypto.randomUUID();
      localStorage.setItem(deviceKey,device);
    }
    connection = localStorage.getItem(connectionKey);
    credentials = JSON.parse(sessionStorage.getItem(credentialKey) || 'null');
    // Preserve an active Drive session from versions without a remembered preference.
    if (connection === null && credentials?.token) {
      connection = crypto.randomUUID();
      localStorage.setItem(connectionKey,connection);
      credentials.connection = connection;
      sessionStorage.setItem(credentialKey,JSON.stringify(credentials));
    }
    if (!credentials?.token || credentials.connection !== connection || connection === 'off') {
      credentials = null;
      sessionStorage.removeItem(credentialKey);
    }
  } catch {
    if (connect) connect.disabled = true;
    backupStatus('blocked');
    message('Drive backup needs browser storage. Your browser is blocking access.');
    return;
  }

  const enabled = ()=>Boolean(connection && connection !== 'off');
  const connected = ()=>enabled() && credentials?.expires > Date.now();
  const reconnectMessage = 'Drive backup is enabled. Reconnect Google Drive to resume. Progress is saved on this device.';
  const localReady = studyProgress.restore().catch(()=>{});

  function controls() {
    if (!connect) return;
    connect.disabled = !tokenClient || connected();
    connect.textContent = enabled() && !connected() ? 'Reconnect Google Drive' : 'Connect Google Drive';
    restore.disabled = !connected() || !navigator.onLine;
    disconnect.hidden = !enabled();
  }

  function loseConnection(text, state = 'reconnect') {
    credentials = null;
    sessionStorage.removeItem(credentialKey);
    sessionStorage.removeItem(sentKey);
    sessionStorage.removeItem(sentAtKey);
    clearTimeout(timer);
    clearTimeout(expiryTimer);
    closePreview();
    controls();
    backupStatus(state);
    message(text);
  }

  function watchExpiry() {
    clearTimeout(expiryTimer);
    if (!connected()) return;
    expiryTimer = setTimeout(()=>{
      loseConnection(reconnectMessage);
    },credentials.expires-Date.now());
  }

  async function drive(url,options = {}) {
    if (!connected()) throw new Error('Drive connection expired');
    const active = credentials;
    const response = await fetch(url,{
      ...options,
      headers:{...options.headers,Authorization:'Bearer '+active.token}
    });
    if (credentials !== active) throw new Error('Drive connection changed');
    if (response.status === 401) loseConnection(reconnectMessage);
    if (!response.ok) throw new Error('Google Drive returned '+response.status);
    return response.json();
  }

  async function listFiles(onlyThisDevice = false) {
    const conditions = ["trashed = false","appProperties has { key='examDesk' and value='progress-v1' }"];
    if (onlyThisDevice) conditions.push(`appProperties has { key='device' and value='${device}' }`);
    const query = new URLSearchParams({
      spaces:'appDataFolder',q:conditions.join(' and '),pageSize:'100',orderBy:'modifiedTime desc',
      fields:'nextPageToken,files(id,modifiedTime,appProperties)'
    });
    const files = [];
    let page;
    do {
      if (page) query.set('pageToken',page);
      const result = await drive(`${api}/files?${query}`);
      files.push(...result.files);
      page = result.nextPageToken;
    } while (page);
    return files;
  }

  async function storeSnapshot(snapshot,content) {
    const file = (await listFiles(true))[0];
    if (file) {
      await drive(`${uploadApi}/${encodeURIComponent(file.id)}?uploadType=media&fields=id`,{
        method:'PATCH',headers:{'Content-Type':'application/json'},body:content
      });
      return;
    }
    const boundary = 'exam-desk-'+crypto.randomUUID();
    const metadata = JSON.stringify({
      name:'Exam Desk progress.json',mimeType:'application/json',parents:['appDataFolder'],
      appProperties:{examDesk:'progress-v1',device}
    });
    const body = [
      '--'+boundary,'Content-Type: application/json; charset=UTF-8','',metadata,
      '--'+boundary,'Content-Type: application/json','',JSON.stringify(snapshot),'--'+boundary+'--',''
    ].join('\r\n');
    await drive(uploadApi+'?uploadType=multipart&fields=id',{
      method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body
    });
  }

  function schedule(delay = 1500) {
    clearTimeout(timer);
    if (!connected()) {
      backupStatus(enabled() ? 'reconnect' : 'local');
      return;
    }
    if (restoring) return;
    if (!navigator.onLine) {
      backupStatus('offline');
      return;
    }
    if (delay < 30000) backupStatus('pending');
    timer = setTimeout(sync,delay);
  }

  async function sync() {
    if (!connected() || !navigator.onLine || restoring || saving) return;
    saving = true;
    let retry = 1500;
    let finished = false;
    try {
      await localReady;
      if (restoring || !connected()) return;
      const run = async()=>{
        if (restoring || !connected() || !navigator.onLine) return;
        const active = credentials;
        const snapshot = studyProgress.snapshotLocal();
        if (!fields.some(field=>field in snapshot)) {
          backupStatus('ready');
          return;
        }
        const content = JSON.stringify(snapshot);
        const signature = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(content)))).join('.');
        if (sessionStorage.getItem(sentKey) === signature) {
          finished = content !== JSON.stringify(studyProgress.snapshotLocal());
          if (finished || restoring || !navigator.onLine) return;
          backupStatus('synced');
          message('Progress backed up to Drive.');
          return;
        }
        backupStatus('syncing');
        message('Backing up progress to Drive…');
        await storeSnapshot(snapshot,content);
        if (credentials !== active) return;
        sessionStorage.setItem(sentKey,signature);
        sessionStorage.setItem(sentAtKey,String(Date.now()));
        finished = content !== JSON.stringify(studyProgress.snapshotLocal());
        if (!restoring && navigator.onLine && !finished) {
          backupStatus('synced');
          message('Progress backed up to Drive.');
        }
      };
      // Keep writes serialized across tabs for the same browser device.
      if (navigator.locks) await navigator.locks.request('exam-desk-drive-'+device,run);
      else await run();
    } catch {
      if (connected() && !restoring) {
        backupStatus(navigator.onLine ? 'retry' : 'offline');
        message('Drive backup is paused. Your changes are saved locally. Exam Desk will retry.');
      }
      retry = 30000;
      finished = true;
    } finally {
      saving = false;
      if (finished) schedule(retry);
    }
  }

  function validate(snapshot) {
    if (snapshot?.version !== 1 || !fields.some(field=>field in snapshot)) throw new Error('Unknown backup format');
    for (const name of fields) {
      if (!(name in snapshot)) continue;
      const value = snapshot[name];
      const isTextMap = name === 'remarks' || name === 'ermAnswers';
      if (isTextMap && (!value || typeof value !== 'object' || Array.isArray(value))) throw new Error('Invalid backup');
      if (!isTextMap && !Array.isArray(value)) throw new Error('Invalid backup');
      if (Object.values(value).some(item=>typeof item !== 'string')) throw new Error('Invalid backup');
    }
    return snapshot;
  }

  function closePreview() {
    restoring = false;
    shown = null;
    if (preview) preview.hidden = true;
  }

  async function readPreview() {
    shown = null;
    apply.disabled = true;
    const id = picker.value;
    const list = document.getElementById('drive-preview-counts');
    list.replaceChildren();
    message('Loading backup preview…');
    try {
      const candidate = validate(await drive(`${api}/files/${encodeURIComponent(id)}?alt=media`));
      if (!restoring || picker.value !== id) return;
      const current = studyProgress.snapshotLocal();
      for (const name of fields.filter(field=>field in candidate)) {
        const line = document.createElement('li');
        line.textContent = `${labels[name]} · on this device: ${Object.keys(current[name] || {}).length} · in backup: ${Object.keys(candidate[name]).length}`;
        list.append(line);
      }
      shown = candidate;
      apply.disabled = false;
      message('Review the counts before applying this backup.');
    } catch {
      if (connected()) message('This backup could not be opened. Choose another backup or reconnect Drive.');
    }
  }

  if (connect) {
    controls();
    if (connected()) message('Drive is connected. Changes back up automatically.');
    else message(enabled() ? reconnectMessage : 'Progress is saved locally. Connect Drive to enable automatic backup.');
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = ()=>{
      tokenClient = google.accounts.oauth2.initTokenClient({
        client_id:clientId,scope,
        callback(response) {
          if (response.error || !google.accounts.oauth2.hasGrantedAllScopes(response,scope)) {
            message('Drive access was not granted. Your progress stays on this device.');
            return;
          }
          const nextConnection = crypto.randomUUID();
          const nextCredentials = {
            token:response.access_token,
            expires:Date.now()+Number(response.expires_in)*1000-15000,
            connection:nextConnection
          };
          try {
            sessionStorage.setItem(credentialKey,JSON.stringify(nextCredentials));
            localStorage.setItem(connectionKey,nextConnection);
          } catch {
            loseConnection('Could not save the Drive connection in this browser.');
            return;
          }
          connection = nextConnection;
          credentials = nextCredentials;
          sessionStorage.removeItem(sentKey);
          sessionStorage.removeItem(sentAtKey);
          controls();
          watchExpiry();
          message('Drive connected. Backups run automatically while connected.');
          schedule(2000);
        },
        error_callback() { message('Google sign-in was closed or blocked. Your progress stays on this device.'); }
      });
      controls();
    };
    script.onerror = ()=>message('Google sign-in could not load. Your progress stays on this device.');
    document.head.append(script);
    connect.addEventListener('click',()=>tokenClient.requestAccessToken({prompt:'select_account'}));
    disconnect.addEventListener('click',()=>{
      localStorage.setItem(connectionKey,'off');
      connection = 'off';
      loseConnection('Drive disconnected. Progress is saved locally.','local');
    });
    restore.addEventListener('click',async ()=>{
      restoring = true;
      backupStatus('paused');
      restore.disabled = true;
      clearTimeout(timer);
      try {
        await localReady;
        const backupFiles = await listFiles();
        if (!restoring) return;
        if (!backupFiles.length) {
          closePreview();
          message('There is no Exam Desk backup in this Google Drive account.');
          return;
        }
        picker.replaceChildren(...backupFiles.map(file=>{
          const date = new Date(file.modifiedTime).toLocaleString();
          const location = file.appProperties?.device === device ? 'this browser' : 'another browser';
          return new Option(`${date} · ${location}`,file.id);
        }));
        picker.value = (backupFiles.find(file=>file.appProperties?.device !== device) || backupFiles[0]).id;
        preview.hidden = false;
        await readPreview();
      } catch {
        closePreview();
        if (connected()) message('Could not list Drive backups. Your local progress was not changed.');
      } finally {
        controls();
        if (!restoring) schedule();
      }
    });
    picker.addEventListener('change',readPreview);
    document.getElementById('drive-cancel').addEventListener('click',()=>{
      closePreview();
      message('Restore canceled.');
      schedule();
    });
    apply.addEventListener('click',()=>{
      if (!shown) return;
      try {
        for (const field of fields.filter(name=>name in shown)) {
          localStorage.setItem(studyDataKeys[field],JSON.stringify(shown[field]));
        }
        studyProgress.changed();
        closePreview();
        message('Backup restored to this browser.');
        schedule();
      } catch {
        studyProgress.changed(false);
        message('Browser storage blocked part of the restore. Review your progress before retrying.');
      }
    });
  }

  window.addEventListener('exam-desk-progress',event=>{
    storageFailed = event?.detail?.saved === false;
    if (storageFailed) backupStatus('blocked');
    schedule();
  });
  window.addEventListener('storage',event=>{
    if (event.key === connectionKey || event.key === null) {
      const next = localStorage.getItem(connectionKey);
      if (connection !== next) {
        connection = next;
        if (enabled()) loseConnection(reconnectMessage);
        else loseConnection('Drive disconnected. Progress is saved locally.','local');
      }
    }
    if (Object.values(studyDataKeys).includes(event.key)) schedule();
  });
  window.addEventListener('online',()=>{ controls(); schedule(0); });
  window.addEventListener('offline',()=>{
    controls();
    if (connected()) {
      backupStatus('offline');
      message('Offline. Progress saves locally and will back up when the connection returns.');
    }
  });
  watchExpiry();
  schedule(0);
})();

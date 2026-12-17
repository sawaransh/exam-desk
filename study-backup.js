// Resolve once per page so a switch in another tab cannot redirect pending writes.
const studyProfile = (() => {
  const key='exam-desk.active-profile.v1';
  function read() {
    try {
      const id=localStorage.getItem(key);
      return /^[a-zA-Z0-9_-]{1,128}$/.test(id || '') ? id : '';
    } catch { return ''; }
  }
  const uid=read();
  const prefix=uid?'exam-desk.user.'+uid+'.':'';
  const check=()=>{if(read()!==uid) location.reload();};
  window.addEventListener('storage',event=>{if(!event.key || event.key===key) check();});
  window.addEventListener('pageshow',check);
  return {uid,prefix,key,read};
})();

const studyBackup = (() => {
  const cookie = studyProfile.prefix+'cced_progress_v1';
  const backupLifetimeSeconds = 31536000;
  const offlineKey = studyProfile.prefix+'cognitive-exam-desk.backup.v1';
  const database = studyProfile.prefix+'cognitive-exam-desk.backup';
  const storeName = 'local';
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let connection;

  function openStore() {
    if (!connection) {
      connection = new Promise((resolve,reject) => {
        const request = indexedDB.open(database,1);
        request.onupgradeneeded = () => request.result.createObjectStore(storeName);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
        request.onblocked = () => reject(new Error('Browser storage is blocked'));
      }).catch(error => {
        connection = null;
        throw error;
      });
    }
    return connection;
  }

  async function read(key) {
    const db = await openStore();
    return new Promise((resolve,reject) => {
      const request = db.transaction(storeName).objectStore(storeName).get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function keep(key,value,reuse) {
    const db = await openStore();
    return new Promise((resolve,reject) => {
      const transaction = db.transaction(storeName,'readwrite');
      const store = transaction.objectStore(storeName);
      transaction.oncomplete = () => resolve(value);
      transaction.onabort = () => reject(transaction.error);
      if (reuse) {
        const request = store.get(key);
        request.onsuccess = () => {
          if (request.result) value = request.result;
          else store.put(value,key);
        };
      } else {
        store.put(value,key);
      }
    });
  }

  function readCookie() {
    const prefix = cookie + '=';
    return document.cookie.split('; ').find(item=>item.startsWith(prefix))?.slice(prefix.length);
  }

  async function transform(bytes,stream) {
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  }

  function encode(bytes) {
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  }

  function decode(value) {
    return Uint8Array.from(atob(value.replaceAll('-','+').replaceAll('_','/')),char=>char.charCodeAt(0));
  }

  return {
    async save(snapshot) {
      const json = JSON.stringify(snapshot);
      if (location.protocol === 'file:') {
        localStorage.setItem(offlineKey,json);
        return;
      }
      let key = await read('key');
      if (!key) {
        key = await keep('key',await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']),true);
      }
      const bytes = encoder.encode(json);
      const compressed = typeof CompressionStream === 'function';
      const payload = compressed ? await transform(bytes,new CompressionStream('gzip')) : bytes;
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const encrypted = new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,payload));
      const packed = [compressed?'z':'r',encode(iv),encode(encrypted)].join('.');
      // Keep large snapshots on this device when the encrypted payload outgrows one cookie.
      const value = packed.length > 3500 ? 'local' : packed;
      if (value === 'local') await keep('large-backup',packed,false);
      // The encrypted snapshot stays available if the GitHub Pages path changes.
      await keep('portable-backup',{packed,expires:Date.now()+backupLifetimeSeconds*1000},false);
      const path = new URL('.',location.href).pathname;
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${cookie}=${value}; Path=${path}; Max-Age=${backupLifetimeSeconds}; SameSite=Strict${secure}`;
      if (readCookie() !== value) throw new Error('The browser did not accept the backup cookie');
    },
    async load() {
      if (location.protocol === 'file:') return JSON.parse(localStorage.getItem(offlineKey) || 'null');
      const pointer = readCookie();
      let packed;
      if (pointer) packed = pointer === 'local' ? await read('large-backup') : pointer;
      else {
        const portable = await read('portable-backup');
        if (portable?.expires > Date.now()) packed = portable.packed;
      }
      if (!packed) return null;
      const key = await read('key');
      if (!key || !packed) return null;
      const [type,nonce,ciphertext] = packed.split('.');
      const bytes = new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(nonce)},key,decode(ciphertext)));
      const payload = type === 'z' ? await transform(bytes,new DecompressionStream('gzip')) : bytes;
      return JSON.parse(decoder.decode(payload));
    }
  };
})();

const guestDataKeys = {
  saved: 'cognitive-exam-desk.saved.v1',
  done: 'cognitive-exam-desk.done.v1',
  remarks: 'cognitive-exam-desk.remarks.v1',
  diagramStars: 'cognitive-exam-desk.diagram-stars.v1',
  ucs503DiagramStars: 'cognitive-exam-desk.ucs503-diagram-stars.v1',
  ucs553DiagramStars: 'cognitive-exam-desk.ucs553-diagram-stars.v1',
  mlDiagramStars: 'cognitive-exam-desk.ml-diagram-stars.v1',
  c2cDiagramStars: 'cognitive-exam-desk.c2c-diagram-stars.v1',
  caoDiagramStars: 'cognitive-exam-desk.cao-diagram-stars.v1',
  ermDiagramStars: 'cognitive-exam-desk.erm-diagram-stars.v1',
  ermAnswers: 'cognitive-exam-desk.erm-answers.v1',
  ermSaved: 'cognitive-exam-desk.erm-saved.v1',
  ermDone: 'cognitive-exam-desk.erm-done.v1'
};

// Preserve legacy fields and their order in existing backup snapshots.
for (const {prefix,diagrams} of Object.values(curriculum.courses)) {
  if (diagrams!==false) guestDataKeys[diagramField(prefix)] ??= 'cognitive-exam-desk.'+prefix+'diagram-stars.v1';
}

const studyDataKeys = Object.fromEntries(Object.entries(guestDataKeys).map(([field,key])=>[field,studyProfile.prefix+key]));

const studyProgress = (() => {
  const fields = Object.entries(studyDataKeys);
  let recovery;

  function valid(field,data) {
    if (field === 'remarks' || field === 'ermAnswers') {
      return data && typeof data === 'object' && !Array.isArray(data);
    }
    return Array.isArray(data);
  }

  async function recover() {
    const missing = fields.filter(([,key])=>localStorage.getItem(key) === null);
    if (!missing.length) return [];
    const snapshot = await studyBackup.load();
    if (snapshot?.version !== 1) return [];
    const restored = [];
    for (const [field,key] of missing) {
      const data = snapshot[field];
      // An existing value, including an empty list, may be newer than the backup.
      if (!valid(field,data) || localStorage.getItem(key) !== null) continue;
      localStorage.setItem(key,JSON.stringify(data));
      if (Object.keys(data).length) restored.push(field);
    }
    return restored;
  }

  function restore() {
    if (!recovery) recovery = recover().finally(()=>{ recovery = null; });
    return recovery;
  }

  function snapshotLocal(fallback = {}) {
    const snapshot = {version:1};
    for (const [field,key] of fields) {
      let value;
      try { value = JSON.parse(localStorage.getItem(key)); } catch {}
      const data = valid(field,value) ? value : fallback[field];
      if (valid(field,data)) snapshot[field] = data;
    }
    return snapshot;
  }

  async function save(fallback = {}) {
    await restore().catch(()=>{});
    await studyBackup.save(snapshotLocal(fallback));
  }

  function readFlags(key) {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(stored) ? stored : [];
  }

  function changed(saved = true) {
    window.dispatchEvent(new CustomEvent('exam-desk-progress',{detail:{saved}}));
  }

  return {restore,save,snapshotLocal,readFlags,changed};
})();

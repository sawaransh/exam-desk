(() => {
  const course = pathway.courses.find(c=>c.id===document.body.dataset.finderSubject);
  const button = document.getElementById('course-zip');
  const label = button.querySelector('span');
  const cancel = document.getElementById('course-zip-cancel');
  const status = document.getElementById('course-zip-status');
  const clean = value=>value.replace(/[\\/:*?"<>|]/g,' - ').replace(/\s+/g,' ').trim().replace(/[. ]+$/,'');
  const number = i=>String(i+1).padStart(2,'0');
  let active, downloadUrl;

  // Preserve the lecture tables as standalone HTML, including native MathML.
  function formulaPage(sheet, pdfs) {
    const article=document.createElement('article');
    article.append(sheet.querySelector('h2'),sheet.querySelector('.lecture-formula-content'));
    for (const link of article.querySelectorAll('a[href]')) {
      const url = new URL(link.getAttribute('href'),location.href);
      const pdf = pdfs.get(url.searchParams.get('deck'));
      if (pdf) link.href = './'+encodeURIComponent(pdf)+'#page='+Number(url.searchParams.get('slide'));
      else if (url.pathname.endsWith('/FluorCo_Formula_Sheet.pdf')) link.href='./FluorCo_Formula_Sheet.pdf';
      else link.href=url.href;
    }
    return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
      '<title>UTD 004 · Exam Desk formulas</title><style>body{font:16px/1.5 system-ui;margin:3% auto;width:94%;max-width:1100px;color:#20283e}'+
      'summary{font-weight:bold;cursor:pointer;margin:1em 0}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:12px;border-bottom:1px solid #ccd2dc}'+
      '.lecture-formula-scroll{overflow:auto}.formula-explanation,.formula-math-line{display:block;font-weight:400;margin:.4em 0}a{margin-right:.6em}</style>'+
      '<body>'+article.outerHTML+'</body></html>';
  }

  async function materials(signal) {
    const response = await fetch(course.pages.lectures,{signal});
    if (!response.ok) throw new Error('Could not open the lecture library');
    const library = new DOMParser().parseFromString(await response.text(),'text/html');
    if (!library.getElementById('lecture-pdf') || !lectureCatalog.length) throw new Error('Lecture library unavailable');
    const originals = library.getElementById('lecture-original');
    const files = [], pdfs = new Map();
    for (const [i,deck] of lectureCatalog.entries()) {
      const folder = deck.group ? clean(deck.group)+'/' : '';
      const name = folder+number(i)+' - '+clean(deck.title);
      const pdf = course.id==='ucs421' ? 'erm-assets/'+encodeURIComponent(deck.filename) : 'lecture-pdfs/'+deck.id+'.pdf';
      files.push({name:name+'.pdf',url:pdf});
      pdfs.set(deck.id,name+'.pdf');
      const ext = deck.filename.match(/\.pptx?$/i)?.[0].toLowerCase();
      if (originals && ext) files.push({name:name+ext,url:'lecture-originals/'+deck.id+ext});
    }
    const rmd = library.querySelector('.rmd-source');
    if (rmd) files.push({name:'RMD Notes/Sources',url:rmd.getAttribute('href'),extract:true});
    if (library.getElementById('lecture-formula-button')) {
      const sheets = library.querySelectorAll('dialog[data-formula-deck]');
      if (!sheets.length) throw new Error('Formula sheets unavailable');
      for (const sheet of sheets) {
        const name = pdfs.get(sheet.dataset.formulaDeck).replace(/\.pdf$/,' - Formulas.html');
        files.push({name,text:formulaPage(sheet,pdfs)});
      }
      files.push({name:'FluorCo_Formula_Sheet.pdf',url:'resources/FluorCo_Formula_Sheet.pdf'});
    }
    if (library.getElementById('java-task')) {
      for (const q of questions) {
        if (!q.paper.key && q.file && q.data) {
          files.push({name:'Java practice/'+clean(q.paper.name)+'/'+clean(q.file),text:q.data+'\n'});
        }
      }
    }
    return files;
  }

  function reset() {
    active?.controller.abort();
    active?.worker?.terminate();
    active = null;
    cancel.hidden = true;
    button.disabled = false;
    label.textContent = 'Download lectures (.zip)';
  }
  function release() {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    downloadUrl = null;
  }
  function finish(blob) {
    release();
    downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = course.id.toUpperCase()+' - '+clean(course.name)+'.zip';
    link.textContent = 'Save ZIP again';
    status.replaceChildren('Ready · '+(blob.size/1e6).toFixed(1)+' MB · ',link);
    link.click();
  }
  function fail(message) {
    reset();
    status.textContent = message+'. Try again.';
  }
  button.onclick = async ()=>{
    const job = {controller:new AbortController()};
    active = job;
    release();
    status.textContent = '';
    button.disabled = true;
    cancel.hidden = false;
    label.textContent = 'Preparing ZIP…';
    try {
      const files = await materials(job.controller.signal);
      if (active!==job) return;
      const worker = job.worker = new Worker('course-zip-worker.js?v=1');
      worker.onerror = ()=>{ if (active===job) fail('Could not prepare ZIP'); };
      worker.onmessage = ({data})=>{
        if (active!==job) return;
        if (data.error) return fail(data.error);
        if (data.blob) {
          reset();
          finish(data.blob);
        } else {
          label.textContent = 'Preparing ZIP · '+data.completed+' / '+data.total;
        }
      };
      worker.postMessage(files);
    } catch {
      if (active===job) fail('Could not load lecture materials');
    }
  };
  cancel.onclick = ()=>{
    reset();
    status.textContent = 'Download cancelled';
    button.focus();
  };
  window.addEventListener('pagehide',()=>{
    reset();
    release();
    status.textContent='';
  });
})();

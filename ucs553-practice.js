(() => {
  const el = name=>document.getElementById('java-'+name);
  const view = document.querySelector('.java-main');
  const unitNames = ['Foundations','Exceptions and collections','Files and logging','JDBC','JavaFX'];
  const paperKey = q=>q.paper.key || 'practice';
  const inPaper = key=>questions.filter(q=>paperKey(q)===key);
  let current, pool, downloadUrl, copyTimer;
  const temporary = new Map();
  function read(field) {
    const fallback = field==='remarks' ? {} : [];
    if (temporary.has(field)) return temporary.get(field);
    try {
      const val = JSON.parse(localStorage.getItem(studyDataKeys[field]));
      if (field==='remarks') return val && typeof val==='object' && !Array.isArray(val) ? val : fallback;
      return Array.isArray(val) ? val : [];
    } catch { return fallback; }
  }
  function save(field,value) {
    let ok = true;
    try {
      localStorage.setItem(studyDataKeys[field],JSON.stringify(value));
      temporary.delete(field);
    } catch {
      temporary.set(field,value);
      ok = false;
    }
    el('status').textContent = ok ? 'Saved on this device' : 'Storage unavailable. Changes last only until you leave this page.';
    studyProgress.changed(ok);
  }
  function toggle(field) {
    const set = new Set(read(field));
    if (set.has(current.id)) set.delete(current.id);
    else set.add(current.id);
    save(field,[...set]);
  }
  function index() {
    const list = el('list'), picker = el('picker');
    const query = el('filter').value.trim().toLowerCase();
    const done = new Set(read('done')), saved = new Set(read('saved'));
    const match = pool.filter(q=>['Q'+q.number,q.subtopic,q.file,q.prompt,q.given,q.source,q.paper.name,...q.topics].join(' ').toLowerCase().includes(query));
    list.replaceChildren();
    picker.replaceChildren();
    let unit;
    for (const q of match) {
      if (!q.paper.key && q.paper.name!==unit) {
        unit = q.paper.name;
        const heading = document.createElement('h3');
        heading.textContent = unit+' · '+unitNames[Number(unit.slice(-1))-1];
        list.append(heading);
      }
      const link = document.createElement('a');
      link.href = '?question='+q.id;
      if (q===current) link.setAttribute('aria-current','page');
      const status = (done.has(q.id)?'✓ ':'')+(saved.has(q.id)?'★ ':'');
      const label = 'Q'+q.number+' · '+q.subtopic;
      link.textContent = status+label;
      link.dataset.id = q.id;
      list.append(link);
      picker.add(new Option(status+label,q.id));
    }
    if (!match.length) list.textContent = 'No matching questions.';
    if (!match.includes(current)) picker.add(new Option(match.length?'Choose a question':'No matching questions',''),0);
    picker.value = match.includes(current) ? current.id : '';
    picker.disabled = !match.length;
    el('total').textContent = pool.filter(q=>done.has(q.id)).length+' / '+pool.length+' done';
    el('done').checked = done.has(current.id);
    el('star').textContent = saved.has(current.id) ? '★' : '☆';
    el('star').setAttribute('aria-pressed',String(saved.has(current.id)));
  }
  function refresh() {
    index();
    if (document.activeElement!==el('notes')) el('notes').value = read('remarks')[current.id] || '';
  }
  function render(q) {
    const key = paperKey(q);
    if (!current || key!==paperKey(current)) {
      el('filter').value = '';
      pool = inPaper(key);
      for (const tab of el('sets').children) {
        if (tab.dataset.paper===key) tab.setAttribute('aria-current','page');
        else tab.removeAttribute('aria-current');
      }
    }
    current = q;
    const i = pool.indexOf(q);
    el('preview').hidden = !q.paper.key;
    el('given').parentElement.hidden = !q.given;
    el('given').replaceChildren(javaReader.highlight(q.given || ''));
    el('program').closest('.java-code').hidden = !q.data;
    el('result').hidden = el('output').hidden = !q.output;
    el('position').textContent = q.paper.name+' · Q'+q.number+' of '+pool.length;
    el('prev').disabled = i===0;
    el('next').disabled = i===pool.length-1;
    el('source').textContent = q.source;
    el('title').textContent = q.subtopic;
    document.title = q.subtopic+' · UCS 553 · Exam Desk';
    el('prompt').textContent = q.prompt;
    el('solution').open = false;
    el('why').textContent = q.answer;
    el('program').replaceChildren(javaReader.highlight(q.data));
    el('program').parentElement.scrollLeft = 0;
    el('name').textContent = q.file;
    el('result').textContent = q.paper.name==='Unit 5' || q.data.includes('extends Application') ? 'Expected behavior' : 'Expected output';
    el('output').textContent = q.output;
    el('copy').textContent = 'Copy';
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    downloadUrl = URL.createObjectURL(new Blob([q.data+'\n'],{type:'text/plain;charset=utf-8'}));
    el('save').download = q.file;
    el('save').href = downloadUrl;
    el('links').replaceChildren();
    for (const [deck,n] of q.links) {
      const a = document.createElement('a');
      a.href = 'ucs553-lectures.html?deck='+deck+'&slide='+n;
      a.textContent = 'L'+deck.slice(-2)+' · Slide '+n+' ↗';
      el('links').append(a);
    }
    el('notes').value = read('remarks')[q.id] || '';
    el('status').textContent = '';
    index();
    el('list').querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
    view.scrollTop = 0;
    try {
      localStorage.setItem(studyProfile.prefix+'exam-desk.resume.v1',JSON.stringify({
        page:'ucs553-exam-papers.html',question:q.id,label:'UCS 553 · Q'+q.number,title:q.subtopic,detail:q.paper.name
      }));
    } catch {}
  }
  function go(q) {
    if (!q || q===current) return;
    history.pushState(null,'','?question='+q.id);
    render(q);
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    const first = key=>questions.find(q=>paperKey(q)===key);
    render(questions.find(q=>q.id===params.get('question')) ||
      first(params.get('paper')) || first('mst-sep26'));
  }
  el('sets').addEventListener('click',event=>{
    const tab = event.target.closest('[data-paper]');
    if (!tab || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(inPaper(tab.dataset.paper)[0]);
  });
  function setZoom(enlarged, point) {
    const viewer = el('pages');
    const x = point ? point.clientX - viewer.getBoundingClientRect().left : viewer.clientWidth / 2;
    const y = point ? point.clientY - viewer.getBoundingClientRect().top : viewer.clientHeight / 2;
    const left = (viewer.scrollLeft + x) / viewer.scrollWidth;
    const top = (viewer.scrollTop + y) / viewer.scrollHeight;
    viewer.classList.toggle('enlarged', enlarged);
    el('zoom').textContent = enlarged ? 'Fit page' : 'Zoom in';
    el('zoom').setAttribute('aria-pressed', String(enlarged));
    viewer.scrollLeft = left * viewer.scrollWidth - x;
    viewer.scrollTop = top * viewer.scrollHeight - y;
  }
  el('zoom').onclick = ()=>setZoom(!el('pages').classList.contains('enlarged'));
  el('pages').onclick = e=>setZoom(!e.currentTarget.classList.contains('enlarged'),e);
  el('preview').onclick = ()=>{
    const path = 'papers/ucs553-'+current.paper.key;
    const viewer = el('pages');
    const pages = [1,2].map(n=>{
      const img = new Image();
      img.alt = current.paper.name+' · Page '+n;
      img.src = path+'-'+n+'.jpg';
      return img;
    });
    el('pdf').href = path+'.pdf';
    el('paper-name').textContent = (current.paper.key==='mock' ? 'Full-course mock' : 'MST · 24 Sep 2026')+' · 30 marks · 2 hours';
    viewer.replaceChildren(...pages);
    el('dialog').showModal();
    setZoom(false);
    viewer.scrollTop = current.page===2 ? pages[1].offsetTop : 0;
    viewer.scrollLeft = 0;
  }
  el('list').addEventListener('click',event=>{
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(questions.find(q=>q.id===link.dataset.id));
    view.focus({preventScroll:true});
  });
  el('filter').oninput = index;
  el('picker').onchange = e=>go(questions.find(q=>q.id===e.target.value));
  el('prev').onclick = ()=>go(pool[pool.indexOf(current)-1]);
  el('next').onclick = ()=>go(pool[pool.indexOf(current)+1]);
  el('done').onchange = ()=>toggle('done');
  el('star').onclick = ()=>toggle('saved');
  el('notes').oninput = e=>{
    const notes = read('remarks');
    if (e.target.value.trim()) notes[current.id] = e.target.value;
    else delete notes[current.id];
    save('remarks',notes);
  };
  el('wrap').onclick = ()=>{
    const wrapped = el('program').parentElement.classList.toggle('wrapped');
    el('wrap').setAttribute('aria-pressed',String(wrapped));
  };
  el('copy').onclick = async()=>{
    try {
      await navigator.clipboard.writeText(current.data);
      el('copy').textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el('program'));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      el('copy').textContent = 'Selected';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(()=>el('copy').textContent='Copy',1800);
  };
  window.addEventListener('popstate',restore);
  for (const name of ['pageshow','storage','exam-desk-progress']) window.addEventListener(name,refresh);
  restore();
  studyProgress.restore().then(refresh).catch(()=>{});
})();

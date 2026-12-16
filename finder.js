(() => {
  const subjects = {ucs420:'UCS 420',ucs421:'UCS 421',ucs503:'UCS 503 · Software Engineering',ucs553:'UCS 553 · Enterprise Web Application',ucs510:'UCS 510',utd004:'UTD 004 · C2C',ucs548:'UCS 548 · Data Science',uml501:'UML 501 · Machine Learning'};
  const kinds = {slides:'Slides',questions:'Questions',diagrams:'Diagrams',syllabus:'Syllabus'};
  const indexes = new Map();
  const dialog = document.createElement('dialog');
  dialog.className = 'site-finder';
  dialog.setAttribute('aria-labelledby','finder-title');
  dialog.innerHTML = `
    <header class="finder-heading">
      <h2 id="finder-title">Search Exam Desk</h2>
      <form method="dialog"><button type="submit" class="secondary">Close</button></form>
    </header>
    <div class="finder-fields">
      <label class="finder-query">Find a term or topic
        <input type="search" id="finder-query" placeholder="e.g. cache mapping, SHAP, or AC-3" autocomplete="off">
      </label>
      <label>Subject <select id="finder-subject"><option value="">All subjects</option><option value="ucs420">UCS 420</option><option value="ucs421">UCS 421</option><option value="ucs503">UCS 503 · Software Engineering</option><option value="ucs553">UCS 553 · Enterprise Web Application</option><option value="ucs510">UCS 510</option><option value="utd004">UTD 004 · C2C</option><option value="ucs548">UCS 548 · Data Science</option><option value="uml501">UML 501 · Machine Learning</option></select></label>
      <label>Content <select id="finder-kind"><option value="">All content</option><option value="slides">Slides and pages</option><option value="questions">Questions</option><option value="diagrams">Diagrams</option><option value="syllabus">Syllabus</option></select></label>
    </div>
    <p class="finder-status" role="status"></p>
    <ul class="finder-results"></ul>
    <button type="button" class="secondary finder-more" hidden>Show more results</button>`;
  document.body.append(dialog);

  const input = dialog.querySelector('#finder-query');
  const subject = dialog.querySelector('#finder-subject');
  const kind = dialog.querySelector('#finder-kind');
  const status = dialog.querySelector('.finder-status');
  const results = dialog.querySelector('.finder-results');
  const more = dialog.querySelector('.finder-more');
  const defaultSubject = document.body.dataset.finderSubject || '';
  const batchSize = 25;
  let generation = 0;
  let timer;
  let matches = [];
  let shown = 0;
  let terms = [];

  function normalize(value) {
    return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'')
      .replace(/[^\p{L}\p{N}]+/gu,' ')
      .replace(/\b(ac 3|tf idf|find s|ieee 754)\b/g,word=>word.replace(' ',''))
      .trim();
  }

  function loadIndex(code) {
    if (!indexes.has(code)) {
      const version = code === 'ucs553' ? 'java1' : code === 'ucs503' ? 'ucs503-papers' : code === 'uml501' ? 'uml501-syllabus-split' : 'ds-c2c-solutions';
      const pending = fetch(`search-index/${code}.json?v=${version}`).then(response=>{
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      }).then(entries=>entries.map(([type,title,meta,href,body])=>({
        type,title,meta,href,body,code,
        titleKey:normalize(title), key:normalize(`${subjects[code]} ${title} ${meta} ${body}`)
      }))).catch(error=>{
        indexes.delete(code);
        throw error;
      });
      indexes.set(code,pending);
    }
    return indexes.get(code);
  }

  function makeSnippet(body) {
    if (!body) return '';
    const lower = body.toLowerCase();
    const found = terms.map(term=>lower.indexOf(term)).filter(index=>index>=0);
    const index = found.length ? Math.min(...found) : 0;
    const start = Math.max(0,index-55);
    const end = Math.min(body.length,start+190);
    return (start ? '…' : '') + body.slice(start,end).trim() + (end<body.length ? '…' : '');
  }

  function showMore() {
    const start = shown;
    const count = Math.min(shown+batchSize,matches.length);
    for (const hit of matches.slice(start,count)) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = hit.href;
      const meta = document.createElement('small');
      meta.textContent = `${subjects[hit.code]} · ${kinds[hit.type]} · ${hit.meta}`;
      const title = document.createElement('strong');
      title.textContent = hit.title;
      link.append(meta,title);
      if (hit.body) {
        const snippet = document.createElement('span');
        snippet.textContent = makeSnippet(hit.body);
        link.append(snippet);
      }
      item.append(link);
      results.append(item);
    }
    shown = count;
    more.hidden = shown === matches.length;
    if (start && count > start) results.children[start].firstChild.focus();
  }

  async function search() {
    const request = ++generation;
    const phrase = normalize(input.value);
    terms = phrase ? [...new Set(phrase.split(' '))] : [];
    results.replaceChildren();
    more.hidden = true;
    shown = 0;
    if (!terms.length) {
      status.textContent = 'Search slide text, exam questions, diagrams, and syllabus topics.';
      return;
    }
    const scope = subject.value ? [subject.value] : Object.keys(subjects);
    const type = kind.value;
    status.textContent = 'Searching…';
    const loaded = await Promise.allSettled(scope.map(loadIndex));
    if (request !== generation || !dialog.open) return;
    const failures = loaded.filter(entry=>entry.status === 'rejected').length;
    if (failures === loaded.length) {
      status.textContent = 'Search could not load. Check your connection and try again.';
      return;
    }
    const contains = (text,term)=>term.length < 3 ? (` ${text} `).includes(` ${term} `) : text.includes(term);
    const scored = loaded.flatMap(entry=>entry.status === 'fulfilled' ? entry.value : [])
      .filter(hit=>(!type || hit.type === type) && terms.every(term=>contains(hit.key,term)))
      .map(hit=>({hit,score:(hit.titleKey.includes(phrase) ? 12 : 0)
        + (hit.key.includes(phrase) ? 4 : 0) + terms.filter(term=>contains(hit.titleKey,term)).length * 3}));
    scored.sort((a,b)=>b.score-a.score);
    matches = scored.map(entry=>entry.hit);
    const summary = matches.length ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}` : 'No matches. Try another term or clear a filter.';
    status.textContent = summary + (failures ? ' Some subjects could not load.' : '');
    showMore();
  }

  document.addEventListener('click',event=>{
    const trigger = event.target.closest('[data-open-finder]');
    if (!trigger) return;
    subject.value = trigger.dataset.finderKind ? defaultSubject : '';
    kind.value = trigger.dataset.finderKind || '';
    dialog.showModal();
    input.focus();
    search();
  });
  document.addEventListener('keydown',event=>{
    if (event.key !== '/' || event.metaKey || event.altKey || event.ctrlKey || event.defaultPrevented) return;
    if (document.querySelector('dialog[open]') || event.target.closest('input,textarea,select,[contenteditable]')) return;
    const trigger = document.querySelector('.finder-open');
    if (!trigger) return;
    event.preventDefault();
    trigger.click();
  });
  input.addEventListener('input',()=>{
    generation += 1;
    clearTimeout(timer);
    timer = setTimeout(search,120);
  });
  for (const select of [subject,kind]) select.addEventListener('change',()=>{
    clearTimeout(timer);
    search();
  });
  more.addEventListener('click',showMore);
  dialog.addEventListener('close',()=>{
    clearTimeout(timer);
    generation += 1;
  });
})();

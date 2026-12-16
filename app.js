const byId = id => document.getElementById(id);
const pageParams = new URLSearchParams(location.search);
const openSaved = pageParams.get('view') === 'saved';
const course = document.body.dataset.finderSubject || 'ucs420';
const isCao = course === 'ucs510';
const courseRoutes = {
  ucs420:{papers:'exam-papers.html',lectures:'lectures.html',label:'Cognitive Computing'},
  ucs503:{papers:'ucs503-exam-papers.html',lectures:'ucs503-lectures.html',label:'UCS 503',storage:'ucs503'},
  ucs553:{papers:'ucs553-exam-papers.html',lectures:'ucs553-lectures.html',label:'UCS 553',storage:'ucs553'},
  ucs510:{papers:'cao-exam-papers.html',lectures:'cao-lectures.html',label:'UCS 510'},
  ucs548:{papers:'ds-exam-papers.html',lectures:'ds-lectures.html',label:'UCS 548',storage:'ds'},
  uml501:{papers:'ml-exam-papers.html',lectures:'ml-lectures.html',label:'UML 501',storage:'ml'},
  utd004:{papers:'c2c-exam-papers.html',lectures:'c2c-lectures.html',label:'UTD 004',storage:'c2c'}
};
function questionCourse(id) {
  if (id.startsWith('ucs503-')) return 'ucs503';
  if (id.startsWith('ucs553-')) return 'ucs553';
  if (id.startsWith('cao-')) return 'ucs510';
  if (id.startsWith('ds-')) return 'ucs548';
  if (id.startsWith('ml-')) return 'uml501';
  if (id.startsWith('c2c-')) return 'utd004';
  return 'ucs420';
}
const state = { topic:'', completion:'', query:'', sort:'number', direction:1, savedOnly:false };
const viewer = { paper:null, question:null, page:1, scrollPending:false };
const {saved:savedKey,done:doneKey,remarks:remarksKey,ermSaved:ermSavedKey,ermDone:ermDoneKey} = studyDataKeys;
const paperKey = courseRoutes[course].storage ? courseRoutes[course].storage+'-exam-desk.paper.v1' : isCao ? 'cao-exam-desk.paper.v1' : 'cognitive-exam-desk.paper.v1';

const selectionKey = paperKey.replace('.paper.v1','.papers.v2');
const paperIds = papers.map(p => p.id);
let selectedPapers = new Set([paperIds[0]]);
let savedScope = new Set(paperIds);
const currentSelection = () => state.savedOnly ? savedScope : selectedPapers;

try {
  const stored = JSON.parse(localStorage.getItem(selectionKey));
  if (Array.isArray(stored)) selectedPapers = new Set(stored.filter(id => paperIds.includes(id)));
  else {
    const previous = localStorage.getItem(paperKey);
    if (previous === 'all') selectedPapers = new Set(paperIds);
    else if (paperIds.includes(previous)) selectedPapers = new Set([previous]);
  }
} catch {}

function refreshFlags(key, flags) {
  try {
    const stored = studyProgress.readFlags(key);
    flags.clear();
    stored.forEach(id=>flags.add(id));
  } catch {
    // Keep the current view usable when browser storage is unavailable.
  }
  return flags;
}

const saved = refreshFlags(savedKey,new Set());
const done = refreshFlags(doneKey,new Set());
const ermSaved = refreshFlags(ermSavedKey,new Set());
const ermDone = refreshFlags(ermDoneKey,new Set());
const ermEntries = document.querySelectorAll('[data-erm-saved]');
let remarks = new Map();
let savingBackup = false;

function refreshRemarks() {
  try {
    const stored = JSON.parse(localStorage.getItem(remarksKey) || '{}');
    remarks = new Map(Object.entries(stored).filter(([,text])=>typeof text === 'string'));
  } catch {
    // Keep typed remarks available during this session if storage is blocked.
  }
}

function backupStatus(message) {
  document.querySelectorAll('[data-backup-status]').forEach(status=>{ status.textContent = message; });
}

async function saveBackup() {
  if (savingBackup) return;
  savingBackup = true;
  document.querySelectorAll('[data-save-backup]').forEach(button=>{ button.disabled = true; });
  backupStatus('Saving backup…');
  try {
    await studyProgress.save({saved:[...saved],done:[...done],remarks:Object.fromEntries(remarks)});
    backupStatus('Backup saved on this device.');
  } catch {
    backupStatus('Could not save a backup. Check that cookies and browser storage are enabled.');
  } finally {
    savingBackup = false;
    document.querySelectorAll('[data-save-backup]').forEach(button=>{ button.disabled = false; });
  }
}

async function recoverBackup() {
  const restored = await studyProgress.restore();
  if (!restored.some(field=>['saved','done','remarks','ermSaved','ermDone'].includes(field))) return;
  refreshFlags(ermSavedKey,ermSaved);
  refreshFlags(ermDoneKey,ermDone);
  refreshFlags(doneKey,done);
  refreshFlags(savedKey,saved);
  refreshRemarks();
  showProgress();
  showRows();
  showQuestionRemark();
  backupStatus('Study data restored from your local backup.');
}

function showQuestionRemark() {
  const input = byId('question-remark');
  if (input && document.activeElement !== input) input.value = remarks.get(viewer.question.id) || '';
}

refreshRemarks();
const starts = {
  est:{'1A':.35,'1B':.51,'2A':.538,'2B':.591,'3A':.655,'3B':.832,'4A':.87,'4B':.043,'5A':.08,'5B':.24,'6A':.34,'6B':.72},
  dec25:{'1':.255,'2A':.58,'2B':.6,'2C':.64,'3A':.848,'3B':.236,'4A':.275,'4B':.324,'5A':.38,'5B':.488,'6A':.57,'6B':.602,'7A':.731,'7B':.857},
  ucs712:{'1A':.318,'1B':.381,'2A':.426,'2B':.449,'3A':.493,'3B':.664,'4A':.362,'4B':.441,'5A':.47,'5B':.546,'6A':.579,'6B':.627},
  aux:{'1':.246,'2A':.561,'2B':.767,'3A':.82,'3B':.039,'4A':.224,'4B.1':.298,'4B.2':.333,'4B.3':.348,'4B.4':.363,'5A':.392,'5B':.646,'6.1':.83,'6.2':.862,'6.3':.877,'6.4':.894},
  summer:{'1A':.355,'1B':.547,'2A':.626,'2B':.702,'3A':.825,'3B':.136,'4A':.214,'4B':.323,'5':.373,'6A':.743,'6B':.815}
};
const escapeHtml = str => String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const option = (value,label) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`;
const asset = path => window.examAssets?.[path] || path;
const percent = (marks,max) => `${Math.round(1000 * marks / max) / 10}%`;
const total = rows => rows.reduce((sum,q) => sum + q.marks,0);
const pageLabel = q => q.page === q.lastPage ? `p. ${q.page}` : `pp. ${q.page}–${q.lastPage}`;
const questionLabel = q => `Q${q.number}`;
const normalize = value => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const joinedHyphens = value => value.replace(/(?<=[a-z0-9])[-–](?=[a-z0-9])/gi,'');
const activePaper = () => currentSelection().size === 1 ? papers.find(p => currentSelection().has(p.id)) : null;
const paperRows = () => questions.filter(q => currentSelection().has(q.paper.id));
const filters = ['search','topic','completion'];
const lectureDecks = new Map(lectureCatalog.map(deck=>[deck.id,deck]));
const lectureViewerPath = window.examAssets
  ? 'https://sawaransh.github.io/exam-desk/lectures.html'
  : courseRoutes[course].lectures;

function showProgress() {
  const rows = paperRows();
  const completed = rows.filter(q => done.has(q.id)).length;
  byId('progress').style.setProperty('--complete',(rows.length ? completed/rows.length*100 : 0)+'%');
  byId('progress').textContent = `${completed} / ${rows.length} done`;
}

function storeFlag(key, flags, id, checked) {
  refreshFlags(key,flags);
  if (checked) flags.add(id);
  else flags.delete(id);
  try { localStorage.setItem(key,JSON.stringify([...flags])); studyProgress.changed(); } catch { studyProgress.changed(false); }
}

function showDone() {
  showProgress();
  if (state.completion) {
    showRows();
  } else {
    byId('rows').querySelectorAll('tr[data-id]').forEach(row=>{
      const checked = done.has(row.dataset.id);
      row.querySelector('.done-box').checked = checked;
      row.classList.toggle('is-done',checked);
    });
  }
  const viewerDone = byId('viewer-done');
  if (viewerDone) viewerDone.checked = done.has(viewer.question.id);
}

function setDone(id, checked) {
  storeFlag(doneKey,done,id,checked);
  showDone();
}

function showPaper() {
  const paper = activePaper();
  const selection = currentSelection();
  const chosen = papers.filter(p => selection.has(p.id));
  const all = chosen.length === papers.length;
  byId('paper-title').textContent = paper?.name || (all ? 'All question papers' : chosen.length ? 'Selected question papers' : 'Choose your papers');
  byId('paper-code').textContent = [...new Set(chosen.map(p=>p.code))].join(' + ');
  byId('paper-date').textContent = paper?.date || `${chosen.length} of ${papers.length} papers`;
  byId('paper-rule').textContent = paper?.rule || (chosen.length ? chosen.map(p=>p.name).join(' · ') : 'Check a paper in the sidebar to see its questions.');
  byId('preview').hidden = !paper;
  const totals = chosen.map(p=>p.max);
  byId('max-marks').textContent = !totals.length ? '—' : paper ? paper.max+' marks' :
    Math.min(...totals) === Math.max(...totals) ? totals[0]+' per paper' : `${Math.min(...totals)}–${Math.max(...totals)} per paper`;
  byId('explorer-help').textContent = Object.keys(solutions).length ? 'Open a question to view the original scan, reveal the worked answer and see any related slides.' : 'Open a question to see the prompt and original scan, including any figures and tables.';
  showProgress();
  byId('paper-selection-toggle').textContent = `Choose papers · ${chosen.length} of ${papers.length}`;
  for (const input of byId('papers').querySelectorAll('input')) {
    const master = input.value === 'all';
    input.checked = master ? all : selection.has(input.value);
    input.indeterminate = master && chosen.length > 0 && !all;
  }
  if (state.topic && !paperRows().some(q=>q.topics.includes(state.topic))) state.topic = '';
  showFilters();
  showWeights();
  showRows();
}

function showFilters() {
  const rows = paperRows();
  const topics = [...new Set(rows.flatMap(q => q.topics))].sort();
  byId('topic').innerHTML = option('','All topics') + topics.map(topic => option(topic,topic)).join('');
  byId('search').value = state.query;
  byId('topic').value = state.topic;
  byId('completion').value = state.completion;
}

function showWeights() {
  const totals = new Map();
  for (const question of paperRows()) {
    const topic = question.topics[0];
    const scores = totals.get(topic) || {marks:0,questions:0};
    scores.marks += question.marks;
    scores.questions++;
    totals.set(topic,scores);
  }

  const ranked = [...totals].sort(([left,a],[right,b])=>b.marks-a.marks || left.localeCompare(right));
  const chart = (metric, title, description, unit)=>{
    const max = Math.max(1,...ranked.map(([,scores])=>scores[metric]));
    const rows = ranked.map(([topic,scores])=>{
      const value = scores[metric];
      const amount = unit === 'question' && value === 1 ? 'question' : unit === 'question' ? 'questions' : unit;
      return `<li><button type="button" data-topic="${escapeHtml(topic)}" class="weight-chart-row"
        aria-label="${escapeHtml(topic)}, ${value} ${amount}. Filter by this topic."
        style="--weight-share:${100*value/max}%">
        <span class="weight-topic">${escapeHtml(topic)}</span><strong>${value}</strong>
        <span class="weight-track" aria-hidden="true"><span></span></span>
      </button></li>`;
    }).join('');
    return `<section class="weight-chart weight-${metric}" aria-labelledby="weight-${metric}-title">
      <div class="weight-chart-heading"><h3 id="weight-${metric}-title">${title}</h3><p>${description}</p></div>
      <ul>${rows}</ul>
    </section>`;
  };
  byId('weights').innerHTML = `<p>Current paper selection · Each question counts toward its primary topic. Optional questions are included. Select a row to filter.</p>
    <div class="weight-charts">
      ${chart('marks','Marks by topic','Where the most marks are available','marks')}
      ${chart('questions','Questions by topic','How often each topic appears','question')}
    </div>`;
}

function updateReaderStar() {
  const button = byId('reader-star');
  if (!button || !viewer.question) return;
  const on = saved.has(viewer.question.id);
  button.textContent = on ? '★ Saved' : '☆ Save';
  button.setAttribute('aria-pressed',String(on));
}

function showRows() {
  updateReaderStar();
  const scoped = paperRows();
  const terms = normalize(joinedHyphens(state.query)).split(' ').filter(Boolean);
  const matched = scoped.filter(q => {
    const aliases = course !== 'ucs420' ? [] : [[N,'NLP'],[C,'CSP'],[M,'ML']].filter(([topic]) => q.topics.includes(topic)).map(([,alias]) => alias);
    const source = [questionLabel(q),'Q '+q.number,q.paper.code,q.paper.name,...q.topics,...aliases,q.subtopic,q.prompt,q.data,...q.refs].join(' ');
    const content = normalize(source + ' ' + joinedHyphens(source));
    return (!state.savedOnly || saved.has(q.id))
      && (!state.topic || q.topics.includes(state.topic))
      && (!state.completion || done.has(q.id) === (state.completion === 'done'))
      && terms.every(term => term.length < 3 ? content.split(' ').includes(term) : content.includes(term));
  });
  const compare = {
    number:(a,b) => papers.indexOf(a.paper)-papers.indexOf(b.paper) || a.order-b.order,
    topics:(a,b) => a.topics[0].localeCompare(b.topics[0]),
    subtopic:(a,b) => a.subtopic.localeCompare(b.subtopic),
    marks:(a,b) => a.marks-b.marks
  };
  matched.sort((a,b) => state.direction * compare[state.sort](a,b) || compare.number(a,b));
  state.matches = matched;
  const sortValue = `${state.sort}:${state.direction}`;
  byId('mobile-sort').value = sortValue;
  document.querySelectorAll('th[data-key]').forEach(th => {
    const current = th.dataset.key === state.sort;
    if (current) th.setAttribute('aria-sort',state.direction === 1 ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
    th.querySelector('span').textContent = current ? (state.direction === 1 ? '▴' : '▾') : '↕';
  });
  let savedErmCount = 0;
  for (const row of ermEntries) {
    const id = row.dataset.ermSaved;
    row.hidden = !ermSaved.has(id);
    row.querySelector('.erm-saved-done').hidden = !ermDone.has(id);
    if (!row.hidden) savedErmCount += 1;
  }
  const otherIds = [...saved].filter(id => questionCourse(id) !== course);
  let crossList = byId('other-subject-saved');
  if (!crossList) {
    crossList = document.createElement('ul');
    crossList.id = 'other-subject-saved';
    byId('erm-saved').append(crossList);
  }
  crossList.replaceChildren();
  if (state.savedOnly) for (const id of otherIds) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = courseRoutes[questionCourse(id)].papers+'?'+new URLSearchParams({question:id});
    link.textContent = courseRoutes[questionCourse(id)].label+' · '+id;
    item.append(link);
    crossList.append(item);
  }
  byId('erm-saved-title').textContent = 'Saved in other subjects';
  byId('erm-saved').hidden = !state.savedOnly || !(savedErmCount || otherIds.length);
  byId('saved-count').textContent = saved.size + savedErmCount;
  byId('review').setAttribute('aria-pressed',state.savedOnly);
  const count = matched.length === scoped.length ? matched.length : `${matched.length} of ${scoped.length}`;
  byId('results').textContent = `${count} ${scoped.length === 1 ? 'question' : 'questions'} · ${total(matched)} listed marks`;
  byId('mode').textContent = state.savedOnly ? 'Saved questions only' : '';
  const multiple = currentSelection().size > 1;
  const mixedCourses = new Set(scoped.map(q=>q.paper.code)).size > 1;
  byId('rows').innerHTML = matched.length ? matched.map(q => {
    const label = questionLabel(q);
    const session = q.paper.name.replace(/^EST · /,'').replace('Summer EST · ','Summer ').replace('December','Dec').replace('July','Jul');
    const location = [mixedCourses && q.paper.code, multiple && session, pageLabel(q)].filter(Boolean).join(' · ');
    const fullLabel = escapeHtml(label+', '+q.paper.code+' '+q.paper.name);
    return `<tr role="row" data-id="${q.id}" class="${done.has(q.id) ? 'is-done' : ''}">
      <td role="cell" class="q-cell"><button type="button" class="question" aria-label="Preview ${fullLabel}">${label}</button><span class="page-label">${escapeHtml(location)}</span></td>
      <td role="cell" class="topics-cell">${q.topics.map(topic => `<button type="button" class="tag" data-topic="${escapeHtml(topic)}" title="Filter by ${escapeHtml(topic)}">${escapeHtml(topic)}</button>`).join('')}</td>
      <td role="cell" class="description"><strong>${escapeHtml(q.subtopic)}</strong><small>${escapeHtml(q.prompt)}</small></td>
      <td role="cell" class="mark-cell"><strong>${q.marks} pts</strong><small>${percent(q.marks,q.paper.max)} of exam</small></td>
      <td role="cell" class="done-cell"><label><input type="checkbox" class="done-box" aria-label="Mark ${fullLabel} as done" ${done.has(q.id) ? 'checked' : ''}><span class="mobile-only">Done</span></label></td>
      <td role="cell" class="save-cell"><button type="button" class="save" aria-pressed="${saved.has(q.id)}" aria-label="Save ${fullLabel}">${saved.has(q.id) ? '★' : '☆'}</button></td>
    </tr>`;
  }).join('') : '<tr><td class="empty" colspan="6">No questions match this view. Try clearing a filter or choosing another paper.</td></tr>';
}

function clearFilters() {
  Object.assign(state,{query:'',topic:'',completion:'',savedOnly:false,sort:'number',direction:1});
}

function filterTopic(topic) {
  state.topic = state.topic === topic ? '' : topic;
  byId('topic').value = state.topic;
  showRows();
  focusSelect('topic');
}

function focusSelect(id) {
  const select = byId(id);
  (select.parentElement.querySelector('.select-trigger') || select).focus();
}

function showViewerPane(pane) {
  byId('viewer-body').dataset.pane = pane;
  byId('pane-question').setAttribute('aria-pressed',pane === 'question');
  byId('pane-scan').setAttribute('aria-pressed',pane === 'scan');
  byId('viewer').scrollTop = 0;
  if (pane === 'scan') requestAnimationFrame(alignScan);
}

function openViewer(paper, question=null, sequence=null) {
  viewer.paper = paper;
  viewer.sequence = sequence || (question && state.matches.includes(question)
    ? state.matches.slice() : questions.filter(q=>q.paper.id===paper.id));
  const options = questions.filter(q => q.paper.id === paper.id).map(q => option(q.id,`${questionLabel(q)} · ${q.subtopic}`));
  byId('jump').innerHTML = option('','Paper overview') + options.join('');
  byId('viewer-title').textContent = paper.code+' · '+paper.name;
  byId('viewer-meta').textContent = paper.date+' · '+paper.max+' marks';
  byId('pdf').href = asset(`papers/${paper.id}.pdf`);
  byId('pdf').download = paper.file;
  byId('zoom').value = '100';
  byId('scan').style.width = '100%';
  if (!byId('viewer').open) byId('viewer').showModal();
  chooseQuestion(question);
}

function renderLectureLinks(question) {
  const references = questionLectureSlides[question.id];
  if (!references?.length) {
    if (!question.refs.length) return '';
    return `<h4>Lecture references</h4><ul>${question.refs.map(ref=>`<li>${escapeHtml(ref)}</li>`).join('')}</ul>`;
  }
  const items = references.map(reference=>{
    const [id,slide,label] = slideReferences[reference];
    const deck = lectureDecks.get(id);
    const address = lectureViewerPath + '?' + new URLSearchParams({deck:id,slide});
    return `<li><a href="${escapeHtml(address)}" target="_blank" rel="noopener">
      <strong>${escapeHtml(isCao ? deck.title : label)}</strong>
      <span>${isCao ? 'Unit' : 'Lecture'} ${escapeHtml(deck.number)} · Slide ${slide}</span>
      <span class="sr">(opens in a new tab)</span>
    </a></li>`;
  });
  return `<section class="question-slide-links" aria-labelledby="question-slide-title">
    <h4 id="question-slide-title">${course === 'utd004' ? 'Related lecture examples' : 'Lecture slides'}</h4><ul>${items.join('')}</ul>
  </section>`;
}

function chooseQuestion(question) {
  viewer.question = question;
  if (question && !viewer.sequence.includes(question)) viewer.sequence = questions.filter(q=>q.paper===question.paper);
  const at = viewer.sequence.indexOf(question);
  if (question) {
    try {
      localStorage.setItem(studyProfile.prefix+'exam-desk.resume.v1',JSON.stringify({
        page:courseRoutes[course].papers, question:question.id,
        label:question.paper.code+' · '+questionLabel(question), title:question.subtopic, detail:question.paper.name
      }));
    } catch {}
  }
  const solution = question && solutions[question.id];
  const traceFactory = question && traceFactories[question.id];
  byId('jump').value = question?.id || '';
  byId('transcript').innerHTML = question ? `
    <h3>${questionLabel(question)} · ${escapeHtml(question.subtopic)}</h3>
    <p><strong>${question.marks} marks · ${percent(question.marks,question.paper.max)} of exam · ${pageLabel(question)}</strong></p>
    <div class="reader-tools"><label class="viewer-done"><input type="checkbox" class="done-box" id="viewer-done" ${done.has(question.id) ? 'checked' : ''}> Mark as done</label>
      <button type="button" class="secondary" id="reader-star"></button>
    </div>
    <p>${escapeHtml(question.prompt)}</p>
    ${question.contextPage || question.lastPage > question.page ? `<p class="answer-nav">
      <button class="secondary mobile-only" type="button" data-paper-page="${question.page}">Question scan</button>
      ${question.contextPage ? `<button class="secondary" type="button" data-paper-page="${question.contextPage}">See source material · page ${question.contextPage}</button>` : ''}
      ${question.lastPage > question.page ? `<button class="secondary" type="button" data-paper-page="${question.lastPage}">Continue on page ${question.lastPage}</button>` : ''}
    </p>` : ''}
    <details class="question-remarks"${remarks.has(question.id) ? ' open' : ''}>
      <summary>Your remarks</summary>
      <label for="question-remark" class="sr">Remarks for ${questionLabel(question)}</label>
      <textarea id="question-remark" rows="3" placeholder="Add a reminder or note for this question."></textarea>
      <button type="button" class="secondary backup-button" data-save-backup ${savingBackup ? 'disabled' : ''}>Save data locally</button>
      <p class="backup-status" role="status" data-backup-status></p>
    </details>
    ${solution ? `<details class="worked"><summary><span class="reveal">Reveal solution</span><span class="hide-solution">Hide solution</span></summary><div class="solution-body"><p class="solution-credit">${question.modelPage ? `<a href="model-solutions/${question.paper.modelFile || `dec${question.paper.id.slice(-2)}.pdf`}#page=${question.modelPage}" target="_blank" rel="noopener">Model solution PDF · ${question.modelPage === question.modelEnd ? 'page '+question.modelPage : 'pages '+question.modelPage+'–'+question.modelEnd} ↗</a>` : 'Worked answer prepared for practice'}</p>
      <nav class="answer-nav" aria-label="Solution sections">
        ${traceFactory ? '<button class="secondary" data-reader-target=".trace">Step-through simulation ↓</button>' : ''}
        ${questionLectureSlides[question.id]?.length || question.refs.length ? '<button class="secondary" data-reader-target="#reader-references">Lecture references ↓</button>' : ''}
      </nav>
      <article class="exam-answer">${solution}</article>
      ${traceFactory ? `<section class="trace" aria-label="Algorithm simulation">
        <div class="trace-heading"><h4>Step-through simulation</h4><span class="trace-title"></span></div>
        <label hidden>Algorithm or run <select class="trace-mode"></select></label>
        <label>Jump to step <select class="trace-jump"></select></label>
        <div class="trace-controls"><button type="button" class="secondary trace-prev">Previous step</button><button type="button" class="secondary trace-next">Next step</button><span class="trace-count" role="status"></span></div>
        <div class="trace-content" aria-live="polite"></div>
      </section>` : ''}
      <button class="secondary" data-reader-collapse>Hide solution</button></div></details>` : ''}
    <div id="reader-references">${renderLectureLinks(question)}</div>
    ${question.data ? `<p class="given">${escapeHtml(question.data)}</p>` : ''}
  ` : `<h3>Paper overview</h3><p>${escapeHtml(viewer.paper.rule)}</p><p>Select a question for a readable prompt, any transcribed data and lecture references.</p>`;
  if (question) {
    const bar = document.createElement('nav');
    bar.className = 'question-stepper';
    bar.setAttribute('aria-label','Question navigation');
    bar.innerHTML = `<button type="button" class="secondary" ${at===0?'disabled':''}>← Previous</button>
      <span>${at+1} / ${viewer.sequence.length}</span>
      <button type="button" class="secondary" ${at+1===viewer.sequence.length?'disabled':''}>Next question →</button>`;
    bar.addEventListener('click',event=>{
      if (!event.target.matches('button')) return;
      const next = viewer.sequence[at + (event.target===bar.firstElementChild?-1:1)];
      if (!next) return;
      if (next.paper===viewer.paper) chooseQuestion(next);
      else openViewer(next.paper,next,viewer.sequence);
      byId('transcript').querySelector('h3').focus({preventScroll:true});
    });
    byId('transcript').querySelector('h3').tabIndex = -1;
    byId('transcript').prepend(bar);
    updateReaderStar();
    byId('reader-star').onclick = ()=>{
      storeFlag(savedKey,saved,question.id,!saved.has(question.id));
      showRows();
    };
  }
  showQuestionRemark();
  const transcript = byId('transcript');
  transcript.querySelectorAll('[data-paper-page]').forEach(button=>{
    button.addEventListener('click',()=>{
      showViewerPane('scan');
      showPage(Number(button.dataset.paperPage));
      byId('scan-scroll').focus({preventScroll:true});
    });
  });
  const jumpTo = element => {
    element.tabIndex = -1;
    element.focus({preventScroll:true});
    element.scrollIntoView({block:'start'});
  };
  transcript.querySelectorAll('[data-reader-target]').forEach(button => {
    button.onclick = () => jumpTo(transcript.querySelector(button.dataset.readerTarget));
  });
  const collapse = transcript.querySelector('[data-reader-collapse]');
  if (collapse) collapse.onclick = () => {
    const details = collapse.closest('details');
    details.open = false;
    details.querySelector('summary').focus();
  };
  if (traceFactory) {
    const details = document.querySelector('#transcript .worked');
    details.addEventListener('toggle', () => {
      if (details.open) mountTrace(details.querySelector('.trace'),traceFactory(question));
    }, {once:true});
  }
  document.querySelector('.viewer-text').scrollTop = 0;
  showViewerPane(question ? 'question' : 'scan');
  showPage(question?.page || 1, Boolean(question));
}

function alignScan() {
  const img = byId('scan');
  if (!viewer.scrollPending || !img.complete || !img.clientHeight) return;
  const fraction = viewer.question?.scanStart ?? starts[viewer.paper.id]?.[viewer.question?.number] ?? 0;
  byId('scan-scroll').scrollTo({top:Math.max(0,img.clientHeight * fraction - 28),left:0});
  viewer.scrollPending = false;
}

function showPage(page, align=false) {
  viewer.page = page;
  viewer.scrollPending = align;
  const img = byId('scan');
  const scroller = byId('scan-scroll');
  byId('prev').disabled = page === 1;
  byId('next').disabled = page === viewer.paper.pages;
  byId('page-status').textContent = `Page ${page} of ${viewer.paper.pages}`;
  img.alt = `Original ${viewer.paper.code} ${viewer.paper.name}, page ${page}. Readable question details are available in the question selector.`;
  scroller.scrollTo(0,0);
  img.onload = alignScan;
  img.src = asset(`papers/${viewer.paper.id}-${page}.jpg`);
  if (img.complete) requestAnimationFrame(alignScan);
}

byId('papers').innerHTML = papers.map((p,i) =>
  (p.group && p.group !== papers[i-1]?.group ? `<h3 class="paper-group">${escapeHtml(p.group)}</h3>` : '') +
  `<div class="paper-choice"><label class="paper-check"><input type="checkbox" value="${p.id}" aria-label="Include ${escapeHtml(p.code+' '+p.name)}"></label>
    <button type="button" class="paper-tab" data-paper="${p.id}" aria-label="Show only ${escapeHtml(p.code+' '+p.name)}" title="Show only this paper">
      <span class="tab-top"><strong>${escapeHtml(p.code)}</strong><small>${escapeHtml(p.priority)}</small></span><span class="tab-name">${escapeHtml(p.name)}</span></button></div>`
).join('') + '<label class="all-paper paper-choice"><span class="paper-check"><input type="checkbox" value="all"></span><span class="tab-name">All papers</span></label>';

function changeSelection(ids) {
  const url = new URL(location.href);
  if (url.searchParams.has('question')) {
    url.searchParams.delete('question');
    history.replaceState(null,'',url);
  }
  if (state.savedOnly) savedScope = ids;
  else {
    selectedPapers = ids;
    try {localStorage.setItem(selectionKey,JSON.stringify([...ids]));} catch {}
  }
  showPaper();
}

byId('papers').addEventListener('change', event => {
  const input = event.target;
  if (!input.matches('input[type=checkbox]')) return;
  const next = new Set(currentSelection());
  if (input.value === 'all') changeSelection(new Set(input.checked ? paperIds : []));
  else {
    if (input.checked) next.add(input.value);
    else next.delete(input.value);
    changeSelection(next);
  }
});
byId('papers').addEventListener('click', event => {
  const button = event.target.closest('button[data-paper]');
  if (button) changeSelection(new Set([button.dataset.paper]));
});
byId('paper-selection-toggle').addEventListener('click',event=>{
  const button = event.currentTarget;
  button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded') !== 'true'));
});
byId('mobile-sort').addEventListener('change',event=>{
  const [sort,direction] = event.target.value.split(':');
  state.sort = sort;
  state.direction = Number(direction);
  showRows();
});
byId('review').addEventListener('click', () => {
  const turnOn = !state.savedOnly;
  if (openSaved && !turnOn) {
    const url = new URL(location.href);
    url.searchParams.delete('view');
    history.replaceState(null,'',url);
  }
  clearFilters();
  state.savedOnly = turnOn;
  if (turnOn) savedScope = new Set(paperIds);
  showPaper();
});
for (const id of filters) byId(id).addEventListener(id === 'search' ? 'input' : 'change', () => {
  state[id === 'search' ? 'query' : id] = byId(id).value;
  showRows();
});
byId('reset').addEventListener('click', () => {
  clearFilters();
  showFilters();
  showRows();
  byId('search').focus();
});
byId('weights-toggle').addEventListener('click', () => {
  byId('weights').hidden = !byId('weights').hidden;
  byId('weights-toggle').setAttribute('aria-expanded',!byId('weights').hidden);
});
byId('weights').addEventListener('click', event => {
  const tag = event.target.closest('[data-topic]');
  if (tag) filterTopic(tag.dataset.topic);
});
document.querySelector('thead').addEventListener('click', event => {
  const th = event.target.closest('th[data-key]');
  if (!th) return;
  state.direction = state.sort === th.dataset.key ? -state.direction : (th.dataset.key === 'marks' ? -1 : 1);
  state.sort = th.dataset.key;
  showRows();
});
byId('rows').addEventListener('click', event => {
  if (event.target.closest('.done-cell')) return;
  const row = event.target.closest('tr[data-id]');
  if (!row) return;
  const q = questions.find(question => question.id === row.dataset.id);
  const tag = event.target.closest('[data-topic]');
  if (tag) {
    filterTopic(tag.dataset.topic);
  } else if (event.target.closest('.save')) {
    storeFlag(savedKey,saved,q.id,!saved.has(q.id));
    showRows();
    (byId('rows').querySelector(`[data-id="${q.id}"] .save`) || byId('review')).focus();
  } else {
    if (!event.target.closest('.question')) row.querySelector('.question').focus();
    openViewer(q.paper,q);
  }
});
byId('rows').addEventListener('change', event => {
  if (!event.target.matches('.done-box')) return;
  setDone(event.target.closest('tr').dataset.id,event.target.checked);
  if (state.completion) focusSelect('completion');
});
byId('transcript').addEventListener('change', event => {
  if (event.target.id === 'viewer-done') setDone(viewer.question.id,event.target.checked);
});
byId('transcript').addEventListener('input',event=>{
  if (event.target.id !== 'question-remark') return;
  const id = viewer.question.id;
  const text = event.target.value;
  refreshRemarks();
  if (text.trim()) remarks.set(id,text);
  else remarks.delete(id);
  try { localStorage.setItem(remarksKey,JSON.stringify(Object.fromEntries(remarks))); studyProgress.changed(); } catch { studyProgress.changed(false); }
});
document.addEventListener('click',event=>{
  if (event.target.closest('[data-save-backup]')) saveBackup();
});
byId('preview').addEventListener('click', () => openViewer(activePaper()));
byId('close').addEventListener('click', () => byId('viewer').close());
byId('pane-question').addEventListener('click',()=>showViewerPane('question'));
byId('pane-scan').addEventListener('click',()=>showViewerPane('scan'));
byId('jump').addEventListener('change', event => chooseQuestion(questions.find(q => q.id === event.target.value)));
byId('prev').addEventListener('click', () => showPage(viewer.page-1));
byId('next').addEventListener('click', () => showPage(viewer.page+1));
byId('zoom').addEventListener('change', event => {
  const scroller = byId('scan-scroll');
  const img = byId('scan');
  const fraction = scroller.scrollTop / img.clientHeight;
  img.style.width = event.target.value+'%';
  scroller.scrollTop = fraction * img.clientHeight;
});
window.addEventListener('storage', event => {
  if (event.key === ermSavedKey || event.key === ermDoneKey || event.key === null) {
    refreshFlags(ermSavedKey,ermSaved);
    refreshFlags(ermDoneKey,ermDone);
    showRows();
  }
  if (event.key === doneKey || event.key === null) {
    refreshFlags(doneKey,done);
    showDone();
  }
  if (event.key === savedKey || event.key === null) {
    refreshFlags(savedKey,saved);
    showRows();
  }
  if (event.key === remarksKey || event.key === null) {
    refreshRemarks();
    showQuestionRemark();
  }
});
if (openSaved) state.savedOnly = true;
const linkedQuestion = questions.find(question => question.id === pageParams.get('question'));
if (linkedQuestion && !currentSelection().has(linkedQuestion.paper.id)) currentSelection().add(linkedQuestion.paper.id);
showPaper();
if (linkedQuestion) openViewer(linkedQuestion.paper,linkedQuestion);
recoverBackup().catch(()=>{ /* A blocked or expired backup should leave regular navigation available. */ });

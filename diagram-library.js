(() => {
  const byId = id=>document.getElementById(id);
  const search = byId('diagram-search');
  const lectureFilter = byId('diagram-lecture');
  const typeFilter = byId('diagram-type');
  const starredFilter = byId('diagram-starred');
  const grid = byId('diagram-grid');
  const split = byId('diagram-split');
  const list = byId('diagram-list');
  const detail = byId('diagram-detail');
  const viewControls = [...document.querySelectorAll('[data-diagram-view]')];
  const template = byId('diagram-card');
  const rowTemplate = byId('diagram-list-row');
  const empty = byId('diagram-empty');
  const reset = byId('diagram-reset');
  const backup = byId('diagram-backup');
  const backupStatus = byId('diagram-backup-status');
  const isErm = document.body.dataset.subject === 'erm';
  const isCao = document.body.dataset.subject === 'cao';
  const isC2c = document.body.dataset.subject === 'c2c';
  const isMl = document.body.dataset.subject === 'ml';
  const isUcs503 = document.body.dataset.subject === 'ucs503';
  const isJava = document.body.dataset.subject === 'ucs553';
  const groupByTopic = isJava || isCao || isMl || isUcs503;
  const chronological = groupByTopic || isC2c;
  const starField = isJava ? 'ucs553DiagramStars' : isUcs503 ? 'ucs503DiagramStars' : isMl ? 'mlDiagramStars' : isC2c ? 'c2cDiagramStars' : isCao ? 'caoDiagramStars' : isErm ? 'ermDiagramStars' : 'diagramStars';
  const starKey = studyDataKeys[starField];
  const layoutKey = isJava ? 'exam-desk.ucs553-diagram-layout.v1' : isUcs503 ? 'exam-desk.ucs503-diagram-layout.v1' : isMl ? 'exam-desk.ml-diagram-layout.v1' : isC2c ? 'exam-desk.c2c-diagram-layout.v1' : isCao ? 'cognitive-exam-desk.cao-diagram-layout.v1' : isErm ? 'cognitive-exam-desk.erm-diagram-layout.v1' : 'cognitive-exam-desk.diagram-layout.v1';
  const lecturePage = isJava ? 'ucs553-lectures.html' : isUcs503 ? 'ucs503-lectures.html' : isMl ? 'ml-lectures.html' : isC2c ? 'c2c-lectures.html' : isCao ? 'cao-lectures.html' : isErm ? 'erm-lectures.html' : 'lectures.html';
  const deckLabel = isCao || isErm ? 'Unit' : 'Lecture';
  const lectures = new Map(lectureCatalog.map(lecture=>[lecture.id,lecture]));
  const lectureOrder = new Map(lectureCatalog.map(({id},index)=>[id,index]));
  const diagrams = diagramCatalog.map(diagram=>({...diagram,lecture:lectures.get(diagram.deck)}))
    .sort((left,right)=>lectureOrder.get(left.deck)-lectureOrder.get(right.deck) || left.slide-right.slide);
  let layout = 'large';
  let selectedId;
  let renderedDiagram;
  let stars = new Set();
  let starredOnly = false;

  function normalize(text) {
    return text.toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu,' ')
      .replace(/\b(ac 3|tf idf|find s)\b/g,match=>match.replace(' ',''))
      .trim();
  }

  const searchable = new Map(diagrams.map(({id,lecture,title,type,context})=>[
    id, normalize(`${deckLabel} ${lecture.number} ${lecture.title} ${(isJava || isMl || isUcs503) ? lecture.group : ''} ${title} ${type} ${context}`)
  ]));

  function readStars() {
    try {
      const stored = JSON.parse(localStorage.getItem(starKey) || '[]');
      if (Array.isArray(stored)) stars = new Set(stored);
    } catch {
      // Leave the in-memory stars available if storage is blocked.
    }
  }

  function slideLabel(diagram) {
    const unit = (isJava || isUcs503) ? diagram.lecture.group.split(' · ')[0] + ' · ' : '';
    return `${unit}${deckLabel} ${diagram.lecture.number}${chronological ? " · "+diagram.lecture.title : ""} · Slide ${diagram.slide}`;
  }

  function prepareStar(star,diagram) {
    const starred = stars.has(diagram.id);
    star.dataset.diagramId = diagram.id;
    star.dataset.diagramAction = 'star';
    star.setAttribute('aria-label',`Star ${diagram.title}`);
    star.setAttribute('aria-pressed',String(starred));
    star.title = starred ? 'Remove star' : 'Star diagram';
    star.firstElementChild.textContent = starred ? '★' : '☆';
    star.addEventListener('click',()=>toggleStar(diagram.id));
  }

  function makeCard(diagram,showStar = true) {
    const card = template.content.firstElementChild.cloneNode(true);
    const source = `${lecturePage}?deck=${diagram.deck}&slide=${diagram.slide}`;
    const preview = card.querySelector('.diagram-preview');
    const drawing = diagram.lecture.figures?.[diagram.slide]?.diagram;
    preview.href = drawing || source;
    preview.setAttribute('aria-label',drawing ? `Open full-size diagram for ${diagram.title} (new tab)` : `Preview ${diagram.title} on its original slide (new tab)`);
    const image = card.querySelector('img');
    const asset = `${diagram.deck}/${diagram.slide}.webp`;
    if (!showStar) image.loading = 'eager';
    image.src = drawing || (showStar ? `slide-previews/screen/${asset}` : `lectures/${asset}`);
    card.querySelector('.diagram-type').textContent = diagram.type;
    card.querySelector('.diagram-source').textContent = slideLabel(diagram);
    card.querySelector('h2').textContent = diagram.title;
    card.querySelector('.diagram-context').textContent = diagram.context;
    const link = card.querySelector('.diagram-open');
    link.href = source;
    link.setAttribute('aria-label',`Open original slide for ${diagram.title} (new tab)`);
    const star = card.querySelector('.diagram-star');
    if (showStar) prepareStar(star,diagram);
    else star.remove();
    return card;
  }

  function showPreview(diagram) {
    selectedId = diagram?.id;
    if (renderedDiagram === diagram) return;
    renderedDiagram = diagram;
    detail.replaceChildren(...(diagram ? [makeCard(diagram,false)] : []));
    detail.scrollTop = 0;
  }

  function makeRow(diagram) {
    const row = rowTemplate.content.firstElementChild.cloneNode(true);
    const pick = row.querySelector('.diagram-pick');
    pick.dataset.diagramId = diagram.id;
    pick.dataset.diagramAction = 'pick';
    pick.setAttribute('aria-pressed',String(diagram.id === selectedId));
    pick.querySelector('strong').textContent = diagram.title;
    pick.querySelector('.diagram-source').textContent = slideLabel(diagram);
    pick.addEventListener('click',()=>{
      list.querySelector('.diagram-pick[aria-pressed="true"]')?.setAttribute('aria-pressed','false');
      pick.setAttribute('aria-pressed','true');
      showPreview(diagram);

    });
    prepareStar(row.querySelector('.diagram-star'),diagram);
    return row;
  }

  function render() {
    const {diagramId,diagramAction} = document.activeElement?.dataset || {};
    const query = normalize(search.value);
    const visible = diagrams.filter(diagram=>
      (!starredOnly || stars.has(diagram.id)) &&
      (!lectureFilter.value || (groupByTopic ? diagram.lecture.group : diagram.deck) === lectureFilter.value) &&
      (!typeFilter.value || diagram.type === typeFilter.value) &&
      searchable.get(diagram.id).includes(query)
    );
    const pinned = visible.filter(diagram=>stars.has(diagram.id));
    if (chronological) {
      const allPins = diagrams.filter(d=>stars.has(d.id));
      byId('cao-pin-count').textContent = allPins.length;
      const pinList = byId('cao-pins').querySelector('ul');
      pinList.replaceChildren(...allPins.map(d=>{
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = lecturePage+'?'+new URLSearchParams({deck:d.deck,slide:d.slide});
        link.textContent = d.title+' · '+slideLabel(d);
        li.append(link);
        return li;
      }));
      if (!allPins.length) {
        const hint = document.createElement('li');
        hint.textContent = 'Star a diagram to keep it here.';
        pinList.append(hint);
      }
    }
    const ordered = chronological ? visible : pinned.concat(visible.filter(diagram=>!stars.has(diagram.id)));
    byId('diagram-count').textContent = `${visible.length} of ${diagrams.length} entries${pinned.length ? ` · ${pinned.length} starred` : ''}`;
    reset.hidden = !search.value && !lectureFilter.value && !typeFilter.value && !starredOnly;
    empty.hidden = visible.length > 0;
    empty.textContent = starredOnly && !stars.size
      ? 'Star a diagram to keep it at the top of the library.'
      : 'No entries match these filters.';

    const listMode = layout === 'list';
    grid.hidden = listMode || !ordered.length;
    split.hidden = !listMode || !ordered.length;
    grid.classList.toggle('is-compact',layout === 'compact');
    const active = listMode ? list : grid;
    const matchingFocus = diagramId && `[data-diagram-id="${diagramId}"][data-diagram-action="${diagramAction}"]`;
    if (listMode) {
      const listOffset = list.scrollTop;
      showPreview(ordered.find(diagram=>diagram.id === selectedId) || ordered[0]);
      list.replaceChildren(...ordered.map(makeRow));
      list.scrollTop = listOffset;
    } else {
      const gridOffset = grid.scrollTop;
      grid.replaceChildren(...ordered.map(diagram=>makeCard(diagram)));
      grid.scrollTop = gridOffset;
    }
    if (matchingFocus) (active.querySelector(matchingFocus) || starredFilter).focus({preventScroll:true});
  }

  function setLayout(value) {
    layout = value;
    for (const button of viewControls) {
      button.setAttribute('aria-pressed',String(button.dataset.diagramView === layout));
    }
    render();
  }

  function toggleStar(id) {
    readStars();
    if (stars.has(id)) stars.delete(id);
    else stars.add(id);
    try {
      localStorage.setItem(starKey,JSON.stringify([...stars]));
      studyProgress.changed();
    } catch {
      studyProgress.changed(false);
      backupStatus.textContent = 'Browser storage is unavailable. Stars are available until you leave this page.';
    }
    render();
  }

  const decks = new Set(diagrams.map(diagram=>diagram.deck));
  for (const lecture of lectureCatalog) {
    if (groupByTopic) {
      if (decks.has(lecture.id) && ![...lectureFilter.options].some(o=>o.value===lecture.group))
        lectureFilter.add(new Option(lecture.group,lecture.group));
    } else if (decks.has(lecture.id)) lectureFilter.add(new Option(`${deckLabel} ${lecture.number} · ${lecture.title}`,lecture.id));
  }
  const types = {Chart:'Charts',Diagram:'Diagrams',Flowchart:'Flowcharts',Table:'Tables'};
  if (isJava) delete types.Chart;
  if (isUcs503) Object.assign(types,{UML:'UML diagrams',DFD:'Data flow diagrams (DFD)'});
  for (const [type,label] of Object.entries(types)) typeFilter.add(new Option(label,type));

  for (const button of viewControls) {
    button.addEventListener('click',()=>{
      setLayout(button.dataset.diagramView);
      try { localStorage.setItem(layoutKey,layout); } catch {}
    });
  }

  search.addEventListener('input',()=>render());
  lectureFilter.addEventListener('change',()=>render());
  typeFilter.addEventListener('change',()=>render());
  starredFilter.addEventListener('click',()=>{
    starredOnly = !starredOnly;
    starredFilter.setAttribute('aria-pressed',String(starredOnly));
    render();
  });
  reset.addEventListener('click',()=>{
    search.value = lectureFilter.value = typeFilter.value = '';
    starredOnly = false;
    starredFilter.setAttribute('aria-pressed','false');
    lectureFilter.dispatchEvent(new Event('change',{bubbles:true}));
    typeFilter.dispatchEvent(new Event('change',{bubbles:true}));
    search.focus();
  });

  backup.addEventListener('click',async ()=>{
    backup.disabled = true;
    backupStatus.textContent = 'Saving backup…';
    try {
      await studyProgress.save({[starField]:[...stars]});
      backupStatus.textContent = 'Backup saved on this device.';
    } catch {
      backupStatus.textContent = 'Could not save a backup. Check that cookies and browser storage are enabled.';
    } finally {
      backup.disabled = false;
    }
  });

  window.addEventListener('storage',event=>{
    if (event.key === starKey || event.key === null) {
      readStars();
      render();
    }
  });

  readStars();
  try {
    const preference = localStorage.getItem(layoutKey);
    if (viewControls.some(button=>button.dataset.diagramView === preference)) layout = preference;
  } catch {}
  setLayout(layout);
  studyProgress.restore().then(restored=>{
    if (!restored.includes(starField)) return;
    readStars();
    render();
    backupStatus.textContent = 'Diagram stars restored from your local backup.';
  }).catch(()=>{ /* The index remains available if backup recovery fails. */ });
})();

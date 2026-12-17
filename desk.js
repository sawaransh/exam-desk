(() => {
  const get = selector=>document.querySelector(selector);
  const menu = get('.course-menu');
  if (menu) {
    document.addEventListener('click',e=>{ if (!menu.contains(e.target)) menu.open=false; });
    document.addEventListener('focusin',e=>{ if (!menu.contains(e.target)) menu.open=false; });
    menu.addEventListener('keydown',e=>{
      if (e.key==='Escape') {menu.open=false; menu.querySelector('summary').focus();}
    });
  }
  const key = studyProfile.prefix+'exam-desk.resume.v1';
  function remember(data) {
    try { localStorage.setItem(key,JSON.stringify(data)); } catch {}
  }
  const file = location.pathname.split('/').pop();
  const code = menu?.querySelector('[aria-current] b')?.textContent;
  const slide = get('#slide-status');
  if (slide) {
    const update = ()=>{
      if (!position.deck || !position.slide) return;
      remember({page:file,deck:position.deck.id,slide:position.slide,label:code+' · '+slide.textContent,
        title:position.deck.title,detail:'Lecture slides'});
    };
    new MutationObserver(update).observe(slide,{childList:true});
    update();
  }
  if (get('#practice-title')) remember({page:file,label:code+' · Question '+file.match(/\d+/)?.[0],
    title:get('#practice-title').textContent,detail:'Case practice'});

  const workspace = get('#workspace');
  if (workspace && get('.question-table')) {
    const density=document.createElement('button');
    density.type='button';
    density.id='density';
    density.className='secondary';
    density.setAttribute('aria-controls','rows');
    const compact=on=>{
      workspace.classList.toggle('dense',on);
      density.textContent=on?'Show prompts':'Titles only';
      density.title=on?'Show full questions in the list':'Show just the question titles';
    };
    let titlesOnly=true;
    try {titlesOnly=localStorage.getItem('exam-desk.compact')!=='no';} catch {}
    compact(titlesOnly);
    density.onclick=()=>{
      const next=!workspace.classList.contains('dense');
      compact(next);
      try { localStorage.setItem('exam-desk.compact',next?'yes':'no'); } catch {}
    };
    get('.panel-actions').prepend(density);
    const filters=document.createElement('button');
    filters.type='button';
    filters.className='secondary mobile-filters';
    filters.setAttribute('aria-expanded','false');
    filters.setAttribute('aria-controls','topic completion mobile-sort');
    const syncFilters=()=>{
      const count=['#topic','#completion'].filter(id=>get(id).value).length;
      filters.textContent=filters.getAttribute('aria-expanded')==='true'?'Hide filters':'Filters'+(count?' · '+count:'');
    };
    filters.onclick=()=>{
      filters.setAttribute('aria-expanded',String(filters.getAttribute('aria-expanded')!=='true'));
      syncFilters();
    };
    get('.filters').prepend(filters);
    new MutationObserver(syncFilters).observe(get('#rows'),{childList:true});
    syncFilters();
  }
  const launch = get('.launch');
  if (!launch || get('#subjects').hidden) return;
  const dialog=get('#library');
  const librarySearch=get('#library input');
  let entries=[];
  let kind='All';
  function listSaved() {
    const terms=librarySearch.value.toLowerCase().trim().split(/\s+/);
    const results=get('#library .finder-results');
    results.replaceChildren();
    const matches=entries.filter(row=>{
      if(kind!=='All' && !(kind==='Notes' ? row.note : row.kind===kind)) return false;
      const text=[row.title,row.meta,row.note].join(' ').toLowerCase();
      return terms.every(term=>text.includes(term));
    });
    get('#library .finder-status').textContent=matches.length ? matches.length+' saved '+(matches.length===1?'item':'items')
      : entries.length?'No matches. Try another search or filter.':'Star a question or diagram, write a remark or save a draft to see it here.';
    for(const row of matches) {
      const li=document.createElement('li');
      const link=document.createElement('a');
      link.href=row.href;
      for(const [tag,txt] of [['small',row.meta],['strong',row.title],['span',row.note]]) {
        if(!txt) continue;
        const part=document.createElement(tag);
        part.textContent=txt;
        link.append(part);
      }
      li.append(link);
      results.append(li);
    }
    results.scrollTop=0;
  }
  get('.desk-saved').addEventListener('click',event=>{
    event.preventDefault();
    listSaved();
    dialog.showModal();
  });
  librarySearch.addEventListener('input',listSaved);
  const buttons=dialog.querySelectorAll('[data-kind]');
  buttons.forEach(button=>button.onclick=()=>{
    kind=button.dataset.kind;
    for(const other of buttons) other.setAttribute('aria-pressed',String(other===button));
    listSaved();
  });
  function notes(name) {
    try { return JSON.parse(localStorage.getItem(studyDataKeys[name]))||{}; } catch { return {}; }
  }
  const bank=new Map(savedCatalog.map(row=>[row.prefix,row]));
  const initial = launch.cloneNode(true);
  function resume(cards) {
    const item = initial.cloneNode(true);
    launch.replaceChildren(...item.childNodes);
    let last;
    try { last = JSON.parse(localStorage.getItem(key)); } catch {}
    if (!last || !last.title) return;
    const params = new URLSearchParams();
    const match = cards.some(card=>{
      const prefix=card.dataset.course;
      if (last.page===prefix+'exam-papers.html' && prefix!=='erm-' && bank.get(prefix)?.papers.some(q=>q[0]===last.question)) {
        params.set('question',last.question);
        return true;
      }
      if (last.page===prefix+'lectures.html' && last.deck && Number.isInteger(last.slide)) {
        params.set('deck',last.deck);
        params.set('slide',last.slide);
        return true;
      }
      return prefix==='erm-' && /^erm-question-[1-7]\.html$/.test(last.page);
    });
    if (!match) return;
    get('.launch-label').textContent=last.label;
    get('.launch h2').textContent=last.title;
    get('.launch p').textContent=last.detail;
    const link=document.createElement('a');
    link.href=last.page+(params.size?'?'+params:'');
    link.append('Continue ',get('.launch svg'));
    get('.launch button').replaceWith(link);
  }
  function dashboard() {
    const cards=[...document.querySelectorAll('.subject-card')];
    const flags = name=>{
      try { return new Set(studyProgress.readFlags(studyDataKeys[name])); } catch { return new Set(); }
    };
    const done=flags('done'), cases=flags('ermDone');
    entries=[];
    let count=0,total=0;
    // Saved stays global. Progress and resume are scoped to the visible subjects.
    for (const course of pathway.courses) {
      const {prefix,code}=course;
      const {papers,figures}=bank.get(prefix) || {papers:[],figures:[]};
      const ids=papers.map(q=>q[0]);
      const erm=prefix==='erm-';
      const starred=flags(erm?'ermSaved':'saved');
      const marked=erm?cases:done;
      const written=notes(erm?'ermAnswers':'remarks');
      for(const [id,label,title] of papers) {
        const note=typeof written[id]==='string'?written[id].trim():'';
        if (!starred.has(id) && !note) continue;
        const href=erm?'erm-question-'+id.slice(1)+'.html':prefix+'exam-papers.html?'+new URLSearchParams({question:id});
        const meta=[starred.has(id)?'★':'',erm?code+' · '+label:label,marked.has(id)?'Done':'',note?(erm?'Draft':'Remark'):''].filter(Boolean).join(' · ');
        entries.push({kind:starred.has(id)?'Questions':'Notes',title,meta,href,note});
      }
      if(figures.length){
        const pins=flags(diagramField(prefix));
        for(const [id,deck,slide,title] of figures) {
          if(!pins.has(id))continue;
          entries.push({kind:'Diagrams',title,meta:code+' · Diagram · Slide '+slide,
            href:course.pages.lectures+'?'+new URLSearchParams({deck,slide})});
        }
      }

      const card=cards.find(item=>item.dataset.course===prefix);
      if (!card) continue;
      card.querySelector('.subject-progress').hidden=!ids.length;
      card.querySelector('progress').hidden=!ids.length;
      if (!ids.length) continue;
      const completed=ids.filter(id=>(card.dataset.course==='erm-'?cases:done).has(id)).length;
      count+=completed;
      total+=ids.length;
      card.querySelector('progress').max=ids.length;
      card.querySelector('progress').value=completed;
      card.querySelector('.course-score').textContent=completed+' of '+ids.length+' done';
      card.querySelector('.course-rate').textContent=Math.round(100*completed/ids.length)+'%';
    }
    get('.total-progress').hidden=!total;
    get('.total-progress progress').max=total || 1;
    get('#desk-total').textContent=count+' of '+total+' questions done';
    get('.total-progress progress').value=count;
    get('#home-saved').textContent=entries.length;
    if(dialog.open)listSaved();
    resume(cards);
  }
  dashboard();
  studyProgress.restore().then(dashboard).catch(()=>{});
  for (const event of ['pageshow','storage','exam-desk-progress']) window.addEventListener(event,dashboard);
})();

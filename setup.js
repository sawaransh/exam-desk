(() => {
  const {branches,stored,choose,valid,forTerm}=pathway;
  const params=new URLSearchParams(location.search);
  const all=params.has('all');
  const requested=params.get('branch');
  const branch=Object.hasOwn(branches,requested) ? requested : '';
  const semester=Number(params.get('semester'));
  const setup=document.getElementById('setup');
  const selected=all || params.has('choose') ? null :
    params.has('branch') ? (valid(branch,semester) ? choose(branch,semester) : null) : stored();
  // Don't replay an old selection on reload or overwrite another profile on sign-out.
  if (selected && branch && stored()?.branch===branch && stored()?.semester===semester) {
    history.replaceState(null,'','desk.html');
  }
  const destination=selected?.branch || branch;
  const contribution='faq.html'+(destination?'?branch='+encodeURIComponent(destination):'')+
    (selected?'&semester='+selected.semester:'');
  const arrow='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  const url=(b,n)=>'desk.html?branch='+encodeURIComponent(b)+(n?'&semester='+n:'');
  const countLabel=n=>n ? n+' subject'+(n===1?'':'s') : 'Coming soon';
  const list=all ? pathway.courses : selected ? forTerm(selected.branch,selected.semester) : [];
  function card(course) {
    const li=document.createElement('li');
    li.className='subject-card';
    li.dataset.course=course.prefix;
    const art=subjectIcons[course.id] || '<path d="M10 13h20l6 5 6-5h20v37H42l-6 5-6-5H10zM36 18v37"/>';
    li.innerHTML='<a class="subject-link"><span class="subject-id"></span>'+
      '<svg class="art" viewBox="0 0 72 64" aria-hidden="true" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>'+
      '<h2></h2><span class="subject-progress"><span class="course-score"></span><span class="course-rate"></span></span>'+
      '<progress value="0" max="1"></progress></a>'+
      '<details class="subject-options"><summary><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="10" r="1.55"/><circle cx="10" cy="10" r="1.55"/><circle cx="16" cy="10" r="1.55"/></svg></summary><div class="shortcuts"></div></details>';
    const options=li.querySelector('details');
    const summary=options.querySelector('summary');
    summary.title='Open a section of '+course.name;
    summary.setAttribute('aria-label',summary.title);
    options.addEventListener('toggle',()=>{
      if (!options.open) return;
      const box=summary.getBoundingClientRect();
      const below=window.innerHeight-box.bottom;
      options.classList.toggle('above',below<options.querySelector('.shortcuts').offsetHeight+12 && box.top>below);
    });
    li.querySelector('a').href=course.href;
    li.querySelector('.subject-id').textContent=course.code;
    li.querySelector('h2').textContent=course.name;
    li.querySelector('progress').setAttribute('aria-label',course.code+' questions completed');
    for (const [part,title] of [['papers',course.practice?'Practice':'Papers'],['lectures','Lectures'],['diagrams','Diagrams'],['formulas','Formulas'],['syllabus','Syllabus']]) {
      if (!course.pages[part]) continue;
      const a=document.createElement('a');
      a.href=course.pages[part];
      a.title=title;
      a.setAttribute('aria-label',course.code+' '+title);
      a.innerHTML=subjectIcons[title] || '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5"/></svg>';
      a.append(title);
      li.querySelector('.shortcuts').append(a);
    }
    return li;
  }
  if (list.length) {
    document.getElementById('subjects').hidden=false;
    const label=document.getElementById('path-label');
    label.textContent=all?'Choose branch':selected.branch+' · Semester '+selected.semester;
    label.setAttribute('aria-label',label.textContent+' · Change branch or semester');
    document.getElementById('home-title').textContent=all?'All subjects':'Subjects';
    const browse=document.getElementById('all-link');
    if (all) {browse.textContent='My desk';browse.href='desk.html';}
    document.querySelector('.desk-grid').append(...list.map(card));
    const dismiss=event=>{
      const open=document.querySelector('.subject-options[open]');
      if (open && !open.contains(event.target)) open.open=false;
    };
    document.addEventListener('click',dismiss);
    document.addEventListener('focusin',dismiss);
    document.addEventListener('keydown',event=>{
      if(event.key!=='Escape') return;
      const open=document.querySelector('.subject-options[open]');
      if(open) {open.open=false;open.querySelector('summary').focus();}
    });
    return;
  }
  setup.hidden=false;
  document.querySelector('.skip').href='#setup';
  document.querySelector('.skip').textContent='Skip to selection';
  document.querySelector('.desk-saved').hidden=true;
  const previous=stored();
  const back=selected ? url(selected.branch) : branch ? 'desk.html?choose' : previous ? 'desk.html' : './';
  const backLabel=selected ? 'Change semester' : branch ? 'Change branch' : previous ? 'My desk' : 'Overview';
  const title=selected ? selected.branch+' · Semester '+selected.semester : branch ? 'Choose your semester' : 'Choose your branch';
  document.title=title+' · Exam Desk';
  setup.innerHTML='<a class="step-back" href="'+back+'">'+arrow+backLabel+'</a>'+
    '<section class="choice-panel"><div class="step-progress"></div><h1>'+title+'</h1>'+
    '<p class="step-description"></p><div class="step-options"></div></section>'+
    '<footer class="desk-footer"><a href="desk.html?all">Browse all subjects</a><a href="'+contribution+'">Contributor FAQ →</a></footer>';
  const area=setup.querySelector('.step-options');
  const progress=setup.querySelector('.step-progress');
  const desc=setup.querySelector('.step-description');
  if (selected) {
    progress.textContent='Coming soon';
    desc.textContent='There are no subjects here yet. You can browse the full library or help add material for this semester.';
    area.innerHTML='<a class="step-primary" href="desk.html?all">Explore all subjects '+arrow+'</a><a class="step-secondary" href="desk.html?choose">Choose another branch</a>';
    setup.querySelector('.desk-footer a').hidden=true;
    return;
  }
  progress.innerHTML='<span>Step '+(branch?'2':'1')+' of 2</span>';
  if (branch) {
    desc.textContent=branch+' · '+branches[branch].name;
    area.classList.add('semester-picks');
    if (!Object.values(branches[branch].terms).some(courses=>courses.length)) desc.textContent+=' · Coming soon';
    for(let n=1;n<=curriculum.semesterCount;n++) {
      const count=forTerm(branch,n).length;
      const a=document.createElement('a');
      a.href=url(branch,n);
      a.className='semester-option'+(count?' ready':'');
      a.innerHTML='<strong>Semester '+n+'</strong><span>'+countLabel(count)+'</span>';
      if (!count) a.querySelector('span').classList.add('sr');
      if (previous?.branch===branch && previous.semester===n) a.setAttribute('aria-current','true');
      area.append(a);
    }
  } else {
    desc.hidden=true;
    area.classList.add('branch-picks');
    for(const [id,info] of Object.entries(branches)) {
      const a=document.createElement('a');
      a.href=url(id);
      const live=Object.keys(info.terms).filter(n=>forTerm(id,Number(n)).length);
      const icon=id==='ECE'?'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3m6 3h-3m3 6h-3M9 18v3m6-3v3M3 9h3m-3 6h3M10 10h4v4h-4z"/>':'<path d="M3 5h18v12H3zM1 20h22M10 8l-3 3 3 3m4-6 3 3-3 3"/>';
      a.innerHTML='<svg class="branch-icon" aria-hidden="true" width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+icon+'</svg><span><strong></strong><small></small></span><em></em>'+arrow;
      a.querySelector('strong').textContent=id;
      a.querySelector('small').textContent=info.name;
      a.querySelector('em').textContent=live.length?'Semester'+(live.length>1?'s ':' ')+live.join(', '):'Coming soon';
      if (live.length) a.className='ready';
      if (previous?.branch===id) a.setAttribute('aria-current','true');
      area.append(a);
    }
  }
})();

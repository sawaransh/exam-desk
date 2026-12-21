// Preferences belong to the current local profile. They never gate shared URLs.
const pathway = (() => {
  const key = studyProfile.prefix+'exam-desk.semester.v1';
  const branches = curriculum.branches;
  const courses = Object.entries(curriculum.courses).map(([id,course])=>{
    const p=course.prefix;
    const pages={
      papers:course.papers===false ? null : course.papers || p+'exam-papers.html',
      lectures:course.lectures===false ? null : p+'lectures.html',
      diagrams:course.diagrams===false ? null : p+'diagrams.html',
      syllabus:course.syllabus===false ? null : course.syllabus || p+'syllabus.html',
      formulas:course.formulas ? p+'formulas.html' : null
    };
    const code=id.toUpperCase().replace(/(\D)(\d)/,'$1 $2');
    return {...course,id,code,pages,href:pages[course.start] || pages.papers || pages.lectures || pages.diagrams || pages.syllabus};
  });
  const byId = new Map(courses.map(course=>[course.id,course]));
  function valid(branch,semester) {
    return Object.hasOwn(branches,branch) && Number.isInteger(semester) &&
      semester>=1 && semester<=curriculum.semesterCount;
  }
  function stored() {
    try {
      const item=JSON.parse(localStorage.getItem(key));
      if (item && valid(item.branch,item.semester)) return item;
    } catch {}
    return null;
  }
  function forTerm(branch,semester) {
    if (!valid(branch,semester)) return [];
    return (branches[branch].terms[semester] || []).map(id=>byId.get(id)).filter(Boolean);
  }
  function choose(branch,semester) {
    if (!valid(branch,semester)) return;
    const choice={branch,semester};
    try { localStorage.setItem(key,JSON.stringify(choice)); } catch {}
    return choice;
  }
  function currentCourses() {
    const term=stored();
    if (!term || new URLSearchParams(location.search).has('all')) return [];
    return forTerm(term.branch,term.semester);
  }
  function menu() {
    const nav=document.querySelector('.course-menu nav');
    if (!nav) return;
    const current=document.body.dataset.finderSubject;
    const page=location.pathname.split('/').pop();
    const section=['lectures','diagrams','syllabus'].find(k=>page.endsWith(k+'.html')) || 'papers';
    const scoped=currentCourses();
    const list=scoped.some(c=>c.id===current) ? scoped : courses;
    nav.replaceChildren();
    for (const c of list) {
      if (!c.pages[section] && c.id!==current) continue;
      const a=document.createElement('a');
      a.href=c.pages[section] || c.href;
      if (c.id===current) a.setAttribute('aria-current','true');
      const code=document.createElement('b');
      code.textContent=c.code;
      a.append(code,c.name);
      nav.append(a);
    }
    const change=document.createElement('a');
    change.className='change-term';
    change.href='desk.html?choose';
    change.textContent='Change branch or semester →';
    nav.append(change);
  }
  menu();
  window.addEventListener('pageshow',e=>{if (e.persisted) menu();});
  window.addEventListener('storage',e=>{if (e.key===key) menu();});
  return {courses,branches,valid,stored,choose,forTerm,currentCourses};
})();

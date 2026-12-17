(() => {
  const saved=pathway.stored();
  if (saved || studyProfile.uid) {
    for(const link of document.querySelectorAll('[data-start]')) link.textContent='Open my desk';
    document.querySelector('#guest-note').textContent=saved ? saved.branch+' · Semester '+saved.semester : 'Choose your branch and semester to begin.';
  }
  const preview=document.querySelector('.mini');
  const options=preview.querySelector('.answers');
  const answer=preview.querySelector('#answer');
  let chosen;
  for(const button of options.querySelectorAll('button')) button.onclick=()=>{
    chosen=button;
    options.hidden=true;
    answer.hidden=false;
    preview.classList.add('solved');
    preview.querySelector('.mini-foot span').textContent='2 votes for A · 1 for B';
    answer.querySelector('p').textContent=(button.dataset.answer==='A'?'Correct! ':'It’s A. ')+'Two of the three nearest points belong to Class A.';
    answer.querySelector('button').focus({preventScroll:true});
  };
  preview.querySelector('#retry').onclick=()=>{
    options.hidden=false;
    answer.hidden=true;
    preview.classList.remove('solved');
    preview.querySelector('.mini-foot span').textContent='Try it here';
    chosen.focus({preventScroll:true});
  };
  const features={
    papers:['ucs503-exam-papers.html','Open Software Engineering papers','The Software Engineering past paper picker'],
    walkthrough:['ucs503-exam-papers.html?question=ucs503-may25-4%28a%29','Try a step-by-step solution','A control flow graph with the isosceles triangle path highlighted'],
    diagrams:['ml-diagrams.html','Explore Machine Learning diagrams','The diagram index with slide previews and topic filters']
  };
  const link=document.querySelector('#tour-link');
  const buttons=document.querySelectorAll('[data-tour]');
  for(const b of buttons) b.onclick=()=>{
    const key=b.dataset.tour;
    const [href,title,alt]=features[key];
    for(const other of buttons) other.setAttribute('aria-pressed',String(other===b));
    link.href=href;
    link.querySelector('span').textContent=title+' ↗';
    const img=link.querySelector('img');
    img.alt=alt;
    img.src='docs/showcase/'+key+'.png';
  };
  document.querySelector('#course-count').textContent=pathway.courses.length;
  // Count each course only once, even when several programmes share it.
  const pastPapers=new Set();
  let questions=0,visuals=0;
  for (const {prefix,papers,figures} of savedCatalog) {
    const course=pathway.courses.find(c=>c.prefix===prefix);
    if (!course) continue;
    questions+=papers.length;
    visuals+=figures.length;
    if (course.practice || prefix==='erm-') continue;
    for (const [,label] of papers) {
      if (prefix==='ucs553-' && / · (Unit \d+|Mock) · /.test(label)) continue;
      pastPapers.add(prefix+label.split(' · Q')[0]);
    }
  }
  document.querySelector('#paper-count').textContent=pastPapers.size;
  document.querySelector('#question-count').textContent=questions;
  document.querySelector('#visual-count').textContent=visuals;
  document.querySelector('#availability').textContent=Object.entries(pathway.branches).map(([code,branch])=>{
    const active=Object.keys(branch.terms).filter(k=>branch.terms[k].length);
    return code+(active.length?' · Semester '+active.join(', '):' · Coming soon');
  }).join('     /     ');
  for (const course of pathway.courses) {
    const a=document.createElement('a');
    a.href=course.href;
    const small=document.createElement('small');
    small.textContent=course.code;
    a.append(small,course.name);
    document.querySelector('#catalog-links').append(a);
  }
})();

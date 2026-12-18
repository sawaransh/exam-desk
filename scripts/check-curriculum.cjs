// Run with Node from the repository root. Does not load a browser or student data.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const read = name=>fs.readFileSync(path.join(root,name),'utf8');
const config=vm.runInNewContext(read('curriculum.js')+'\ncurriculum');
const {courses,branches,semesterCount}=config;
const saved=vm.runInNewContext(read('saved-catalog.js')+'\nsavedCatalog');
const prefixes=new Set(), assigned=new Set();
assert(Number.isInteger(semesterCount) && semesterCount>0);
for (const [branch,info] of Object.entries(branches)) {
  assert(/^[A-Z0-9-]+$/.test(branch) && info.name, 'Check branch code and name for '+branch);
  for (const [semester,ids] of Object.entries(info.terms)) {
    const label=branch+' semester '+semester;
    assert(/^[1-9]\d*$/.test(semester) && Number(semester)<=semesterCount,label);
    assert(Array.isArray(ids) && ids.length===new Set(ids).size,'Invalid or repeated courses in '+label);
    for (const id of ids) {
      assert(Object.hasOwn(courses,id),'Unknown course '+id+' in '+label);
      assigned.add(id);
    }
  }
}
for (const [id,course] of Object.entries(courses)) {
  const p=course.prefix;
  assert(/^[a-z]+[0-9]+$/.test(id) && course.name,'Check course code and name for '+id);
  assert(assigned.has(id),id+' has no semester assignment');
  assert((id==='ucs420' ? p==='' : /^[a-z0-9]+-$/.test(p)) && !prefixes.has(p),'Missing or duplicate prefix for '+id);
  prefixes.add(p);
  assert(saved.some(c=>c.prefix===p),'Rebuild saved catalog for '+id);
  const resources=[p+'lectures.html',p+'lecture-catalog.js','search-index/'+id+'.json'];
  if (course.papers!==false) resources.push(course.papers || p+'exam-papers.html');
  if (course.syllabus!==false) {
    resources.push(p+'syllabus.html','course-zip.js','course-zip-worker.js','course-zip.css');
    const syllabus=read(p+'syllabus.html');
    assert(syllabus.includes('id="course-zip"') && syllabus.includes('src="course-zip.js') &&
      syllabus.includes('src="'+p+'lecture-catalog.js'),id+' is missing its lecture download');
    const viewer=read(p+'lectures.html');
    const decks=vm.runInNewContext(read(p+'lecture-catalog.js')+'\nlectureCatalog');
    assert(decks.length,id+' needs lecture materials');
    for (const deck of decks) {
      resources.push(id==='ucs421' ? 'erm-assets/'+deck.filename : 'lecture-pdfs/'+deck.id+'.pdf');
      const ext=deck.filename.match(/\.pptx?$/i);
      if (ext && viewer.includes('id="lecture-original"')) resources.push('lecture-originals/'+deck.id+ext[0].toLowerCase());
    }
  }
  if (course.diagrams!==false) resources.push(p+'diagrams.html',p+'diagram-catalog.js');
  if (course.formulas) resources.push(p+'formulas.html');
  for (const file of resources) {
    assert(fs.existsSync(path.join(root,file)),id+' needs '+file);
    if (file.endsWith('.html')) {
      const html=read(file);
      assert(html.includes('data-finder-subject="'+id+'"') && html.includes('src="pathway.js'),file+' needs its course ID and navigation');
    }
  }
}
assert.equal(prefixes.size,saved.length,'Rebuild the saved catalog');
console.log('Verified '+prefixes.size+' courses across '+Object.keys(branches).length+' branches.');

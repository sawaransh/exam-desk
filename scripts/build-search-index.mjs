import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';

// Run from the site root after updating a lecture catalog or study material.
const read = path => readFileSync(path,'utf8');
const fromScript = (path, expression) => runInNewContext(read(path) + '\n' + expression);
const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const collapse = text => text.replace(/\s+/g,' ').trim();
const plain = html => collapse(html.replace(/<[^>]*>/g,' ').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,(_, entity)=>{
  if (!entity.startsWith('#')) return entities[entity] || _;
  const number = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2),16) : Number(entity.slice(1));
  return String.fromCodePoint(number);
}));
const {courses:registry} = fromScript('curriculum.js','curriculum');
const courses = Object.entries(registry).map(([code,course])=>{
  const p=course.prefix;
  const paperFile=p+'papers.js';
  return {
    code, catalog:p+'lecture-catalog.js', viewer:p+'lectures.html',
    ...(course.diagrams===false ? {} : {diagrams:p+'diagram-catalog.js'}),
    ...(course.syllabus===false ? {} : {syllabus:p+'syllabus.html'}),
    ...(!['ucs420','ucs421','ucs510'].includes(code) && existsSync(paperFile)
      ? {papers:paperFile,paperPage:course.papers || p+'exam-papers.html'} : {})
  };
});
const folder = 'search-index';
mkdirSync(folder,{recursive:true});

function slideUrl(viewer,deck,slide) {
  return viewer + '?' + new URLSearchParams({deck,slide});
}

// With no arguments retain the full rebuild. Validate every ID before writing any file.
const selected = new Set(process.argv.slice(2).map(id=>id.toLowerCase()));
for (const id of selected) {
  if (!Object.hasOwn(registry,id)) throw new Error('Unknown curriculum course ID: '+id);
}
for (const course of courses) {
  if (selected.size && !selected.has(course.code)) continue;
  const index = [];
  const lectureCatalog = fromScript(course.catalog,'lectureCatalog');
  for (const deck of lectureCatalog) {
    const pages = JSON.parse(read(join('lectures',deck.id,'text.json')));
    if (pages.length !== deck.count) throw new Error(`Page count differs for ${deck.id}`);
    const pageWord = deck.section || deck.pageMode ? 'Page' : 'Slide';
    for (const [i, text] of pages.entries()) {
      const section = deck.group || deck.section || `${course.code === 'ucs421' ? 'Unit' : 'Lecture'} ${deck.number}`;
      const first = text.split(/\r?\n/).map(collapse).find(line=>line.length>=4 && /\p{L}/u.test(line));
      const label = deck.chapters ? (deck.chapters.filter(([page])=>page<=i+1).at(-1)?.[1] || deck.title)
        : first && first.length<=78 && !deck.title.toLowerCase().includes(first.toLowerCase()) ? first : deck.title;
      index.push(['slides',label,`${section} · ${deck.title} · ${pageWord} ${i+1}`,slideUrl(course.viewer,deck.id,i+1),collapse(text)]);
    }
  }
  if (course.diagrams) {
    for (const {deck,slide,type,title,context} of fromScript(course.diagrams,'diagramCatalog')) {
      index.push(['diagrams',title,`${type} · Slide ${slide}`,slideUrl(course.viewer,deck,slide),collapse(context)]);
    }
  }
  if (course.code === 'ucs420' || course.code === 'ucs510') {
    const cao = course.code === 'ucs510';
    const solutions = fromScript(cao ? 'cao-papers.js' : 'solutions.js','solutions');
    for (const question of fromScript(cao ? 'cao-papers.js' : 'data.js','questions')) {
      index.push(['questions',question.subtopic,
        `${question.paper.code} · ${question.paper.name} · Q${question.number}`,
        (cao ? 'cao-exam-papers.html?' : 'exam-papers.html?') + new URLSearchParams({question:question.id}),
        collapse([question.prompt,question.data,...question.topics,plain(solutions[question.id] || '')].join(' '))]);
    }
  }
  if (course.papers) {
    const questions = runInNewContext(read(course.catalog) + '\n' + read(course.papers) + '\nquestions');
    for (const q of questions) index.push(['questions',q.subtopic,
      `${q.paper.code} · ${q.paper.name} · Q${q.number}`,
      course.paperPage+'?'+new URLSearchParams({question:q.id}),collapse([q.prompt,q.data,...q.topics,plain(q.answer || '')].join(' '))]);
  }
  if (course.code === 'ucs421') {
    for (let n=1; n<=7; n++) {
      const filename = `erm-question-${n}.html`;
      const html = read(filename);
      const [,title] = html.match(/<h1 id="practice-title">([^<]+)<\/h1>/);
      const [,prompt] = html.match(/<div class="erm-prompt">([\s\S]*?)<\/div>/);
      const [,solution = ''] = html.match(/<div class="solution-body erm-solution">([\s\S]*?)<\/details>/) || [];
      index.push(['questions',plain(title),`Question ${n}`,filename,plain(prompt + ' ' + solution)]);
    }
  }
  if (course.syllabus && existsSync(course.syllabus)) {
    const html = read(course.syllabus);
    for (const [,exam,units] of html.matchAll(/<ol class="erm-units(?: ucs503-units)?"(?: data-exam="([^"]+)")?>([\s\S]*?)<\/ol>/g)) {
      for (const [i,unit] of [...units.matchAll(/<li(?: id="([^"]+)")?>\s*<h3>([^<]+)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].entries()) {
        const [,id,title,description] = unit;
        const topic = exam ? exam + ' · Topic ' + (i+1) : 'Topic ' + (i+1);
        index.push(['syllabus',plain(title),topic,course.syllabus + (id ? '#' + id : '#exam-units'),plain(description)]);
      }
    }
  }
  writeFileSync(join(folder,`${course.code}.json`),JSON.stringify(index)+'\n');
  console.log(`${course.code}: ${index.length} searchable entries`);
}

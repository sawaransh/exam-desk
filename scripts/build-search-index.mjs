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
const courses = [
  {code:'uml501',papers:'ml-papers.js',paperPage:'ml-exam-papers.html',diagrams:'ml-diagram-catalog.js',catalog:'ml-lecture-catalog.js',viewer:'ml-lectures.html',syllabus:'ml-syllabus.html'},
  {code:'ucs548',papers:'ds-papers.js',paperPage:'ds-exam-papers.html',catalog:'ds-lecture-catalog.js',viewer:'ds-lectures.html'},
  {code:'utd004',papers:'c2c-papers.js',paperPage:'c2c-exam-papers.html',diagrams:'c2c-diagram-catalog.js',catalog:'c2c-lecture-catalog.js',viewer:'c2c-lectures.html',syllabus:'c2c-syllabus.html'},
  {code:'ucs420',catalog:'lecture-catalog.js',viewer:'lectures.html',diagrams:'diagram-catalog.js'},
  {code:'ucs421',catalog:'erm-lecture-catalog.js',viewer:'erm-lectures.html',diagrams:'erm-diagram-catalog.js',syllabus:'erm-syllabus.html'},
  {code:'ucs503',papers:'ucs503-papers.js',paperPage:'ucs503-exam-papers.html',catalog:'ucs503-lecture-catalog.js',viewer:'ucs503-lectures.html',diagrams:'ucs503-diagram-catalog.js',syllabus:'ucs503-syllabus.html'},
  {code:'ucs553',papers:'ucs553-papers.js',paperPage:'ucs553-exam-papers.html',catalog:'ucs553-lecture-catalog.js',viewer:'ucs553-lectures.html',diagrams:'ucs553-diagram-catalog.js',syllabus:'ucs553-syllabus.html'},
  {code:'ucs510',catalog:'cao-lecture-catalog.js',viewer:'cao-lectures.html',diagrams:'cao-diagram-catalog.js',syllabus:'cao-syllabus.html'}
];
const folder = 'search-index';
mkdirSync(folder,{recursive:true});

function slideUrl(viewer,deck,slide) {
  return viewer + '?' + new URLSearchParams({deck,slide});
}

for (const course of courses) {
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

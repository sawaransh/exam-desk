// Run with Node after updating courses, questions or diagram catalogs.
// Only read trusted Exam Desk source files. No student data is involved.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const library = [];
const {courses}=vm.runInNewContext(read('curriculum.js')+'\ncurriculum');
for (const {prefix} of Object.values(courses)) {
  const catalog = read(prefix+'lecture-catalog.js');
  const load = (file,query)=>vm.runInNewContext(catalog+'\n'+read(file)+'\n'+query);
  const paperFile=prefix ? prefix+'papers.js' : 'data.js';
  const papers = prefix==='erm-' ? fs.readdirSync(root)
    .filter(name=>/^erm-question-\d+\.html$/.test(name)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))
    .map(name=>{
      const number = name.match(/\d+/)[0];
      return ['q'+number,'Q'+number,read(name).match(/id="practice-title">([^<]+)/)[1]];
    }) : !fs.existsSync(path.join(root,paperFile)) ? [] : load(paperFile,
      'questions.map(q=>[q.id,q.paper.code+" · "+q.paper.name+" · Q"+q.number,q.subtopic])');
  const diagrams = prefix+'diagram-catalog.js';
  const figures = fs.existsSync(path.join(root,diagrams))
    ? load(diagrams,'diagramCatalog.map(d=>[d.id,d.deck,d.slide,d.title])') : [];
  library.push({prefix,papers,figures});
}
if (!library.length) throw new Error('No course cards found');
fs.writeFileSync(path.join(root,'saved-catalog.js'),'const savedCatalog = '+JSON.stringify(library)+';\n');

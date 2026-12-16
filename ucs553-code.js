// Preserve exact source text for copying. Only tokens get styled spans.
const javaReader = (() => {
  const words = new Set(('abstract boolean break byte case catch char class continue default do double else enum extends false final finally float for if implements import instanceof int interface long new null package private protected public record return short static super switch this throw throws true try var void while').split(' '));
  function highlight(source) {
    const fragment = document.createDocumentFragment();
    const tokens = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|@[\w.]+|\b\d+(?:\.\d+)?[fFL]?\b|[\w$]+/g;
    let last = 0;
    for (const match of source.matchAll(tokens)) {
      const str = match[0];
      const type = str.startsWith('/') ? 'comment' : /^["']/.test(str) ? 'string' :
        words.has(str) ? 'keyword' : /^[A-Z@]/.test(str) ? 'type' : /^\d/.test(str) ? 'number' : '';
      if (!type) continue;
      const span = document.createElement('span');
      span.className = 'java-' + type;
      span.textContent = str;
      fragment.append(source.slice(last,match.index),span);
      last = match.index + str.length;
    }
    fragment.append(source.slice(last));
    return fragment;
  }

  function format(target) {
    const source = target.textContent;
    const code = /\b(public|private|protected|class|void|static|import)\s+\w+.*[;({]|System\.out\.|[);]\s*;\s*$/m.test(source);
    target.classList.toggle('java-transcript',code);
    if (code) target.replaceChildren(highlight(source));
  }

  const chapter = document.getElementById('java-chapter');
  if (chapter) {
    const book = lectureCatalog.find(d=>d.chapters);
    for (const [n,title] of book.chapters) chapter.add(new Option(title+' · p. '+n,n));
    chapter.addEventListener('change',()=>showSlide(Number(chapter.value)));
  }
  function update(deck,slide) {
    chapter.hidden = !deck.chapters;
    document.getElementById('java-book').hidden = Boolean(deck.chapters);
    if (deck.chapters) {
      chapter.value = deck.chapters.filter(([n])=>n<=slide).at(-1)[0];
    }
    const task = document.getElementById('java-task');
    const q = questions.find(q=>q.links[0][0]===deck.id && q.links[0][1]===slide);
    task.hidden = !q;
    if (q) {
      task.href = 'ucs553-exam-papers.html?question='+q.id;
      task.textContent = 'Practice Q'+q.number;
    }
  }
  return {format,highlight,update};
})();

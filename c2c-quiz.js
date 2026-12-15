const quizById = new Map(c2cQuizBank.map(question => [question.id, question]));
const quizKey = studyProfile.prefix+'exam-desk:c2c-formula-quiz:v2';
const quiz = Object.fromEntries(
  [...document.querySelectorAll('[id^="quiz-"]')].map(element => [element.id.slice(5), element])
);
const resumeQuiz = document.createElement('button');
resumeQuiz.type = 'button';
resumeQuiz.className = 'secondary';
resumeQuiz.textContent = 'Resume current round';
resumeQuiz.hidden = true;
quiz.settings.append(resumeQuiz);

function shuffled(items) {
  const result = [...items];
  for (let last = result.length - 1; last > 0; last--) {
    const index = Math.floor(Math.random() * (last + 1));
    [result[last], result[index]] = [result[index], result[last]];
  }
  return result;
}

function readQuiz() {
  try {
    const saved = JSON.parse(localStorage.getItem(quizKey));
    if (!Array.isArray(saved?.round) || !saved.round.length || !Array.isArray(saved.responses)) return null;
    if (!Number.isInteger(saved.index) || saved.index < 0 || saved.index >= saved.round.length ||
        saved.responses.length !== saved.round.length) return null;
    const seen = new Set();
    for (const [index, entry] of saved.round.entries()) {
      const question = quizById.get(entry?.id);
      const response = saved.responses[index];
      const options = entry?.options;
      if (!question || seen.has(entry.id) || !Array.isArray(options) || options.length !== question.options.length ||
          new Set(options).size !== options.length ||
          !options.every(option => Number.isInteger(option) && option >= 0 && option < question.options.length)) return null;
      seen.add(entry.id);
      if (response !== null && !options.includes(response)) return null;
      if (index < saved.index && response === null) return null;
      if (index > saved.index && response !== null) return null;
    }
    if (saved.finished && (saved.index !== saved.round.length - 1 || saved.responses.at(-1) === null)) return null;
    return saved;
  } catch {
    return null;
  }
}

let currentQuiz = readQuiz();
window.addEventListener('storage',event=>{
  if (event.key!==quizKey || !quiz.round.hidden) return;
  currentQuiz=readQuiz();
  if (!quiz.setup.hidden) showQuizSetup(false);
});
function saveQuiz() {
  try { localStorage.setItem(quizKey, JSON.stringify(currentQuiz)); studyProgress.changed(); } catch { /* The quiz still works for this page visit. */ }
}
function setQuizView(view) {
  for (const panel of ['setup', 'round', 'review']) quiz[panel].hidden = panel !== view;
}
function quizPool() {
  return quiz.topic.value === 'all' ? c2cQuizBank
    : c2cQuizBank.filter(question => Object.hasOwn(question.sources, quiz.topic.value));
}
function updateQuizCount() {
  const count = quizPool().length;
  quiz.available.textContent = count + (count === 1 ? ' formula in this round' : ' formulas in this round');
  quiz.settings.querySelector('button[type=submit]').disabled = !count;
}
function showQuizSetup(moveFocus = true) {
  updateQuizCount();
  resumeQuiz.hidden = !currentQuiz || currentQuiz.finished;
  quiz.settings.querySelector('button[type=submit]').textContent = resumeQuiz.hidden ? 'Start quiz' : 'Start a new round';
  setQuizView('setup');
  if (moveFocus) quiz['setup-title'].focus();
}
function startQuiz(questions) {
  currentQuiz = {
    round: questions.map(question => ({
      id: question.id,
      options: shuffled(question.options.map((_, index) => index)),
    })),
    index: 0,
    responses: questions.map(() => null),
    finished: false,
  };
  saveQuiz();
  renderQuizQuestion();
}
function quizStats() {
  let correct = 0;
  let answered = 0;
  const missed = [];
  currentQuiz.responses.forEach((response, index) => {
    if (response === null) return;
    answered++;
    if (response === 0) correct++;
    else missed.push({ question: quizById.get(currentQuiz.round[index].id), response });
  });
  return { correct, answered, missed };
}
function formulaNode(question, index) {
  const formula = document.createElement('span');
  formula.className = 'c2c-quiz-formula';
  // MathML is authored in the bundled formula bank. The response only selects its index.
  formula.innerHTML = question.options[index];
  return formula;
}
function solutionNodes(question) {
  const explanation = document.createElement('p');
  explanation.textContent = question.reason;
  const links = document.createElement('div');
  links.className = 'formula-slide-links';
  for (const [topic, slide] of Object.entries(question.sources)) {
    const topicName = [...quiz.topic.options].find(option => option.value === topic)?.textContent ?? 'Lecture';
    const link = document.createElement('a');
    link.href = 'c2c-lectures.html?deck=' + topic + '&slide=' + slide;
    link.textContent = topicName + ' · slide ' + slide;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', link.textContent + ' (new tab)');
    links.append(link);
  }
  return [formulaNode(question, 0), explanation, links];
}
function questionPrompt(question) {
  return 'Which formula gives ' + question.name + '?';
}
function renderQuizQuestion(moveFocus = true) {
  const { index, round, responses } = currentQuiz;
  const question = quizById.get(round[index].id);
  const response = responses[index];
  const checked = response !== null;
  const { correct, answered } = quizStats();
  setQuizView('round');
  quiz['progress-label'].textContent = 'Formula ' + (index + 1) + ' of ' + round.length;
  quiz.score.textContent = correct + ' correct of ' + answered + ' answered';
  quiz.progress.max = round.length;
  quiz.progress.value = answered;
  quiz.prompt.textContent = questionPrompt(question);

  const choices = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.className = 'sr';
  legend.textContent = 'Choose one formula';
  choices.append(legend);
  for (const option of round[index].options) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = String(option);
    input.checked = response === option;
    label.append(input, formulaNode(question, option));
    if (checked && option === 0) label.classList.add('quiz-correct');
    if (checked && input.checked && option !== 0) label.classList.add('quiz-incorrect');
    choices.append(label);
  }
  choices.disabled = checked;
  quiz.response.replaceChildren(choices);
  quiz.message.textContent = '';
  quiz.check.hidden = checked;
  quiz.next.hidden = !checked;
  quiz.next.textContent = index === round.length - 1 ? 'See results' : 'Next formula';
  quiz.feedback.hidden = !checked;
  if (checked) {
    const result = document.createElement('h3');
    result.textContent = response === 0 ? 'Correct' : 'Correct formula';
    quiz.feedback.dataset.result = response === 0 ? 'correct' : 'incorrect';
    quiz.feedback.replaceChildren(result, ...solutionNodes(question));
  }
  if (moveFocus) (checked ? quiz.feedback : quiz.prompt).focus();
}
function renderQuizReview(moveFocus = true) {
  const { correct, answered, missed } = quizStats();
  setQuizView('review');
  quiz.total.textContent = correct + ' out of ' + answered + ' formulas correct.';
  quiz.retry.hidden = !missed.length;
  quiz.missed.replaceChildren();
  for (const { question, response } of missed) {
    const item = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = questionPrompt(question);
    const chosen = document.createElement('p');
    chosen.textContent = 'Your answer';
    const answer = document.createElement('p');
    answer.textContent = 'Correct formula';
    item.append(summary, chosen, formulaNode(question, response), answer, ...solutionNodes(question));
    quiz.missed.append(item);
  }
  if (moveFocus) quiz.finish.focus();
}

quiz.settings.addEventListener('change', updateQuizCount);
quiz.settings.addEventListener('submit', event => {
  event.preventDefault();
  const pool = quizPool();
  if (pool.length) startQuiz(shuffled(pool));
});
resumeQuiz.addEventListener('click', () => renderQuizQuestion());
quiz.question.addEventListener('submit', event => {
  event.preventDefault();
  const index = currentQuiz.index;
  if (currentQuiz.responses[index] !== null) return;
  const value = new FormData(quiz.question).get('answer');
  if (value === null) {
    quiz.message.textContent = 'Choose a formula first.';
    quiz.response.querySelector('input').focus();
    return;
  }
  currentQuiz.responses[index] = Number(value);
  saveQuiz();
  renderQuizQuestion();
});
quiz.next.addEventListener('click', () => {
  if (currentQuiz.responses[currentQuiz.index] === null) return;
  if (currentQuiz.index + 1 < currentQuiz.round.length) {
    currentQuiz.index++;
    saveQuiz();
    renderQuizQuestion();
  } else {
    currentQuiz.finished = true;
    saveQuiz();
    renderQuizReview();
  }
});
quiz['settings-link'].addEventListener('click', () => showQuizSetup());
quiz.new.addEventListener('click', () => showQuizSetup());
quiz.retry.addEventListener('click', () => startQuiz(shuffled(quizStats().missed.map(entry => entry.question))));
const requestedTopic = new URLSearchParams(location.search).get('topic');
if ([...quiz.topic.options].some(option => option.value === requestedTopic)) quiz.topic.value = requestedTopic;
if (currentQuiz?.finished) renderQuizReview(false);
else if (currentQuiz) renderQuizQuestion(false);
else showQuizSetup(false);

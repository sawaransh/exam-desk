const step = (title, explanation, headers = [], rows = [], lists = []) =>
  ({title, explanation, headers, rows, lists});
const tuple = values => '('+values.join(', ')+')';
const rounded = (number, digits=4) => Number(number.toFixed(digits)).toString();

function arcTrace(names, edges, initial = names.map(() => [1,2,3])) {
  const domains = initial.map(domain=>[...domain]);
  const arcs = edges.flatMap(([x,y,relation,test]) => [
    {from:x,to:y,rule:`${names[x]} ${relation} ${names[y]}`,test},
    {from:y,to:x,rule:`${names[x]} ${relation} ${names[y]}`,test:(a,b) => test(b,a)}
  ]);
  const queue = [...arcs];
  const arcName = arc => names[arc.from]+' → '+names[arc.to];
  const snapshot = (title,description) => step(title,description,['Variable','Domain'],
    names.map((name,i)=>[name,'{'+domains[i].join(', ')+'}']),
    [['Pending arcs',queue.map(arcName)]]);
  const frames = [snapshot('Initialize the queue','Enqueue both directed arcs for each binary constraint.')];
  while (queue.length) {
    const arc = queue.shift();
    const {from,to,test,rule} = arc;
    const checked = domains[from].map(value => [value,domains[to].filter(other=>test(value,other))]);
    const removed = checked.filter(([,support])=>!support.length).map(([value])=>value);
    const added = [];
    if (removed.length) {
      domains[from] = checked.filter(([,support])=>support.length).map(([value])=>value);
      if (domains[from].length) {
        for (const pending of arcs.filter(candidate=>candidate.to===from && candidate.from!==to)) {
          if (queue.includes(pending)) continue;
          queue.push(pending);
          added.push(arcName(pending));
        }
      }
    }
    const support = checked.map(([value,values])=>`${names[from]}=${value} has ${values.length?'support '+values.join(', '):'no support'}`).join('. ');
    const change = removed.length ? `Remove ${removed.join(', ')} from ${names[from]}.` : 'Keep all current values.';
    const followup = added.length ? ' Add '+added.join(', ')+' to the queue.' : '';
    frames.push(snapshot('Revise '+arcName(arc),`Constraint ${rule}. ${support}. ${change}${followup}`));
    if (!domains[from].length) {
      frames.push(snapshot('Empty domain','No assignment can satisfy the constraints.'));
      return frames;
    }
  }
  frames.push(snapshot('Arc-consistent domains','The queue is empty. Each remaining value has support along every outgoing arc.'));
  return frames;
}

function backtrackingTrace(variables, values, constraints) {
  const domains = Array.isArray(values) ? Object.fromEntries(variables.map(name=>[name,values])) : values;
  const assignment = new Map();
  const board = (title,description) => step(title,description,['Variable','Current value'],
    variables.map(name=>[name,assignment.get(name) ?? 'Unassigned']));
  const frames = [board('Start with no assignments','Variable order: '+variables.join(' → ')+'. Domains in trial order: '+variables.map(name=>name+' '+tuple(domains[name])).join(', ')+'.')];
  function search(index) {
    if (index===variables.length) return true;
    const variable=variables[index];
    for (const value of domains[variable]) {
      assignment.set(variable,value);
      const violated=constraints.filter(([left,right,,test])=>
        assignment.has(left) && assignment.has(right) && !test(assignment.get(left),assignment.get(right)));
      if (violated.length) {
        frames.push(board(`Reject ${variable} = ${value}`,'Violated: '+violated.map(([left,right,rule])=>`${left} ${rule} ${right}`).join(', ')+'.'));
        assignment.delete(variable);
        continue;
      }
      frames.push(board(`Accept ${variable} = ${value}`,'The current partial assignment satisfies every constraint whose variables are assigned.'));
      if (search(index+1)) return true;
      assignment.delete(variable);
      frames.push(board(`Undo ${variable} = ${value}`,'A later variable ran out of values. Return to this variable and try the next value.'));
    }
    frames.push(board(`No values left for ${variable}`,'This branch is a dead end.'));
    return false;
  }
  const found=search(0);
  frames.push(board(found?'Complete assignment':'No solution',found?'All variables have values and all constraints hold.':'Every branch has been exhausted.'));
  return frames;
}

const any = '?';
const none = '∅';
const equal = (left,right) => left===right;
const unequal = (left,right) => left!==right;
const smaller = (left,right) => left<right;
const covers = (hypothesis, example) => hypothesis.every((value,i)=>value===any || value===example[i]);
const moreGeneral = (left,right) => right.includes(none) || covers(left,right);
const intersects = (left,right) => left.some(h => right.some(other => moreGeneral(h,other)));
const unique = items => [...new Map(items.map(item=>[JSON.stringify(item),item])).values()];
const boundary = (items,mostGeneral) => unique(items).filter((hypothesis,_,all) => !all.some(other =>
  other!==hypothesis && (mostGeneral ? moreGeneral(other,hypothesis) : moreGeneral(hypothesis,other))));
const rowDescription = (values,positive) => tuple(values) + ' is ' + (positive?'positive.':'negative.');

function conceptTraces(question) {
  const [header,...data] = question.data.split('\n');
  const attributes = header.slice('Columns: '.length).split(' → ')[0].split(', ');
  const examples = data.map(row=>{
    const [values,label]=row.slice(row.indexOf(': ')+2).split(' → ');
    return {values:values.split(', '),positive:label.toLowerCase()==='yes'};
  });
  const domains=attributes.map((_,i)=>[...new Set(examples.map(example=>example.values[i]))]);
  const bottom=attributes.map(()=>none);
  const top=attributes.map(()=>any);
  const startDomain=domains.reduce((all,domain)=>all.flatMap(h=>[...domain,any].map(value=>[...h,value])),[[]]);
  let h=bottom, version=[bottom,...startDomain], specific=[bottom], general=[top];
  const findFrame = (title,description)=>step(title,description,['Attribute','Current constraint'],
    attributes.map((attribute,i)=>[attribute,h[i]]));
  const find = [findFrame('Start at the most specific hypothesis','∅ accepts no value.')];
  const allVersion = [step('List the semantic hypothesis space',`${version.length} hypotheses: each concrete value or ?, plus one hypothesis that matches nothing.`,[],[],
    [['All initial hypotheses',version.map(tuple)]])];
  const boundaries = (title,description)=>step(title,description,['Boundary','Hypothesis'],
    [...specific.map(h=>['S · Most specific',tuple(h)]),...general.map(h=>['G · Most general',tuple(h)])]);
  const candidate = [boundaries('Initialize S and G','S starts at the empty match set. G starts with ? in every position.')];

  examples.forEach(({values,positive},i)=>{
    const title = 'Process training row '+(i+1);
    const observation = rowDescription(values,positive);
    if (positive) h=h.map((value,j)=>value===none?values[j]:value===values[j]?value:any);
    find.push(findFrame(title,observation+' '+(positive?'Keep matching values and generalize disagreements to ?. An ∅ position takes its first positive value.':'FIND-S skips negative examples.')));

    const removed=version.filter(hypothesis=>covers(hypothesis,values)!==positive);
    version=version.filter(hypothesis=>covers(hypothesis,values)===positive);
    allVersion.push(step(title,`${observation} Remove ${removed.length} inconsistent hypotheses. ${version.length} remain.`,[],[],
      [['Removed in this step',removed.map(tuple)],['Remaining after this step',version.map(tuple)]]));

    if (positive) {
      general = general.filter(g=>covers(g,values));
      specific = boundary(specific.map(s=>s.map((value,j)=>value===none?values[j]:value===values[j]?value:any))
        .filter(s=>intersects(general,[s])),false);
    } else {
      specific = specific.filter(s=>!covers(s,values));
      general = boundary(general.flatMap(g=>{
        if (!covers(g,values)) return [g];
        const specializations=g.flatMap((value,j)=>value!==any?[]:
          domains[j].filter(option=>option!==values[j]).map(option=>g.map((current,k)=>k===j?option:current)));
        return [...specializations,bottom].filter(child=>intersects([child],specific));
      }),true);
    }
    candidate.push(boundaries(title,observation+' '+(positive
      ? 'Drop inconsistent G members, minimally generalize S and keep the most specific supported members.'
      : 'Drop inconsistent S members, minimally specialize G and keep the most general supported members.')
      + ` The version space contains ${version.length} hypotheses.`));
  });
  return [
    {name:'FIND-S',steps:find},
    {name:'List-Then-Eliminate · extra practice',steps:allVersion},
    {name:'Candidate Elimination · extra practice',steps:candidate}
  ];
}

const documentTokens = question => question.data.split('\n').map(line=>line.slice(line.indexOf(': ')+2).split(' '));

function tfTrace(question, base10=false) {
  const docs = documentTokens(question);
  const vocabulary = [...new Set(docs.flat())];
  const logarithm = base10?Math.log10:Math.log;
  const logLabel = base10?'log₁₀':'ln';
  const scores = docs.map(doc => vocabulary.map(term=>doc.filter(word=>word===term).length/doc.length*logarithm(docs.length/docs.filter(d=>d.includes(term)).length)));
  const frames=[step('Build the vocabulary','Keep token case exactly as printed. Count each document’s tokens to set the TF denominator.',['Document','Tokens','Token count'],
    docs.map((doc,i)=>[i+1,doc.join(' · '),doc.length]))];
  vocabulary.forEach((term,j)=>{
    const df=docs.filter(doc=>doc.includes(term)).length;
    const idf=logarithm(docs.length/df);
    frames.push(step('Score “'+term+'”',`df = ${df}. IDF = ${logLabel}(${docs.length}/${df}) = ${rounded(idf,6)}.`,['Document','Count','TF','TF-IDF'],
      docs.map((doc,i)=>[i+1,doc.filter(word=>word===term).length,rounded(doc.filter(word=>word===term).length/doc.length,6),rounded(scores[i][j],6)])));
  });
  frames.push(step('Compare all terms','The highest score in each document determines its most important terms. Equal highest values tie.',['Term','Document 1','Document 2'],
    vocabulary.map((term,i)=>[term,...scores.map(score=>rounded(score[i],6))]),
    [['Highest in Document 1',vocabulary.filter((_,i)=>scores[0][i]===Math.max(...scores[0]))],
     ['Highest in Document 2',vocabulary.filter((_,i)=>scores[1][i]===Math.max(...scores[1]))]]));
  return frames;
}

function kmeansTrace() {
  const points=[[185,72],[170,56],[168,60],[179,68],[182,72],[188,77]];
  let centroids=points.slice(0,2);
  const frames=[step('Choose the starting centroids','Use P1 and P2 as requested.',['C1','C2'],[centroids.map(tuple)])];
  for (let iteration=1;iteration<=2;iteration++) {
    const clusters=[[],[]];
    points.forEach((point,i)=>{
      const distances=centroids.map(center=>Math.hypot(point[0]-center[0],point[1]-center[1]));
      const cluster=distances[0]<=distances[1]?0:1;
      clusters[cluster].push(i);
      frames.push(step(`Iteration ${iteration} · assign P${i+1}`,
        `P${i+1} ${tuple(point)} is nearer to C${cluster+1}. Compare distances to the current centroids.`,
        ['Centroid','Coordinates','Distance'],centroids.map((center,j)=>[`C${j+1}`,tuple(center),rounded(distances[j],3)]),
        clusters.map((members,j)=>[`Assigned to C${j+1} so far`,members.map(member=>`P${member+1}`)])));
    });
    centroids=clusters.map(members=>[0,1].map(axis=>members.reduce((sum,i)=>sum+points[i][axis],0)/members.length));
    frames.push(step(`Iteration ${iteration} · update centroids`,'Average the x and y coordinates of the points in each cluster.',
      ['Cluster','Members','New centroid'],clusters.map((members,i)=>[`C${i+1}`,members.map(j=>`P${j+1}`).join(', '),tuple(centroids[i])])));
  }
  return frames;
}

function bayesTrace() {
  const samples=[
    ['M','White',3,'Short','Yes'],['M','Green',2,'Tall','No'],['M','Green',3,'Short','Yes'],['M','White',3,'Short','Yes'],
    ['H','Green',2,'Short','No'],['H','White',2,'Tall','No'],['H','White',2,'Tall','No'],['H','White',2,'Short','Yes']
  ];
  const classes=['M','H'];
  const likelihoods=[.5,.5];
  const features=['Color','Legs','Height','Smelly'];
  const query=['Green',2,'Tall','No'];
  const frames=[step('Start with the class priors','Each class occurs four times.',['Class','Prior'],classes.map(name=>[name,'4 / 8']))];
  features.forEach((feature,i)=>{
    const rows=classes.map((name,j)=>{
      const members=samples.filter(row=>row[0]===name);
      const count=members.filter(row=>row[i+1]===query[i]).length;
      likelihoods[j]*=count/members.length;
      return [name,`${count} / ${members.length}`,rounded(likelihoods[j],8)];
    });
    frames.push(step('Apply evidence: '+feature,'Multiply the running class score by the likelihood of '+feature+' = '+query[i]+'.',['Class','Likelihood','Running score'],rows));
  });
  const total=likelihoods.reduce((sum,value)=>sum+value,0);
  frames.push(step('Normalize and predict','H has the higher score. Divide each score by their sum to get the posterior probabilities.',
    ['Class','Unnormalized score','Posterior'],classes.map((name,i)=>[name,rounded(likelihoods[i],8),rounded(likelihoods[i]/total*100,2)+'%'])));
  return frames;
}

function bagOfWordsTrace(question) {
  const docs = documentTokens(question);
  const vocabulary = [...new Set(docs.flat())];
  const frames = [step('Tokenize each document','Keep case and treat don’t as one token.',['Document','Tokens'],
    docs.map((doc,i)=>[i+1,doc.join(' · ')])),
    step('Build the vocabulary','List each unique token in the order it first appears.',['Feature','Term'],vocabulary.map((term,i)=>[i+1,term]))];
  docs.forEach((doc,i)=>{
    const vector = vocabulary.map(term=>doc.filter(token=>token===term).length);
    frames.push(step('Count the tokens in D'+(i+1),'The count vector in vocabulary order is '+tuple(vector)+'.',
      ['Term','Count'],vocabulary.map((term,j)=>[term,vector[j]])));
  });
  vocabulary.forEach(term=>{
    const matched = docs.flatMap((doc,i)=>doc.includes(term)?['D'+(i+1)]:[]);
    frames.push(step('Compute IDF for “'+term+'”', 'Count documents containing the term. Repetition within a document does not increase df.',
      ['Documents','df','IDF'],[[matched.join(', '),matched.length,rounded(Math.log(docs.length/matched.length),6)]]));
  });
  return frames;
}

function fitAuxRegression() {
  const points = [[2,8],[3,12],[5,20],[7,30]];
  const mean = axis=>points.reduce((sum,point)=>sum+point[axis],0)/points.length;
  const [xMean,yMean] = [mean(0),mean(1)];
  const deviations = points.map(([x,y])=>[x,x-xMean,y-yMean,(x-xMean)*(y-yMean),(x-xMean)**2]);
  const sxy = deviations.reduce((sum,row)=>sum+row[3],0);
  const sxx = deviations.reduce((sum,row)=>sum+row[4],0);
  const slope = sxy/sxx;
  const intercept = yMean-slope*xMean;
  const residuals = points.map(([x,y])=>y-(slope*x+intercept));
  const frames = [
    step('Compute the means','Use all four paired observations.',['Mean X','Mean Y'],[[xMean,yMean]]),
    step('Compute deviation products','Add the centered cross-products and the squared x deviations.',['x','x − x̄','y − ȳ','Cross-product','Squared x deviation'],[...deviations,['Total','—','—',sxy,sxx]]),
    step('Fit the line','Slope = '+sxy+' / '+sxx+' ≈ '+rounded(slope)+'. Intercept = ȳ − slope × x̄ ≈ '+rounded(intercept)+'.')
  ];
  points.forEach(([x,y],i)=>frames.push(step('Find the fitted value for x = '+x,'Compute the fitted score and subtract it from the observed score.',
    ['Observed y','Fitted score','Residual','Squared residual'],[[y,rounded(slope*x+intercept),rounded(residuals[i]),rounded(residuals[i]**2)]])));
  const sse = residuals.reduce((sum,value)=>sum+value**2,0);
  frames.push(step('Average squared residuals','Divide the sum of squared errors by four for prediction MSE.',['SSE','MSE'],[[rounded(sse),rounded(sse/points.length)]]));
  return frames;
}

function auxTTest() {
  const lifetimes = [19,21,25,16,17,14,21];
  const count = lifetimes.length;
  const mean = lifetimes.reduce((a,b)=>a+b,0)/count;
  const deviations = lifetimes.map(value=>(value-mean)**2);
  const sse = deviations.reduce((a,b)=>a+b,0);
  const deviation = Math.sqrt(sse/(count-1));
  const standardError = deviation/Math.sqrt(count);
  const t = (mean-20)/standardError;
  return [
    step('State the hypotheses','H₀: μ = 20. H₁: μ ≠ 20. Use a two-tailed one-sample t-test at 1% significance.'),
    step('Find the sample mean','The values sum to 133. Divide by 7 to get 19 months.'),
    step('Find the sample standard deviation','Sum the squared deviations to get 82. Divide by 6, then take the square root.',
      ['Lifetime','Squared deviation'],lifetimes.map((value,i)=>[value,deviations[i]])),
    step('Compute t','Use (sample mean − 20) / standard error.',['Sample s','Standard error','t'],[[rounded(deviation),rounded(standardError),rounded(t)]]),
    step('Apply the two-tailed decision rule','The magnitude '+rounded(Math.abs(t))+' is below 3.707. Fail to reject H₀ at 1%.')
  ];
}

const numberConstraints = [['X','Y','≠',unequal],['Y','Z','≠',unequal],['X','Z','<',smaller]];
const mapConstraints = [
  ['WA','NT'],['WA','SA'],['NT','SA'],['NT','Q'],['SA','Q'],
  ['SA','NSW'],['SA','V'],['Q','NSW'],['NSW','V']
].map(([x,y])=>[x,y,'≠',unequal]);

const traceFactories = {
  'est-1A': q => [{name:'TF-IDF',steps:tfTrace(q)}],
  'est-2A': () => [{name:'AC-3',steps:arcTrace(['x₁','x₂','x₃'],[[0,1,'=',equal],[1,2,'<',smaller]])}],
  'est-3A': () => [{name:'Linear regression',steps:[
    step('Compute the means','Use the five known observations to fit a line.',['Quantity','Value'],[['Mean X',4],['Mean Y',3.9]]),
    step('Compute deviations and products','Multiply each X deviation by its Y deviation, and square each X deviation.',['Subject','X − 4','Y − 3.9','Product','Squared X deviation'],
      [['S1',-1,-7.6,7.6,1],['S2',0,-.4,0,0],['S3',1,-1.4,-1.4,1],['S4',2,7.6,15.2,4],['S5',-2,1.8,-3.6,4],['Totals','—','—',17.8,10]]),
    step('Fit the line','Slope = 17.8 / 10 = 1.78. Intercept = 3.9 − 1.78 × 4 = −3.22.'),
    step('Predict for S6','At X = 3, Ŷ = −3.22 + 1.78 × 3 = 2.12.')
  ]}],
  'est-6A': conceptTraces,
  'dec25-1': conceptTraces,
  'dec25-3A': () => [{name:'Chronological backtracking',steps:backtrackingTrace(
    ['WA','NT','Q','NSW','V','SA','T'],['Red','Green','Blue'],mapConstraints)}],
  'dec25-4A': () => [{name:'AC-3',steps:arcTrace(['A','B','C','D'],[[0,1,'≠',unequal],[2,1,'<',smaller],[2,3,'<',smaller]])}],
  'dec25-5A': q => [{name:'TF-IDF',steps:tfTrace(q)}],
  'ucs712-3B': () => [{name:'Naïve Bayes',steps:bayesTrace()}],
  'ucs712-4A': () => [{name:'K-means · two iterations',steps:kmeansTrace()}],
  'aux-1': conceptTraces,
  'aux-2A': () => [{name:'Chronological backtracking',steps:backtrackingTrace(
    ['France','Spain','Switzerland','Italy'],
    {France:['Blue','Violet'],Spain:['Blue','Jade','Rose','Violet'],Switzerland:['Blue','Rose'],Italy:['Blue','Rose']},
    [['France','Spain'],['France','Switzerland'],['France','Italy'],['Switzerland','Italy']].map(([a,b])=>[a,b,'≠',unequal]))}],
  'aux-2B': () => [{name:'AC-3',steps:arcTrace(['x₁','x₂','x₃'],[[0,1,'<',smaller],[1,2,'≠',unequal]],[[1,2,3],[1,2],[2,3]])}],
  'aux-3A': q => [{name:'Bag of Words and IDF',steps:bagOfWordsTrace(q)}],
  'aux-3B': () => [{name:'Least-squares regression',steps:fitAuxRegression()}],
  'aux-4A': () => [{name:'One-sample t-test',steps:auxTTest()}],
  'aux-5A': () => traceFactories['summer-5'](),
  'summer-4A': () => [
    {name:'Backtracking · values 1, 2, 3',steps:backtrackingTrace(['X','Y','Z'],[1,2,3],numberConstraints)},
    {name:'Backtracking · values 3, 2, 1',steps:backtrackingTrace(['X','Y','Z'],[3,2,1],numberConstraints)}
  ],
  'summer-5': () => [{name:'Logistic regression',steps:[
    step('Score the 33-hour student','Substitute h = 33 into z = −64 + 2h to get z = 2.'),
    step('Turn the score into a probability','The sigmoid gives 1 / (1 + e⁻²) ≈ 0.8808. This predicts pass at a 0.50 threshold and agrees with the observed label 1.'),
    step('Invert the sigmoid at 95%','The required log-odds are ln(0.95 / 0.05) = ln 19 ≈ 2.9444. Solve −64 + 2h ≥ ln 19.'),
    step('Check the whole-hour threshold','The continuous boundary is 33.4722 hours. The first whole hour meeting the target is 34, with probability about 98.20%.')
  ]}],
  'summer-6A': q => [{name:'TF-IDF · base 10',steps:tfTrace(q,true)}],
  'summer-6B': () => [{name:'TF-IDF · base 10',steps:tfTrace(questions.find(q=>q.id==='summer-6A'),true)}]
};

function mountTrace(element, traces) {
  const modes = element.querySelector('.trace-mode');
  const jump = element.querySelector('.trace-jump');
  const previous = element.querySelector('.trace-prev');
  const next = element.querySelector('.trace-next');
  const counter = element.querySelector('.trace-count');
  const content = element.querySelector('.trace-content');
  let index = 0;
  let frames = traces[0].steps;
  modes.innerHTML = traces.map((trace,i)=>option(i,trace.name)).join('');
  if (traces.length === 1) modes.closest('label').hidden = true;
  else modes.closest('label').hidden = false;
  const traceTitle = element.querySelector('.trace-title');

  function render() {
    const frame = frames[index];
    jump.value = String(index);
    previous.disabled = index === 0;
    next.disabled = index === frames.length-1;
    counter.textContent = `Step ${index+1} of ${frames.length}`;
    const table = frame.headers.length ? `<div class="trace-table-wrap"><table class="solution-table">
      <thead><tr>${frame.headers.map(header=>`<th scope="col">${escapeHtml(header)}</th>`).join('')}</tr></thead>
      <tbody>${frame.rows.map(([label,...cells])=>`<tr><th scope="row">${escapeHtml(label)}</th>${cells.map(cell=>`<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>` : '';
    const lists = frame.lists.map(([label,items])=>`<details class="trace-list"><summary>${escapeHtml(label)} (${items.length})</summary>
      ${items.length ? `<ul>${items.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '<p>None</p>'}</details>`).join('');
    content.innerHTML = `<h5>${escapeHtml(frame.title)}</h5><p>${escapeHtml(frame.explanation)}</p>${table}${lists}`;
    frame.decorate?.(content);
  }
  function switchTrace() {
    const trace = traces[Number(modes.value)];
    frames = trace.steps;
    traceTitle.textContent = trace.name;
    index = 0;
    jump.innerHTML = frames.map((frame,i)=>option(i,`${i+1}. ${frame.title}`)).join('');
    render();
  }
  modes.addEventListener('change',switchTrace);
  jump.addEventListener('change',()=>{ index=Number(jump.value); render(); });
  previous.addEventListener('click',()=>{ index--; render(); });
  next.addEventListener('click',()=>{ index++; render(); });
  switchTrace();
}

(() => {
  function estimate(loc, mode, salary) {
    const [a,b,c,d] = {
      Embedded: [3.6,1.20,2.5,0.32],
      Organic: [2.4,1.05,2.5,0.38],
      'Semi-detached': [3,1.12,2.5,0.35]
    }[mode];
    const size = loc / 1000;
    const effort = a * size ** b;
    const months = c * effort ** d;
    const fmt = (n, digits=2) => n.toLocaleString('en-US', {minimumFractionDigits:digits, maximumFractionDigits:digits});
    const rows = [];
    const steps = [];
    function record(title, text, row) {
      rows.push(row);
      steps.push(step(title,text,['Quantity','Working','Result'],[...rows]));
    }
    record('Choose the model', 'Use the stated project mode. No numerical cost drivers are given, so use Basic COCOMO I.',
      [mode,'E = a × KLOCᵇ, T = c × Eᵈ',`a = ${a}, b = ${b}, c = ${c}, d = ${d}`]);
    record('Convert lines to KLOC','The size in this model is measured in thousands of lines.',
      ['Size',`${fmt(loc,0)} LOC ÷ 1,000`,fmt(size,0)+' KLOC']);
    record('Raise size to b','Apply the exponent before multiplying by the effort coefficient.',
      ['KLOCᵇ',`${fmt(size,0)} ^ ${b}`,fmt(size**b,4)]);
    record('Compute effort','Effort measures the total work across the team.',
      ['E',`${a} × ${fmt(size**b,4)}`,fmt(effort)+' person-months']);
    record('Raise effort to d','Use the unrounded effort for the schedule calculation. Only displayed values are rounded.',
      ['Eᵈ',`${fmt(effort,4)} ^ ${d}`,fmt(effort**d,4)]);
    record('Compute development time',`The team needs ${fmt(effort)} person-months of effort over approximately ${fmt(months)} months.`,
      ['T',`${c} × ${fmt(effort**d,4)}`,fmt(months)+' months']);
    if (salary) record('Optional labour cost','Multiply the monthly salary by total person-months of work.',
      ['Cost',`₹${fmt(salary,0)} × ${fmt(effort,4)}`,'₹'+fmt(salary*effort)]);
    return {name:'Basic COCOMO · '+mode,steps};
  }

  function schedule(plan, unit='time units') {
    // Each activity follows its predecessors in the input.
    const tasks = Object.entries(plan).map(([id,[duration,parents='']])=>({id,duration,parents}));
    const steps = [];
    function snapshot(title, text, active) {
      steps.push(step(title,text,['Task','Time','After','ES','EF','LS','LF','Slack'],
        tasks.map(t=>[t===active?'▶ '+t.id:t.id,t.duration,[...t.parents].join(', ')||'—',
          t.es??'—',t.ef??'—',t.ls??'—',t.lf??'—',t.slack??'—'])));
    }
    snapshot('Set up the network','Start at time 0. Read “After” as the activities that must finish before this task starts.');
    for (const t of tasks) {
      const before = tasks.filter(p=>t.parents.includes(p.id));
      t.after = tasks.filter(s=>s.parents.includes(t.id));
      t.es = Math.max(0,...before.map(p=>p.ef));
      t.ef = t.es + t.duration;
      const rule = before.length ? 'max('+before.map(p=>p.id+': '+p.ef).join(', ')+')' : 'no predecessors';
      snapshot('Forward pass · '+t.id,`Earliest start from predecessor finishes: ${rule} → ES = ${t.es}. EF = ${t.es} + ${t.duration} = ${t.ef}.`,t);
    }
    const ends = tasks.filter(t=>!t.after.length);
    const finish = Math.max(...ends.map(t=>t.ef));
    snapshot('Find project duration',`Wait for every terminal task. Finish = max(${ends.map(t=>t.id+': '+t.ef).join(', ')}) = ${finish} ${unit}.`);
    for (const t of [...tasks].reverse()) {
      t.lf = t.after.length ? Math.min(...t.after.map(s=>s.ls)) : finish;
      t.ls = t.lf - t.duration;
      t.slack = t.ls - t.es;
      const rule = t.after.length ? 'min('+t.after.map(s=>s.id+': '+s.ls).join(', ')+')' : 'project finish';
      snapshot('Backward pass · '+t.id,`Latest finish from successor starts: LF = ${rule} = ${t.lf}. LS = ${t.lf} − ${t.duration} = ${t.ls}. Slack = LS − ES = ${t.ls} − ${t.es} = ${t.slack}.`,t);
    }
    const critical = tasks.filter(t=>t.slack===0);
    snapshot('Trace the critical path',`Follow the connected zero-slack tasks: ${critical.map(t=>t.id).join(' → ')}. Duration = ${critical.map(t=>t.duration).join(' + ')} = ${finish} ${unit}. A delay on any of these tasks delays completion.`);
    return {name:'Critical path method',steps};
  }

  const release = () => schedule({A:[15],B:[20],C:[10,'A'],D:[25,'B'],E:[15,'C'],F:[30,'DE'],G:[20,'F'],H:[15,'F']},'days');

  const graphs = new Map();
  function highlight(content, name, nodes, edges) {
    const url = name === 'dec25' ? 'figures/ucs503/flow.svg' : 'paper-solution-assets/ucs503/cfg-'+name+'.svg?v=lines1';
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Open full control-flow graph ↗';
    content.append(link);
    if (!graphs.has(name)) graphs.set(name,fetch(url).then(response=>{
      if (!response.ok) throw Error('Graph unavailable');
      return response.text();
    }).then(text=>new DOMParser().parseFromString(text,'image/svg+xml').documentElement));
    graphs.get(name).then(source=>{
      if (!link.isConnected || source.localName!=='svg') return;
      const svg = document.importNode(source,true);
      svg.style.cssText='display:block;width:100%;height:auto;max-height:58vh;background:white;border-radius:10px;margin-top:8px';
      svg.setAttribute('aria-label', 'Highlighted control flow. Open original graph in a new tab');
      svg.setAttribute('role','img');
      svg.querySelectorAll('[id]').forEach(g=>g.removeAttribute('id'));
      for (const g of svg.querySelectorAll('.node,.edge')) {
        const key = g.querySelector('title').textContent;
        const vertex = g.classList.contains('node');
        if (!(vertex ? nodes : edges).includes(key)) {
          g.setAttribute('opacity','0.38');
          continue;
        }
        for (const shape of g.querySelectorAll('path,ellipse,polygon')) {
          shape.setAttribute('stroke','#2443ad');
          shape.setAttribute('stroke-width','2.7');
          if (vertex) shape.setAttribute('fill','#cbdcff');
        }
      }
      link.replaceChildren(svg);
    }).catch(()=>graphs.delete(name));
  }

  // Node labels match the titles in the corresponding SVG.
  function complexity(name, adjacency, paths, note) {
    const blocks = Object.keys(adjacency);
    if (name === 'conditions') blocks.sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
    const edges = blocks.flatMap(a=>[...adjacency[a]].map(b=>a+'->'+b));
    const decisions = blocks.filter(a=>adjacency[a].length===2);
    const n = blocks.length, e = edges.length, v = e-n+2;
    const steps = [];
    function frame(title, text, nodes, arrows=[], rows=[]) {
      const item = step(title,text,rows.length?['Block','Outgoing edges','Running total']:[],rows);
      item.decorate = content=>highlight(content,name,nodes,arrows);
      steps.push(item);
    }
    frame('Count the blocks',`Count each label once, including entry ${blocks[0]} and exit ${blocks.at(-1)}. N = ${blocks.join(', ')} → ${n} blocks. ${note}`,blocks);
    function countEdges(method) {
      let total = 0;
      const counts = blocks.filter(a=>adjacency[a]).map(a=>{
        total += adjacency[a].length;
        return [a,[...adjacency[a]].map(b=>a+' → '+b).join(', '),total];
      });
      frame('Count directed edges',`Count outgoing arrows once at their source. Include loop returns. ${blocks.at(-1)} contributes zero. E = ${e}.`,blocks,edges,counts);
      frame('Method '+method+' · Edges and nodes',`For one connected control-flow graph, V(G) = E − N + 2 = ${e} − ${n} + 2 = ${v}.`,blocks,edges);
    }
    function countDecisions(method) {
      decisions.forEach((a,i)=>{
        const branches = edges.filter(edge=>edge.startsWith(a+'->'));
        frame('Decision '+(i+1)+' · '+a,`Block ${a} has two exits to ${[...adjacency[a]].join(' and ')}. Decisions counted so far: ${decisions.slice(0,i+1).join(', ')}.`,[a],branches);
      });
      frame('Method '+method+' · Decisions',`Each binary decision adds one independent path. V(G) = ${decisions.length} + 1 = ${v}.`,decisions);
    }
    if (name === 'dec25') {
      countEdges(1);
      countDecisions(2);
    } else {
      countDecisions(1);
      countEdges(2);
    }
    frame('Method 3 · Regions',`Count the ${e-n+1} enclosed regions and the one outside the graph. V(G) = ${e-n+1} + 1 = ${v}. Crossing lines without a block do not create decisions.`,blocks,edges);
    const seen = new Set();
    paths.forEach(([path,test],i)=>{
      const route = [...path.slice(1)].map((b,j)=>path[j]+'->'+b);
      const fresh = [...new Set(route.filter(edge=>!seen.has(edge)))];
      route.forEach(edge=>seen.add(edge));
      frame('Basis path '+(i+1)+' of '+v,`${[...path].join(' → ')}. ${test} New edges: ${fresh.map(s=>s.replace('->',' → ')).join(', ')}.`,[...path],route);
    });
    frame('Check the result',`All three methods agree on V(G) = ${v}. The ${paths.length} structural paths cover ${seen.size} of ${e} edges. Check feasibility separately before assigning test inputs.`,blocks,edges);
    return {name:'Cyclomatic complexity',steps};
  }

  function walkRules() {
    const steps = [step('Rule 1 · Rain or storm','The first row says No go. Dashes mark conditions that cannot change this result.')];
    for (const sky of ['Sunny','Cloudy']) {
      for (const time of ['Morning','Not morning']) {
        for (const day of ['Weekday','Weekend']) {
          for (const busy of [true,false]) {
            const action = busy ? 'No Go' : 'Go for walk';
            const rule = steps.length + 1;
            steps.push(step('Rule '+rule+' · '+sky+' · '+time+' · '+day+' · '+(busy?'Busy':'Idle'),
              'Read rule '+rule+' across the table. The decision is “'+action+'”.',
              ['Condition','Value','Table entry'],[
                ['Rainy or stormy','No','N'],['Sunny',sky,sky==='Sunny'?'Y':'N'],
                ['Morning',time,time==='Morning'?'Y':'N'],['Weekday',day,day==='Weekday'?'Y':'N (WE)'],
                ['Busy',busy?'Busy':'Idle',busy?'Y':'N'],['Action',action,'✓']
              ]));
          }
        }
      }
    }
    return {name:'Decision table · Walk recommendation',steps};
  }

  function partitions(name,rule,examples,tests) {
    const rows = examples.map((value,i)=>['EC'+(i+1),value,i===0?'Valid':'Invalid']);
    const steps = [step('Equivalence classes',rule,['Class','Representative','Expected'],rows)];
    const labels = name==='PIN' ? ['Length 3','Length 4','Length 5','Length 4 with a non-digit'] :
      ['Below minimum','At minimum','Above minimum','Below maximum','At maximum','Above maximum'];
    const accepts = {
      Age: v => Number.isInteger(v) && v>=18 && v<=60,
      'Item Quantity': v => Number.isInteger(v) && v>=1 && v<=50,
      DiscountRate: v => Number(v)>=0 && Number(v)<=30,
      PIN: v => /^[0-9]{4}$/.test(v)
    }[name];
    const checked = [];
    tests.forEach((value,i)=>{
      const valid = accepts(value);
      const result = valid ? 'Valid' : 'Invalid';
      checked.push([labels[i], value, result]);
      steps.push(step(labels[i]+' · '+value,rule+' '+value+' → '+result+'.',
        ['Check','Input','Expected'],[...checked]));
    });
    return {name,steps};
  }

  function statePath(name,events) {
    const visited = [];
    const steps = [['Session on','Live stream on'],...events,['Session ends','Final state']].map(([event,to])=>{
      const from = visited.at(-1)?.[2] || 'Initial state';
      visited.push([from,event,to]);
      return step(event,from+' → '+to+'. Follow the arrow marked ['+event+'].',
        ['From','Event','To'],[...visited]);
    });
    return {name,steps};
  }

  function embeddedKey() {
    const run = estimate(30000000,'Embedded');
    run.steps.push(step('Match the answer key','The key shows 78.92 for the intermediate power. Keeping full precision gives approximately 78.928. Both lead to 197 months to the nearest month.',
      ['Parameter','Calculation','Key value'],[
        ['Effort','3.6 × 235,800.93','848,883 person-months'],
        ['Development time','2.5 × 78.92','197 months'],
        ['Years','197 ÷ 12','≈ 16.4 years']
      ]));
    return run;
  }

  function stringLogic() {
    const graph = {
      1:['2'],2:['3','5'],3:['18'],5:['6','8'],6:['18'],8:['9','11'],9:['18'],
      11:['12','14'],12:['18'],14:['15','17'],15:['18'],17:['18'],18:[]
    };
    const tests = [
      'An empty string prints the message on line 3.',
      '“aba” has matching ends.',
      '“ab” starts with a.',
      '“ba” starts with b.',
      'Structural path only. For length 1 the first and last characters match at line 5, so line 15 cannot execute.',
      '“cd” reaches the general case.'
    ];
    const routes = [
      ['1','2','3','18'],['1','2','5','6','18'],['1','2','5','8','9','18'],
      ['1','2','5','8','11','12','18'],['1','2','5','8','11','14','15','18'],
      ['1','2','5','8','11','14','17','18']
    ];
    return complexity('dec25',graph,routes.map((path,i)=>[path,tests[i]]),
      'The numbers refer to source lines. Count the nodes drawn, including the structurally present path through line 15.');
  }

  function numberedGraph(name) {
    const {graph, paths, note} = cfgExamples[name];
    const run = complexity(name,graph,paths.map(([path,test])=>[path.split(' '),test]),note);
    if (name === 'triangle') run.name += ' · Whole conditions';
    if (name === 'conditions') run.name += ' · Short-circuit';
    return run;
  }

  // Separate the real execution from the structural basis, which includes infeasible paths.
  function loopRun(name) {
    const steps = [];
    let sum = 0;
    function visit(title, route, text) {
      const nodes = route.split(' ');
      const arrows = nodes.slice(1).map((b,i)=>nodes[i]+'->'+b);
      const item = step(title,nodes.join(' → ')+'. '+text);
      item.decorate = content=>highlight(content,name,nodes,arrows);
      steps.push(item);
    }
    if (name === 'module') {
      visit('Enter module(4)','1 2 3','Set sum = 0 and i = 1. The first outer test succeeds.');
      for (let i=1;i<=4;i++) {
        visit('Start i = '+i,'3 4 5',`Set j = ${i}. The first while test must succeed because i ≥ 1.`);
        for (let j=i;j>0;j--) {
          const before = sum;
          sum += j;
          const stop = sum>10;
          visit(`i = ${i}, j = ${j}`,stop?'5 6 8 9 11':'5 6 8 5',
            `Add ${j} to ${before} to get ${sum}. Decrement j to ${j-1}. `+
            (stop?'14 > 10, so line 9 returns 14 immediately.':`${sum} ≤ 10, so test j again.`));
          if (stop) return {name:'Run module(4)',steps};
        }
        visit('End i = '+i,'5 3',`j = 0, so increment i to ${i+1}. The running sum is ${sum}.`);
      }
    } else {
      visit('Start the outer loop','1 3 4 5','Set sum = 0 and i = 0.');
      for (let i=0;i<5;i++) {
        if (i%2) {
          visit('Odd i = '+i,'5 7 17 5',`Subtract i. The sum becomes ${sum} − ${i} = ${sum-i}. Increment i.`);
          sum -= i;
          continue;
        }
        visit('Even i = '+i,'5 7 9','Reset j to 0 and enter the inner loop.');
        for (let j=0;j<3;j++) {
          visit(`i = ${i}, j = ${j}`,j%2?'9 11 9':'9 11 12 9',j%2
            ? `Skip line 12. The sum stays at ${sum}. Increment j.`
            : `Add i + j. The sum becomes ${sum} + (${i} + ${j}) = ${sum+i+j}. Increment j.`);
          if (j%2===0) sum += i+j;
        }
        visit('End i = '+i,'9 5',`j = 3 ends the inner loop. The sum is ${sum}. Increment i.`);
      }
      visit('Print the result','5 20 21 22',`i = 5 fails the outer test. Print “Sum: ${sum}” and return 0.`);
      return {name:'Run the fixed loops',steps};
    }
  }

  const traces = {
    'dec25-2(a)':()=>[embeddedKey()],
    'dec25-2(b)':()=>[schedule({A:[4],B:[6],C:[5,'A'],D:[7,'AB'],E:[4,'C'],F:[6,'CD'],G:[3,'EF']},'days')],
    'may25-3(a)':()=>[estimate(20000000,'Embedded')],
    'may25-3(b)':()=>[release()],
    'dec24-4(a)':()=>[estimate(32000,'Organic',15000)],
    'dec24-4(b)':()=>[schedule({A:[6],B:[4],C:[3,'A'],D:[4,'B'],E:[3,'B'],F:[10],G:[3,'EF'],H:[2,'CD']})],
    'may24-3':()=>[estimate(20000000,'Semi-detached'),release()],
    'dec25-5(b)':()=>[stringLogic()],
    'dec25-3(a)':()=>[walkRules()],
    'dec25-4(a)':()=>[
      statePath('Viewer joins and chats',[['User joins','Allow user / send notification'],['User chats','Allow user to chat']]),
      statePath('Moderator and payment',[['Moderator joins','Allows moderator'],['Payment','Playback']]),
      statePath('User leaves, moderator joins',[['User joins','Allow user / send notification'],['User leaves','Live stream on'],['Moderator joins','Allows moderator'],['View user chat','Allow user to chat']])
    ],
    'dec25-5(a)':()=>[
      partitions('Age','Accept integers from 18 to 60 inclusive.',[30,15,70,'“abc” or 19.5'],[17,18,19,59,60,61]),
      partitions('Item Quantity','Accept integers from 1 to 50 inclusive.',[25,0,60,'“xyz” or 3.5'],[0,1,2,49,50,51]),
      partitions('DiscountRate','Accept 0.0 through 30.0 inclusive. Test in steps of 0.1.',['10.0','-1.0','35.0','“10%”'],['-0.1','0.0','0.1','29.9','30.0','30.1']),
      partitions('PIN','Require exactly four digits.',['5678','12','98765','ab12 or “1 2a”'],['123','1234','12345','12a4'])
    ],
    'may25-4(a)':()=>[numberedGraph('triangle'),numberedGraph('conditions')],
    'dec24-6(b)':()=>[numberedGraph('module'),loopRun('module')],
    'may24-4':()=>[numberedGraph('nested'),loopRun('nested')]
  };
  for (const [key,factory] of Object.entries(traces)) traceFactories['ucs503-'+key] = factory;
})();

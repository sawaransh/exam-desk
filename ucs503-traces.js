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
    const url = 'paper-solution-assets/ucs503/cfg-'+name+'.svg';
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

  // Each string lists the outgoing neighbours of one block in the solution SVG.
  function complexity(name, adjacency, paths, note) {
    const blocks = Object.keys(adjacency);
    const edges = blocks.flatMap(a=>[...adjacency[a]].map(b=>a+'->'+b));
    const decisions = blocks.filter(a=>adjacency[a].length===2);
    const n = blocks.length, e = edges.length, v = e-n+2;
    const steps = [];
    function frame(title, text, nodes, arrows=[], rows=[]) {
      const item = step(title,text,rows.length?['Block','Outgoing edges','Running total']:[],rows);
      item.decorate = content=>highlight(content,name,nodes,arrows);
      steps.push(item);
    }
    frame('Count the blocks',`Count each label once, including entry S and exit X. N = ${blocks.join(', ')} → ${n} blocks. ${note}`,blocks);
    let total = 0;
    const counts = blocks.filter(a=>adjacency[a]).map(a=>{
      total += adjacency[a].length;
      return [a,[...adjacency[a]].map(b=>a+' → '+b).join(', '),total];
    });
    frame('Count directed edges',`Count outgoing arrows once at their source. Include loop returns. X contributes zero. E = ${e}.`,blocks,edges,counts);
    frame('Method 1 · Edges and nodes',`For one connected control-flow graph, V(G) = E − N + 2 = ${e} − ${n} + 2 = ${v}.`,blocks,edges);
    decisions.forEach((a,i)=>{
      const branches = edges.filter(edge=>edge.startsWith(a+'->'));
      frame('Decision '+(i+1)+' · '+a,`Block ${a} has two exits to ${[...adjacency[a]].join(' and ')}. Decisions counted so far: ${decisions.slice(0,i+1).join(', ')}.`,[a],branches);
    });
    frame('Method 2 · Decisions',`Each binary decision adds one independent path. V(G) = ${decisions.length} + 1 = ${v}.`,decisions);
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

  const traces = {
    'dec25-2(a)':()=>[estimate(30000000,'Embedded')],
    'dec25-2(b)':()=>[schedule({A:[4],B:[6],C:[5,'A'],D:[7,'AB'],E:[4,'C'],F:[6,'CD'],G:[3,'EF']})],
    'may25-3(a)':()=>[estimate(20000000,'Embedded')],
    'may25-3(b)':()=>[release()],
    'dec24-4(a)':()=>[estimate(32000,'Organic',15000)],
    'dec24-4(b)':()=>[schedule({A:[6],B:[4],C:[3,'A'],D:[4,'B'],E:[3,'B'],F:[10],G:[3,'EF'],H:[2,'CD']})],
    'may24-3':()=>[estimate(20000000,'Semi-detached'),release()],
    'dec25-5(b)':()=>[complexity('string',{S:'A',A:'PB',B:'QC',C:'RD',D:'TE',E:'UV',P:'X',Q:'X',R:'X',T:'X',U:'X',V:'X',X:''},[
      ['SAPX','An empty string takes the first return.'],
      ['SABQX','“aba” has matching ends.'],
      ['SABCRX','“ab” starts with a.'],
      ['SABCDTX','“ba” starts with b.'],
      ['SABCDEUX','Infeasible. A one-character string already matches at B.'],
      ['SABCDEVX','“cd” reaches the general case.']
    ],'Count the source graph even when a branch cannot execute.')],
    'may25-4(a)':()=>[complexity('triangle',{S:'A',A:'PB',B:'QC',C:'RT',P:'X',Q:'X',R:'X',T:'X',X:''},[
      ['SAPX','(1, 2, 3) fails the triangle inequality.'],
      ['SABQX','(3, 3, 3) is equilateral.'],
      ['SABCRX','(3, 3, 4) is isosceles.'],
      ['SABCTX','(3, 4, 5) is scalene.']
    ],'Use one block per whole condition, as drawn. Expanding short-circuit operators changes the graph.')],
    'dec24-6(b)':()=>[complexity('module',{S:'A',A:'BH',B:'C',C:'DG',D:'E',E:'FC',F:'X',G:'A',H:'X',X:''},[
      ['SAHX','n = 0 skips the loop and returns 0.'],
      ['SABCGAHX','Structural bypass only. Since j = i ≥ 1, this first C cannot be false.'],
      ['SABCDECGAHX','n = 1 returns 1. Repeating the loop for n = 2 gives 4 but adds no new edge.'],
      ['SA'+'BCDECGA'+'BCDECDECGA'+'BCDECDECDECGA'+'BCDEFX','n = 4 gives totals 1, 4, 10 and then 14. E triggers early return.']
    ],'Use a structural basis here. The worked answer also gives executable loop tests.')],
    'may24-4':()=>[complexity('nested',{S:'A',A:'BJ',B:'CH',C:'D',D:'EI',E:'FG',F:'G',G:'D',H:'I',I:'A',J:'X',X:''},[
      ['SAJX','The loop cannot be skipped initially because i = 0.'],
      ['SABHIAJX','Odd i takes H. At i = 1 the sum falls from 2 to 1.'],
      ['SABCDIAJX','Bypassing the inner loop is infeasible because j starts at 0.'],
      ['SABCDEFGDIAJX','Even j takes F and adds i + j.'],
      ['SABCDEGDIAJX','Odd j skips F. The actual fixed run gives totals 2, 1, 7, 4, 14.']
    ],'These paths isolate branches. The fixed loop bounds determine the actual run.')],
  };
  for (const [key,factory] of Object.entries(traces)) traceFactories['ucs503-'+key] = factory;
})();

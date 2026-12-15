const papers = [
  {
    "id": "ucs503-dec25",
    "modelFile": "ucs503-dec25.pdf",
    "code": "UCS503",
    "name": "EST · December 2025",
    "date": "8 December 2025",
    "max": 40,
    "pages": 2,
    "file": "UCS503_EST_O_DEC25.pdf",
    "rule": "3 hours. Attempt any four questions. Assume any missing data.",
    "group": "EST papers",
    "priority": "EST"
  },
  {
    "id": "ucs503-may25",
    "code": "UCS503",
    "name": "EST · May 2025",
    "date": "26 May 2025",
    "max": 40,
    "pages": 2,
    "file": "UCS503_EST_E_MAY2025.pdf",
    "rule": "3 hours. Attempt four questions only. Shared paper printed as UCS503/UCS318.",
    "group": "EST papers",
    "priority": "EST"
  },
  {
    "id": "ucs503-dec24",
    "code": "UCS503",
    "name": "EST · December 2024",
    "date": "7 December 2024",
    "max": 40,
    "pages": 2,
    "file": "UCS503.PDF",
    "rule": "3 hours. Attempt five questions only.",
    "group": "EST papers",
    "priority": "EST"
  },
  {
    "id": "ucs503-may24",
    "code": "UCS503",
    "name": "EST · May 2024",
    "date": "13 May 2024",
    "max": 40,
    "pages": 4,
    "file": "UCS503_EST_23.pdf",
    "rule": "3 hours. Attempt any four questions. The paper gives a single total per numbered question, including its subparts.",
    "group": "EST papers",
    "priority": "EST"
  }
];
// Labels come from the printed papers. Each two-way list gives true, then false.
// Keep the written paths and the simulation on the same graph.
const cfgExamples = {
  triangle: {
    title: 'Triangle classification by source line',
    graph: {'1':['6'],'6':['7','10'],'7':['22'],'10':['11','14'],'11':['22'],'14':['15','19'],'15':['22'],'19':['22'],'22':[]},
    note: 'Treat each complete if or else-if as one decision. Node 1 covers lines 1–4. Every output goes to the return on line 22. For separate predicates within each condition, see the Lecture 18 version below.',
    paths: [
      ['1 6 7 22', '(1, 2, 3) is invalid because 1 + 2 = 3.'],
      ['1 6 10 11 22', '(3, 3, 3) is equilateral. All sides are equal.'],
      ['1 6 10 14 15 22', '(3, 3, 4) is isosceles. Exactly two sides are equal.'],
      ['1 6 10 14 19 22', '(3, 4, 5) is scalene. All three sides differ.']
    ]
  },
  conditions: {
    title: 'Triangle classification with short-circuit evaluation',
    graph: {
      '1':['6a'],'6a':['7','6b'],'6b':['7','6c'],'6c':['7','10a'],'7':['22'],
      '10a':['10b','14a'],'10b':['11','14a'],'11':['22'],
      '14a':['15','14b'],'14b':['15','14c'],'14c':['15','19'],'15':['22'],'19':['22'],'22':[]
    },
    note: 'Follow Lecture 18, slide 13. Split lines 6, 10 and 14 into 3 + 2 + 3 comparisons. An OR stops at the first true result. An AND stops at the first false result.',
    paths: [
      ['1 6a 7 22', '(1, 2, 3) is invalid since a + b ≤ c.'],
      ['1 6a 6b 7 22', '(1, 3, 2) is invalid since a + c ≤ b.'],
      ['1 6a 6b 6c 7 22', '(3, 1, 2) is invalid since b + c ≤ a.'],
      ['1 6a 6b 6c 10a 10b 11 22', '(3, 3, 3) is equilateral. Both comparisons on line 10 succeed.'],
      ['1 6a 6b 6c 10a 10b 14a 15 22', '(3, 3, 4) is isosceles with a = b and b ≠ c.'],
      ['1 6a 6b 6c 10a 14a 15 22', 'Structural only. This requires a ≠ b at 10a and a = b at 14a with no change to either side. No input can do this.'],
      ['1 6a 6b 6c 10a 14a 14b 15 22', '(4, 3, 3) is isosceles with b = c.'],
      ['1 6a 6b 6c 10a 14a 14b 14c 15 22', '(3, 4, 3) is isosceles with a = c.'],
      ['1 6a 6b 6c 10a 14a 14b 14c 19 22', '(3, 4, 5) is scalene. No pair is equal.']
    ]
  },
  module: {
    title: 'Nested loops with an early return',
    graph: {'1':['2'],'2':['3'],'3':['4','10'],'4':['5'],'5':['6','3'],'6':['8'],'8':['9','5'],'9':['11'],'10':['11'],'11':[]},
    note: 'Node 6 combines lines 6–7. The false branch at 5 increments i and goes back to 3. Lines 9 and 10 both lead to node 11, a common exit added to the graph.',
    paths: [
      ['1 2 3 10 11', 'n = 0 skips the outer loop and returns 0.'],
      ['1 2 3 4 5 3 10 11', 'Structural only. On entry j = i ≥ 1, so the first test at 5 cannot be false for any n.'],
      ['1 2 3 4 5 6 8 5 3 10 11', 'n = 1 adds 1, decrements j to 0 and returns 1 normally.'],
      ['1 2 3 4 5 6 8 5 3 4 5 6 8 5 6 8 5 3 4 5 6 8 5 6 8 5 6 8 5 3 4 5 6 8 9 11', 'n = 4 reaches 10 after i = 3. The first addition at i = 4 makes 14, so line 9 returns 14.']
    ]
  },
  nested: {
    title: 'Sum over even and odd indices',
    graph: {'1':['3'],'3':['4'],'4':['5'],'5':['7','20'],'7':['9','17'],'9':['11','5'],'11':['12','9'],'12':['9'],'17':['5'],'20':['21'],'21':['22'],'22':[]},
    note: 'Start i at 0. Reset j to 0 on 7 → 9. Increment j on each return to 9 from 11 or 12. Increment i on each return to 5 from 9 or 17.',
    paths: [
      ['1 3 4 5 20 21 22', 'Skip the outer loop. Its first test actually succeeds because i = 0.'],
      ['1 3 4 5 7 17 5 20 21 22', 'Take the odd-i branch and subtract i at 17. This happens at i = 1 and 3.'],
      ['1 3 4 5 7 9 5 20 21 22', 'Bypass the inner loop. Its first test actually succeeds because j = 0.'],
      ['1 3 4 5 7 9 11 12 9 5 20 21 22', 'Take the even-j branch and add i + j at 12. This happens at j = 0 and 2.'],
      ['1 3 4 5 7 9 11 9 5 20 21 22', 'Take the odd-j branch at j = 1. Skip the addition and increment j.']
    ]
  }
};
function cfgAnswer(name) {
  const {title, graph, note, paths} = cfgExamples[name];
  const nodes = Object.keys(graph).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
  const predicates = nodes.filter(n=>graph[n].length===2);
  const n = nodes.length, e = Object.values(graph).flat().length, p = predicates.length;
  const url = 'paper-solution-assets/ucs503/cfg-'+name+'.svg?v=lines1';
  const pathRows = paths.map(([route,test],i)=>
    `<tr><td>${i+1}</td><td>${route.replaceAll(' ',' → ')}</td><td>${test}</td></tr>`).join('');
  return `<div class="key-answer"><h4>Control-flow graph · ${title}</h4>
    <p>${note}</p>
    <figure class="model-figure"><a href="${url}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="${url}" alt="${title}. Decisions at ${predicates.join(', ')}. The numbered paths follow below."></a>
    <figcaption>Numbers refer to the printed paper. Double circles mark predicates. T means true and F means false. · <a href="${url}" target="_blank" rel="noopener">Open full size ↗</a></figcaption></figure>
    <h4>Cyclomatic complexity by three methods</h4>
    <p>a) CC = Number of predicate nodes + 1 = ${p} + 1 = <strong>${p+1}</strong>. The predicates are ${predicates.join(', ')}.</p>
    <p>b) CC = Number of edges − Number of nodes + 2 = ${e} − ${n} + 2 = <strong>${e-n+2}</strong>. Count ${p} × 2 arrows from the predicates and ${n-p-1} from the other non-exit nodes.</p>
    <p>c) CC = Number of enclosed regions + 1 = ${e-n+1} + 1 = <strong>${e-n+2}</strong>. R1–R${p} are inside the graph and R${p+1} is outside.</p>
    <h4>Independent paths${name==='nested'?'':' and test cases'}</h4>
    <p>${name==='nested'?'These are structural paths. The loop bounds are fixed, so the program has only one actual execution.':'Each path introduces at least one edge that the preceding paths have not covered.'}</p>
    <div class="trace-table-wrap"><table class="solution-table"><thead><tr><th scope="col" aria-label="Path number">#</th><th scope="col">Node sequence</th><th scope="col">${name==='nested'?'Branch covered':'Input and result or feasibility'}</th></tr></thead><tbody>${pathRows}</tbody></table></div></div>`;
}

const paperEntries = [
  {
    "paper": "ucs503-dec25",
    "number": "1(a)",
    "marks": 6,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.21,
    "topics": [
      "Process models"
    ],
    "subtopic": "Choosing a model for Spotify recommendations",
    "prompt": "Choose and explain a software process model, with a diagram, for enhancing Spotify’s personalized recommendations. Account for new cross-device, social and time-of-day inputs, shifting listening habits, changing metadata and rapid experimentation before global rollout.",
    "links": [
      [
        "ucs503-l03",
        16
      ],
      [
        "ucs503-l03",
        18
      ],
      [
        "ucs503-l03",
        19
      ],
      [
        "ucs503-l04",
        14
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><p>Scrum Model is the best suitable model for the given case scenario due to following stated reasons:</p><ol><li>Strong on product and project management:</li><li>Product Backlog (prioritized list of features/experiments, e.g. “use cross-device listening data”, “experiment with social-based mix”, “time-of-day context model”).</li><li>Sprints (2–4-week iterations) where a Potentially Shippable Increment is delivered.</li><li>Sprint Review and Sprint Retrospective to adapt both the product and the process.</li><li>Daily Scrum for coordination across developers, ML engineers, data scientists, QA, DevOps, etc.</li></ol><h4>Fits well with:</h4><ul><li>Multiple cross-functional squads (very Spotify-like).</li><li>Experimentation backlog (A/B tests for recommendation strategies).</li><li>Coordination between UI, backend, data pipelines, and ML models.</li></ul><p><strong>Diagram is must</strong></p><figure class=\"model-figure\"><a href=\"model-solutions/ucs503-dec25/scrum.jpg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"660\" height=\"298\" src=\"model-solutions/ucs503-dec25/scrum.jpg\" alt=\"Scrum model with the product backlog, sprint and review\"></a><figcaption>Scrum model with the product backlog, sprint and review · <a href=\"model-solutions/ucs503-dec25/scrum.jpg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure></div>",
    "modelPage": 4,
    "modelEnd": 4
  },
  {
    "paper": "ucs503-dec25",
    "number": "1(b)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.42,
    "topics": [
      "Software design",
      "Software testing"
    ],
    "subtopic": "Modularity costs and static analysis",
    "prompt": "Explain with a diagram how the number of modules affects development and integration costs. List faults from at least four classes detectable through static analysis.",
    "links": [
      [
        "ucs503-l21",
        12
      ],
      [
        "ucs503-l20",
        30
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><figure class=\"model-figure\"><a href=\"model-solutions/ucs503-dec25/modularity.jpg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1248\" height=\"577\" src=\"model-solutions/ucs503-dec25/modularity.jpg\" alt=\"Modularity trade-offs between development and integration cost\"></a><figcaption>Modularity trade-offs between development and integration cost · <a href=\"model-solutions/ucs503-dec25/modularity.jpg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure><h4>Fault Classes Identified in Static Analysis</h4><ol><li><strong>Control Flow Faults</strong><br>Unreachable code, infinite loops, incorrect conditions.</li><li><strong>Data Flow Faults</strong><br>Uninitialized variables, unused variables, use before assignment.</li><li><strong>Interface Faults</strong><br>Wrong parameters, type mismatches, missing return values.</li><li><strong>Input/Output Faults</strong><br>Missing input validation, incorrect file handling, formatting errors.</li></ol></div>",
    "modelPage": 5,
    "modelEnd": 5
  },
  {
    "paper": "ucs503-dec25",
    "number": "2(a)",
    "marks": 3,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.48,
    "topics": [
      "Project management"
    ],
    "subtopic": "COCOMO for an embedded project",
    "prompt": "Use COCOMO to calculate effort and development time for an embedded software project of 30,000,000 lines of code with an experienced team and a schedule that is not very tight.",
    "links": [
      [
        "ucs503-l24",
        10
      ],
      [
        "ucs503-l24",
        11
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><h4>1 &nbsp; Formulae &nbsp; [0.5 mark]</h4><p>E = a × (KLOC)<sup>b</sup><br>T<sub>dev</sub> = c × (E)<sup>d</sup></p><h4>2 &nbsp; Identification &nbsp; [1 mark]</h4><p>For an <strong>Embedded</strong> project:</p><ul><li>a = 3.6</li><li>b = 1.20</li><li>c = 2.5</li><li>d = 0.32</li><li>KLOC = (30 × 10<sup>6</sup>) / 10<sup>3</sup></li></ul><h4>Computation &nbsp; [1.5 mark]</h4><p>E = 3.6 × (30 × 10<sup>3</sup>)<sup>1.2</sup><br>= 3.6 × 235,800.93<br>≈ <strong>848,883 person-months</strong></p><p>T<sub>dev</sub> = 2.5 × (848,883)<sup>0.32</sup><br>≈ 2.5 × 78.92<br>≈ <strong>197 months</strong></p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Parameter</th><th scope=\"col\">Value</th></tr></thead><tbody><tr><th scope=\"row\">Effort</th><td>848,883 person-months</td></tr><tr><th scope=\"row\">Development Time</th><td>197 months (≈ 16.4 years)</td></tr></tbody></table></div><details><summary>Original calculation from the key</summary><figure class=\"model-figure\"><a href=\"model-solutions/ucs503-dec25/cocomo.jpg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"449\" height=\"449\" src=\"model-solutions/ucs503-dec25/cocomo.jpg\" alt=\"Embedded COCOMO calculation\"></a><figcaption>Embedded COCOMO calculation · <a href=\"model-solutions/ucs503-dec25/cocomo.jpg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure></details></div>",
    "modelPage": 6,
    "modelEnd": 6
  },
  {
    "paper": "ucs503-dec25",
    "number": "2(b)",
    "marks": 7,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.55,
    "topics": [
      "Project management"
    ],
    "subtopic": "Activity-on-arc network and critical path",
    "prompt": "Use the project release precedence data to draw an activity-on-arc network. Tabulate early and late start and finish times and slack, then give the critical time, path and activities.",
    "links": [
      [
        "ucs503-l25",
        8
      ],
      [
        "ucs503-l25",
        9
      ],
      [
        "ucs503-l25",
        18
      ],
      [
        "ucs503-l25",
        27
      ]
    ],
    "data": "A: requirements drafting; B: UI wireframing; C: server configuration; D: REST endpoint coding; E: role-based access control setup; F: task assignment feature; G: dashboard visualization.\n\nActivity: A, B, C, D, E, F, G\nImmediate predecessors: —; —; A; A and B; C; C and D; E and F\nDuration: 4, 6, 5, 7, 4, 6, 3",
    "answer": "<div class=\"key-answer\"><figure class=\"model-figure\"><a href=\"figures/ucs503/network.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1200\" height=\"605\" src=\"figures/ucs503/network.svg\" alt=\"Activity-on-arc network and critical path\"></a><figcaption>Activity-on-arc network and critical path · <a href=\"figures/ucs503/network.svg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure><p>Critical Activity → B, D, F, G<br>Critical Time → <strong>22 Days</strong><br>Critical Path → <strong>B → D → F → G</strong></p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">ES</th><th scope=\"col\">EF</th><th scope=\"col\">LS</th><th scope=\"col\">LF</th><th scope=\"col\">Slack</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>0</td><td>4</td><td>2</td><td>6</td><td>2</td></tr><tr><th scope=\"row\">B</th><td>0</td><td>6</td><td>0</td><td>6</td><td>0</td></tr><tr><th scope=\"row\">C</th><td>4</td><td>9</td><td>8</td><td>13</td><td>4</td></tr><tr><th scope=\"row\">D</th><td>6</td><td>13</td><td>6</td><td>13</td><td>0</td></tr><tr><th scope=\"row\">E</th><td>9</td><td>13</td><td>15</td><td>19</td><td>6</td></tr><tr><th scope=\"row\">F</th><td>13</td><td>19</td><td>13</td><td>19</td><td>0</td></tr><tr><th scope=\"row\">G</th><td>19</td><td>22</td><td>19</td><td>22</td><td>0</td></tr></tbody></table></div><details><summary>View colour-coded timing chart</summary><figure class=\"model-figure\"><a href=\"figures/ucs503/times.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1000\" height=\"668\" src=\"figures/ucs503/times.svg\" alt=\"Start, finish and slack values for activities A–G\"></a><figcaption>Start, finish and slack values for activities A–G · <a href=\"figures/ucs503/times.svg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure></details></div>",
    "modelPage": 7,
    "modelEnd": 7
  },
  {
    "paper": "ucs503-dec25",
    "number": "3(a)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.05,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Decision table for recommending a walk",
    "prompt": "Create a decision table and derive test cases for a recommendation based on weather, time of day, weekday or weekend, and personal schedule. Rain or storms favor staying indoors. In the morning use day type and schedule. At other times consider sunny versus cloudy weather, weekends and whether the schedule is busy or idle.",
    "links": [
      [
        "ucs503-l20",
        68
      ],
      [
        "ucs503-l20",
        70
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><figure class=\"model-figure\"><a href=\"figures/ucs503/walk.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1060\" height=\"937\" src=\"figures/ucs503/walk.svg\" alt=\"Decision table for going for a walk or staying indoors\"></a><figcaption>Decision table for going for a walk or staying indoors · <a href=\"figures/ucs503/walk.svg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure></div>",
    "modelPage": 8,
    "modelEnd": 8
  },
  {
    "paper": "ucs503-dec25",
    "number": "3(b)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.26,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Integration testing, stubs and drivers",
    "prompt": "Discuss types of integration testing with diagrams, explaining the roles of stubs and drivers.",
    "links": [
      [
        "ucs503-l19",
        15
      ],
      [
        "ucs503-l19",
        21
      ],
      [
        "ucs503-l19",
        23
      ],
      [
        "ucs503-l19",
        25
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><p>Integration testing checks the interaction between integrated modules to detect interface and data flow errors.</p><h4>Types of Integration Testing</h4><h4>1. Top-Down Integration</h4><p>Integration starts from the top (main module) and moves downward.</p><p>Lower-level modules not yet developed are replaced by stubs.</p><p><strong>Stub:</strong> A dummy module that simulates the behavior of a lower-level module.</p><p><strong>Diagram:</strong></p><div class=\"module-stack\"><span>Main Module</span><span>Stub</span><span>Lower Module</span></div><h4>2. Bottom-Up Integration</h4><p>Integration starts from the lowest-level modules and moves upward.</p><p>Higher-level modules not ready are replaced by drivers.</p><p><strong>Driver:</strong> A dummy module that calls and controls a lower-level module.</p><p><strong>Diagram:</strong></p><div class=\"module-stack\"><span>Driver</span><span>Lower Module</span><span>Upper Module</span></div><h4>3. Sandwich (Hybrid) Integration</h4><ul><li>Combination of Top-Down and Bottom-Up.</li><li>Uses both stubs and drivers.</li></ul><p><strong>Diagram:</strong></p><div class=\"module-stack\"><span>Main Module</span><span>Stub</span><span>Intermediate Module</span><span>Driver</span><span>Lower Module</span></div><h4>4. Big Bang Integration</h4><ul><li>All modules are integrated at once.</li><li>No stubs or drivers are used.</li><li>Hard to debug.</li></ul><h4>Significance of Stubs and Drivers</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Component</th><th scope=\"col\">Purpose</th></tr></thead><tbody><tr><th scope=\"row\">Stub</th><td>Simulates lower-level modules in Top-Down testing</td></tr><tr><th scope=\"row\">Driver</th><td>Simulates higher-level modules in Bottom-Up testing</td></tr><tr><th scope=\"row\">Both</th><td>Enable early testing and reduce dependency on incomplete modules</td></tr></tbody></table></div></div>",
    "modelPage": 8,
    "modelEnd": 9
  },
  {
    "paper": "ucs503-dec25",
    "number": "4(a)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.29,
    "topics": [
      "UML modeling"
    ],
    "subtopic": "YouTube live stream statechart",
    "prompt": "Model the creator-side lifecycle of a YouTube live stream in a UML statechart with events and guards. The shared case includes creators starting and stopping broadcasts, viewers joining and leaving, chat, moderation, paid Super Chats, payment verification and notifications.",
    "links": [
      [
        "ucs503-l15",
        12
      ],
      [
        "ucs503-l15",
        13
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><h4>State diagram</h4><figure class=\"model-figure\"><a href=\"figures/ucs503/state.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1100\" height=\"680\" src=\"figures/ucs503/state.svg\" alt=\"Live stream state diagram with user, chat, moderation and playback transitions\"></a><figcaption>Live stream state diagram with user, chat, moderation and playback transitions · <a href=\"figures/ucs503/state.svg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure></div>",
    "modelPage": 10,
    "modelEnd": 10
  },
  {
    "paper": "ucs503-dec25",
    "number": "4(b)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.49,
    "topics": [
      "UML modeling"
    ],
    "subtopic": "YouTube live stream class diagram",
    "prompt": "For the live stream and live chat scenario, design a UML class diagram with appropriate responsibilities, relationships and cardinalities.",
    "links": [
      [
        "ucs503-l12",
        15
      ],
      [
        "ucs503-l12",
        21
      ],
      [
        "ucs503-l12",
        22
      ]
    ],
    "data": "",
    "contextPage": 2,
    "answer": "<div class=\"key-answer\"><h4>Class diagram</h4><figure class=\"model-figure\"><a href=\"figures/ucs503/class.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1200\" height=\"1110\" src=\"figures/ucs503/class.svg\" alt=\"Live stream class diagram with attributes, operations and cardinalities\"></a><figcaption>Live stream class diagram with attributes, operations and cardinalities · <a href=\"figures/ucs503/class.svg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure></div>",
    "modelPage": 10,
    "modelEnd": 10
  },
  {
    "paper": "ucs503-dec25",
    "number": "5(a)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.53,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Equivalence classes and boundary values",
    "prompt": "Use equivalence class partitioning and boundary value analysis for four fields: integer age 18–60 inclusive, integer cart quantity 1–50 inclusive, decimal discount 0.0%–30.0% inclusive, and a PIN of exactly four digits.",
    "links": [
      [
        "ucs503-l18",
        33
      ],
      [
        "ucs503-l18",
        36
      ],
      [
        "ucs503-l20",
        41
      ],
      [
        "ucs503-l20",
        46
      ]
    ],
    "data": "",
    "answer": "<div class=\"key-answer\"><h4>i) Age: integer 18–60 inclusive</h4><p><strong>Equivalence Classes (ECP)</strong></p><p>Valid class: EC1: 18 ≤ Age ≤ 60</p><p>Invalid classes</p><p>EC2: Age &lt; 18</p><p>EC3: Age &gt; 60</p><p>EC4: Age is not an integer (e.g., 20.5, \"twenty\")</p><p><strong>Representative values (ECP examples)</strong></p><p>EC1: 30, EC2: 15, EC3: 70, EC4: \"abc\" or 19.5</p><p><strong>Boundary Value Analysis (BVA)</strong></p><p>Boundaries: 18 and 60.</p><p>Test values: Just below min: 17, At min: 18, Just above min: 19, Just below max: 59, At max: 60, Just above max: 61</p><h4>ii) Item Quantity: integer 1–50 inclusive</h4><p><strong>Equivalence Classes (ECP)</strong></p><p>Valid: EC1: 1 ≤ Qty ≤ 50</p><p>Invalid: EC2: Qty &lt; 1 (e.g., 0, -3), EC3: Qty &gt; 50 (e.g., 75), EC4: Non-integer (e.g., 2.5, \"ten\")</p><p>Representative values: EC1: 25, EC2: 0, EC3: 60, EC4: \"xyz\" or 3.5</p><p><strong>Boundary Value Analysis (BVA)</strong></p><p>Boundaries: 1 and 50., Just below min: 0</p><p>At min: 1, Just above min: 2, Just below max: 49, At max: 50, Just above max: 51</p><h4>iii) DiscountRate: real 0.0–30.0 inclusive</h4><p><strong>Equivalence Classes (ECP)</strong></p><p>Valid: EC1: 0.0 ≤ Discount ≤ 30.0</p><p>Invalid</p><p>EC2: Discount &lt; 0.0, EC3: Discount &gt; 30.0, EC4: Non-numeric (e.g., \"five percent\")</p><p><strong>Representative values</strong></p><p>EC1: 10.0, EC2: -1.0, EC3: 35.0, EC4: \"10%\"</p><p><strong>Boundary Value Analysis (BVA)</strong></p><p>Boundaries: 0.0 and 30.0. (Use small step like 0.1 as “±1” equivalent.)</p><p>Just below min: -0.1, At min: 0.0, Just above min: 0.1, Just below max: 29.9, At max: 30.0, Just above max: 30.1</p><h4>iv) PIN: exactly 4 digits (0–9 only)</h4><p><strong>Equivalence Classes (ECP)</strong></p><p>Valid: EC1: Exactly 4 characters AND all are digits (e.g., \"1234\")</p><p>Invalid: EC2: Length &lt; 4 (e.g., \"123\"), EC3: Length &gt; 4 (e.g., \"12345\"), EC4: Length = 4 but contains non-digit(s) (e.g., \"12a4\", \"1 34\")</p><p><strong>Representative values</strong></p><p>EC1: \"5678\", EC2: \"12\", EC3: \"98765\", EC4: \"ab12\" or \"1 2a\"</p><p><strong>Boundary Value Analysis (BVA)</strong></p><p>Here, boundary is on length:</p><p>Length 3 (just below): \"123\"</p><p>Length 4 (valid): \"1234\"</p><p>Length 5 (just above): \"12345\"</p><p>Also include at least one 4-char non-digit case to test boundary + type: \"12a4\".</p></div>",
    "modelPage": 11,
    "modelEnd": 12
  },
  {
    "paper": "ucs503-dec25",
    "number": "5(b)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.72,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Control-flow graph and complexity for string logic",
    "prompt": "For the supplied string_logic function, draw the control-flow graph, list independent paths and compute cyclomatic complexity using three methods.",
    "links": [
      [
        "ucs503-l18",
        14
      ],
      [
        "ucs503-l18",
        16
      ],
      [
        "ucs503-l20",
        86
      ],
      [
        "ucs503-l20",
        87
      ]
    ],
    "data": "void string_logic(const char *s, int len) {\n  if (len == 0) {\n    printf(\"Empty string\\n\");\n  } else if (s[0] == s[len - 1]) {\n    printf(\"1st and last character same\\n\");\n  } else if (s[0] == 'a') {\n    printf(\"Starts with 'a'\\n\");\n  } else if (s[0] == 'b') {\n    printf(\"Starts with 'b'\\n\");\n  } else if (len == 1) {\n    printf(\"Single-character string\\n\");\n  } else {\n    printf(\"General string case\\n\");\n  }\n}",
    "answer": "<div class=\"key-answer\"><figure class=\"model-figure\"><a href=\"figures/ucs503/flow.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" width=\"1120\" height=\"816\" src=\"figures/ucs503/flow.svg\" alt=\"Numbered control-flow graph and the three complexity calculations\"></a><figcaption>Numbered control-flow graph and the three complexity calculations · <a href=\"figures/ucs503/flow.svg\" target=\"_blank\" rel=\"noopener\">Open full size ↗</a></figcaption></figure><p>a) CC = No. of Predicate Nodes + 1 = 5 + 1 = <strong>6</strong></p><p>b) CC = No. of Edges − No. of Nodes + 2 = 17 − 13 + 2 = <strong>6</strong></p><p>c) CC = No. of Enclosed Regions + 1 = 5 + 1 = <strong>6</strong></p><h4>Independent Paths</h4><ol><li>1 → 2 → 3 → 18</li><li>1 → 2 → 5 → 6 → 18</li><li>1 → 2 → 5 → 8 → 9 → 18</li><li>1 → 2 → 5 → 8 → 11 → 12 → 18</li><li>1 → 2 → 5 → 8 → 11 → 14 → 15 → 18</li><li>1 → 2 → 5 → 8 → 11 → 14 → 17 → 18</li></ol></div>",
    "modelPage": 13,
    "modelEnd": 13
  },
  {
    "paper": "ucs503-may25",
    "number": "1(a)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.18,
    "topics": [
      "Agile development"
    ],
    "subtopic": "Extreme Programming phases and practices",
    "prompt": "Discuss Extreme Programming with a diagram of its phases and activities. Explain spike solutions, pair programming, velocity and test-driven development.",
    "links": [
      [
        "ucs503-l04",
        9
      ],
      [
        "ucs503-l04",
        10
      ],
      [
        "ucs503-l04",
        11
      ]
    ],
    "data": "",
    "answer": "<p><strong>Extreme Programming (XP)</strong> is an agile approach that delivers working software in small increments and adapts through close customer feedback. Its values are communication, simplicity, feedback, courage and respect.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/xp-cycle.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/xp-cycle.svg\" alt=\"XP proceeds through planning, design, coding, testing and small releases in a repeated cycle.\"></a><figcaption>Repeat the cycle with customer feedback and reprioritized stories. <a href=\"paper-solution-assets/ucs503/xp-cycle.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Phase</th><th scope=\"col\">Exam points</th></tr></thead><tbody><tr><td>Planning</td><td>The customer writes and prioritizes stories. Developers estimate them, then select an iteration’s work using team capacity and recent velocity.</td></tr><tr><td>Design</td><td>Keep the design simple. Use CRC cards where useful, refactor continuously and use a time-boxed spike to reduce technical uncertainty.</td></tr><tr><td>Coding</td><td>Write the test before implementing a story, pair program, follow shared coding standards and integrate small changes frequently.</td></tr><tr><td>Testing and release</td><td>Run automated unit and integration tests. Validate stories with customer acceptance tests and release a small working increment.</td></tr></tbody></table></div><h4>Four XP practices</h4><ul><li><strong>Spike solution.</strong> Time-box a small prototype to answer a specific question, such as whether an API meets latency needs. Use the evidence to improve the estimate or design.</li><li><strong>Pair programming.</strong> A driver writes code while a navigator reviews direction and edge cases. Switch roles regularly.</li><li><strong>Velocity.</strong> Count the story points actually completed and accepted in an iteration. Use recent velocity to forecast a similar team’s next iteration.</li><li><strong>TDD.</strong> Write a failing test, write the simplest code that passes it, then refactor while the tests stay green.</li></ul>"
  },
  {
    "paper": "ucs503-may25",
    "number": "1(b)",
    "marks": 6,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.23,
    "topics": [
      "Agile development"
    ],
    "subtopic": "User stories and cards for a bookstore",
    "prompt": "Create user stories and front and back user cards for adding, deleting and issuing books from a bookstore admin or seller dashboard. Include success and failure messages.",
    "links": [
      [
        "ucs503-l05",
        8
      ],
      [
        "ucs503-l05",
        10
      ],
      [
        "ucs503-l05",
        11
      ]
    ],
    "data": "",
    "answer": "<p>Write the front as a user goal and its business value. Put acceptance conditions and visible messages on the back. Assume the user has the appropriate admin or seller permissions and that issuing a book requires an available copy.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Card</th><th scope=\"col\">Front of card</th><th scope=\"col\">Back of card</th></tr></thead><tbody><tr><td>Add a book</td><td>As a bookstore admin, I want to add a book so that it appears in the catalog. Enter ISBN, title and author, then save.</td><td>Given valid details and a new ISBN, save the record and show “Book added.” With a duplicate ISBN, show “ISBN already exists.” With missing required fields, highlight the fields and keep the form editable.</td></tr><tr><td>Delete a book</td><td>As a bookstore admin, I want to delete a discontinued listing so that it no longer appears for selection. Find the title and confirm deletion.</td><td>Given an existing book with no outstanding issue, confirm deletion and show “Book removed.” If a copy is issued, keep the record and show “Cannot delete while copies are issued.” Cancel leaves the record intact.</td></tr><tr><td>Issue a book</td><td>As a bookstore admin, I want to issue an available book to an eligible borrower so that the issue and due date are recorded. Select borrower and copy, then confirm.</td><td>Given an eligible borrower and available copy, create the issue, mark the copy unavailable and show “Book issued” with the due date. If no copy is available or the account is blocked, show the corresponding reason and leave inventory unchanged.</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-may25",
    "number": "2(a)",
    "marks": 6,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.33,
    "topics": [
      "UML modeling"
    ],
    "subtopic": "Net-zero building energy system statechart",
    "prompt": "Draw a statechart for GreenTech’s energy management system coordinating 270 kWp solar and a 300 kWh battery. Model surplus generation, grid export when storage is full, direct supply when generation matches demand, battery discharge, grid import at low charge, islanded operation during outages and maintenance during faults or inspections.",
    "links": [
      [
        "ucs503-l15",
        12
      ],
      [
        "ucs503-l15",
        13
      ]
    ],
    "data": "",
    "answer": "<p><strong>Guard convention.</strong> Compare solar production PV with demand, and compare battery state of charge (SoC) with the configured minimum. Give maintenance and loss of the grid priority over ordinary grid-connected states.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/ems-state.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/ems-state.svg\" alt=\"UML statechart for the seven EMS operating modes, selected from current generation, demand, battery and grid conditions.\"></a><figcaption>The guarded choice nodes select a valid mode in priority order. On a change in conditions, reevaluate from the first choice unless the labeled direct transition applies. <a href=\"paper-solution-assets/ucs503/ems-state.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><ol><li>Fault or scheduled service → Maintenance. Leave only after service and a safe restart.</li><li>Grid outage → Islanded Operation when local supply permits safe islanding. If islanding is unsafe, take the system out of normal operation for safe shutdown and attention. Reevaluate at grid restoration.</li><li>With the grid available and PV above demand, charge in Surplus Generation until full, then enter Grid Export. When PV equals demand, select Direct Supply.</li><li>With PV below demand, use Battery Discharge while SoC exceeds the minimum. When it reaches the minimum, select Grid Import.</li></ol>"
  },
  {
    "paper": "ucs503-may25",
    "number": "2(b)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.63,
    "topics": [
      "Software design"
    ],
    "subtopic": "Architecture for the net-zero energy system",
    "prompt": "Choose a suitable architectural style for the GreenTech energy management system from Q2. Discuss the style in detail and draw a diagram.",
    "links": [
      [
        "ucs503-l22",
        8
      ],
      [
        "ucs503-l22",
        20
      ],
      [
        "ucs503-l22",
        22
      ]
    ],
    "data": "",
    "answer": "<p><strong>Choose an event-driven architecture with a dedicated EMS controller.</strong> Sensors and meter adapters publish changes. The controller evaluates the guards from Q2(a), updates the operating state, and commands the appropriate physical subsystem.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/ems-architecture.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/ems-architecture.svg\" alt=\"Sensor events reach an EMS state controller over an event bus. The controller sends device commands and the devices publish acknowledgements.\"></a><figcaption>Separate telemetry collection, decision logic and hardware actuation. <a href=\"paper-solution-assets/ucs503/ems-architecture.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><ul><li>Use a common event contract for generation, load, battery SoC, grid status and maintenance events. Keep battery, inverter and grid adapters independent so components can be replaced.</li><li>Use one authority for mode transitions. Prioritize fault and grid-loss events over routine telemetry so commands stay consistent when several readings change at once.</li><li>Require command acknowledgements and reject stale or duplicate telemetry. Keep local safety interlocks active if the bus or controller becomes unavailable.</li><li>Log states, alarms and command results for operators. Additional monitoring or reporting consumers can subscribe to events independently.</li></ul>"
  },
  {
    "paper": "ucs503-may25",
    "number": "3(a)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.68,
    "topics": [
      "Project management"
    ],
    "subtopic": "COCOMO for a tightly scheduled embedded project",
    "prompt": "Use COCOMO to calculate effort and development time for 20,000,000 lines of code in an embedded project with a highly experienced team and a very tight schedule.",
    "links": [
      [
        "ucs503-l24",
        10
      ],
      [
        "ucs503-l24",
        11
      ]
    ],
    "data": "",
    "answer": "<p><strong>Use Basic COCOMO I, embedded mode.</strong> The paper specifies the mode and gives no numerical effort multipliers. With size in KLOC, the lecture model is E = a × KLOC<sup>b</sup> and T = c × E<sup>d</sup>.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Step</th><th scope=\"col\">Substitution</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><td>Convert size</td><td>20,000,000 LOC ÷ 1,000</td><td>20,000 KLOC</td></tr><tr><td>Estimate effort</td><td>E = 3.6 × (20,000)<sup>1.20</sup> = 3.6 × 144,955.9327</td><td>521,841.36 person-months</td></tr><tr><td>Estimate development time</td><td>T = 2.5 × (521,841.3578)<sup>0.32</sup> = 2.5 × 67.5480</td><td>168.87 months</td></tr></tbody></table></div><p><strong>Final answer.</strong> Effort ≈ 521,841.36 person-months. Nominal development time ≈ 168.87 months. Use unrounded effort in the time calculation.</p>"
  },
  {
    "paper": "ucs503-may25",
    "number": "3(b)",
    "marks": 6,
    "page": 1,
    "lastPage": 2,
    "scanStart": 0.76,
    "topics": [
      "Project management"
    ],
    "subtopic": "Activity-on-arc network for a release schedule",
    "prompt": "Use the eight-task precedence table on page 2. Draw an activity-on-arc network with the printed legend. Show forward and backward passes and tabulate ES, EF, LS, LF and slack. Identify the critical time, path and activities.",
    "links": [
      [
        "ucs503-l25",
        8
      ],
      [
        "ucs503-l25",
        9
      ],
      [
        "ucs503-l25",
        18
      ],
      [
        "ucs503-l25",
        27
      ]
    ],
    "data": "A: UI design; B: backend development; C: database setup; D: API integration; E: authentication; F: expense tracking; G: graphical reports; H: notifications.\n\nActivity: A, B, C, D, E, F, G, H\nImmediate predecessors: —; —; A; B; C; D and E; F; F\nDuration: 15, 20, 10, 25, 15, 30, 20, 15",
    "answer": "<h4>Activity-on-arrow network</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cpm-release.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cpm-release.svg\" alt=\"Activity-on-arrow network. Critical path B → D → F → G.\"></a><figcaption>Numbered circles are events. Arrows show activities and durations. Dashed δ arrows have zero duration and encode precedence. The critical activities are highlighted. Use the timing table below as the legend for annotating each activity with ES, EF, LS, LF and slack. <a href=\"paper-solution-assets/ucs503/cpm-release.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>1. Forward pass</h4><p>Start at time 0. For each activity, ES is the maximum EF of its predecessors, and EF = ES + duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">ES calculation</th><th scope=\"col\">EF calculation</th></tr></thead><tbody><tr><td>A</td><td>0 → 0</td><td>0 + 15 = 15</td></tr><tr><td>B</td><td>0 → 0</td><td>0 + 20 = 20</td></tr><tr><td>C</td><td>EF(A) → 15</td><td>15 + 10 = 25</td></tr><tr><td>D</td><td>EF(B) → 20</td><td>20 + 25 = 45</td></tr><tr><td>E</td><td>EF(C) → 25</td><td>25 + 15 = 40</td></tr><tr><td>F</td><td>max(EF(D)=45, EF(E)=40) → 45</td><td>45 + 30 = 75</td></tr><tr><td>G</td><td>EF(F) → 75</td><td>75 + 20 = 95</td></tr><tr><td>H</td><td>EF(F) → 75</td><td>75 + 15 = 90</td></tr></tbody></table></div><p>Project finish = max(EF(G)=95, EF(H)=90) = <strong>95</strong>.</p><h4>2. Backward pass</h4><p>Set the terminal activities’ latest finish to 95. For other activities, LF is the minimum LS of their successors, and LS = LF − duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">LF calculation</th><th scope=\"col\">LS calculation</th></tr></thead><tbody><tr><td>H</td><td>Project finish → 95</td><td>95 − 15 = 80</td></tr><tr><td>G</td><td>Project finish → 95</td><td>95 − 20 = 75</td></tr><tr><td>F</td><td>min(LS(G)=75, LS(H)=80) → 75</td><td>75 − 30 = 45</td></tr><tr><td>E</td><td>LS(F) → 45</td><td>45 − 15 = 30</td></tr><tr><td>D</td><td>LS(F) → 45</td><td>45 − 25 = 20</td></tr><tr><td>C</td><td>LS(E) → 30</td><td>30 − 10 = 20</td></tr><tr><td>B</td><td>LS(D) → 20</td><td>20 − 20 = 0</td></tr><tr><td>A</td><td>LS(C) → 20</td><td>20 − 15 = 5</td></tr></tbody></table></div><h4>3. Times, slack and critical path</h4><p>Total slack = LS − ES = LF − EF. Zero-slack activities make up the critical path.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">Duration</th><th scope=\"col\">Predecessors</th><th scope=\"col\">ES</th><th scope=\"col\">EF</th><th scope=\"col\">LS</th><th scope=\"col\">LF</th><th scope=\"col\">Slack</th></tr></thead><tbody><tr><td>A</td><td>15</td><td>—</td><td>0</td><td>15</td><td>5</td><td>20</td><td>5</td></tr><tr><td><strong>B</strong></td><td>20</td><td>—</td><td>0</td><td>20</td><td>0</td><td>20</td><td>0</td></tr><tr><td>C</td><td>10</td><td>A</td><td>15</td><td>25</td><td>20</td><td>30</td><td>5</td></tr><tr><td><strong>D</strong></td><td>25</td><td>B</td><td>20</td><td>45</td><td>20</td><td>45</td><td>0</td></tr><tr><td>E</td><td>15</td><td>C</td><td>25</td><td>40</td><td>30</td><td>45</td><td>5</td></tr><tr><td><strong>F</strong></td><td>30</td><td>D, E</td><td>45</td><td>75</td><td>45</td><td>75</td><td>0</td></tr><tr><td><strong>G</strong></td><td>20</td><td>F</td><td>75</td><td>95</td><td>75</td><td>95</td><td>0</td></tr><tr><td>H</td><td>15</td><td>F</td><td>75</td><td>90</td><td>80</td><td>95</td><td>5</td></tr></tbody></table></div><p><strong>Critical path B → D → F → G. Critical duration 95 days.</strong> The critical activities are B, D, F, G.</p>"
  },
  {
    "paper": "ucs503-may25",
    "number": "4(a)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.3,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Triangle-classifier control-flow graph",
    "prompt": "Use the supplied triangle classifier to draw its flow graph, compute cyclomatic complexity in three ways and identify independent paths and corresponding test cases.",
    "links": [
      ["ucs503-l18", 13],
      ["ucs503-l20", 96],
      [
        "ucs503-l18",
        14
      ],
      [
        "ucs503-l18",
        16
      ],
      [
        "ucs503-l20",
        86
      ],
      [
        "ucs503-l20",
        87
      ]
    ],
    "data": "int main() {\n  float a, b, c;\n  printf(\"Enter three sides of the triangle: \");\n  scanf(\"%f%f%f\", &a, &b, &c);\n  if (a + b <= c || a + c <= b || b + c <= a) {\n    printf(\"Not a valid triangle.\\n\");\n  } else {\n    if (a == b && b == c) {\n      printf(\"Equilateral triangle.\\n\");\n    } else if (a == b || b == c || a == c) {\n      printf(\"Isosceles triangle.\\n\");\n    } else {\n      printf(\"Scalene triangle.\\n\");\n    }\n  }\n  return 0;\n}",
    "answer": cfgAnswer('triangle') +
      '<details><summary>Lecture 18 · Split compound conditions into separate predicates (CC = 9)</summary><p>The graph above counts one decision per source line. For the short-circuit graph, use the comparisons below as separate nodes. Keep all three counts and the path list consistent with the graph you draw.</p>' +
      cfgAnswer('conditions') + '</details>'
  },
  {
    "paper": "ucs503-may25",
    "number": "4(b)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.68,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Triangle classification decision table",
    "prompt": "Use a decision table to design test cases for the triangle classifier in Q4(a).",
    "links": [
      [
        "ucs503-l20",
        68
      ],
      [
        "ucs503-l20",
        70
      ]
    ],
    "data": "",
    "answer": "<p><strong>Order matters.</strong> Check validity before checking equality. An invalid triple can also have two equal sides, so classification rules apply only if the triangle inequalities all hold. “—” means the condition does not affect the action.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Conditions and actions</th><th scope=\"col\">R1</th><th scope=\"col\">R2</th><th scope=\"col\">R3</th><th scope=\"col\">R4</th></tr></thead><tbody><tr><td>Any of a+b ≤ c, a+c ≤ b, b+c ≤ a?</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr><tr><td>All sides equal?</td><td>—</td><td>Yes</td><td>No</td><td>No</td></tr><tr><td>Exactly two equal?</td><td>—</td><td>—</td><td>Yes</td><td>No</td></tr><tr><td>Expected outcome</td><td>Invalid</td><td>Equilateral</td><td>Isosceles</td><td>Scalene</td></tr><tr><td>Representative test</td><td>(1, 2, 3)</td><td>(3, 3, 3)</td><td>(3, 3, 4)</td><td>(3, 4, 5)</td></tr></tbody></table></div><p>Repeat invalid and isosceles examples with the relevant sides permuted, such as (3, 1, 2), (1, 3, 2), (3, 4, 3) and (4, 3, 3). This exercises each comparison in the program.</p>"
  },
  {
    "paper": "ucs503-may25",
    "number": "5(a)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.72,
    "topics": [
      "Software design"
    ],
    "subtopic": "API architecture and design styles",
    "prompt": "Explain the major components of API architecture and compare API design styles with examples.",
    "links": [
      [
        "ucs503-l22",
        8
      ],
      [
        "ucs503-l22",
        29
      ]
    ],
    "data": "",
    "answer": "<p><strong>API architecture</strong> defines the contract and responsibilities at the boundary between clients and services. A client sends a request or message. An endpoint or gateway routes it, authenticates callers and enforces rate limits. A handler validates input and calls business logic, which can use persistence or downstream services. The interface defines schemas, errors, versioning, authentication and observability.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Style</th><th scope=\"col\">Main idea</th><th scope=\"col\">Example and trade-off</th></tr></thead><tbody><tr><td>REST</td><td>Resources identified by URIs, with standard HTTP methods and status codes.</td><td>GET /orders/42 retrieves an order. Familiar tooling and cache semantics.</td></tr><tr><td>SOAP</td><td>Structured XML messages and service contracts, often described using WSDL.</td><td>Submit an invoice with a strongly specified enterprise service contract. Greater protocol overhead.</td></tr><tr><td>RPC / gRPC</td><td>Call a named operation, often with typed protocol definitions.</td><td>GetOrder(OrderRequest) between two services. Efficient and strongly typed, with tighter interface coupling.</td></tr><tr><td>GraphQL</td><td>A typed schema lets clients request the fields they need.</td><td>Fetch order total and shipment status in one query. Requires query-cost controls and careful authorization.</td></tr><tr><td>Event-driven</td><td>Producers publish asynchronous messages that subscribers handle.</td><td>OrderPlaced triggers notification and fulfillment. Supports decoupling and needs delivery and idempotency rules.</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-may25",
    "number": "5(b)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.75,
    "topics": [
      "Software testing"
    ],
    "subtopic": "API tests for an orders endpoint",
    "prompt": "Discuss common API test-case types and illustrate them with test scenarios for the GET /orders/{id} endpoint in an e-commerce application.",
    "links": [
      [
        "ucs503-l20",
        34
      ],
      [
        "ucs503-l20",
        38
      ]
    ],
    "data": "",
    "answer": "<p>Assume GET /orders/{id} requires authentication, reads only, and exposes orders to their owner or authorized staff. Define the exact status-code policy in the API contract. Use a known order, an absent order and orders belonging to different users as fixtures.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Test category</th><th scope=\"col\">Scenario</th><th scope=\"col\">Expected result</th></tr></thead><tbody><tr><td>Positive</td><td>Owner requests a valid, existing ID.</td><td>200. Schema, currency, totals, items and status match the stored order.</td></tr><tr><td>Validation</td><td>Send a malformed ID or one outside the accepted ID range.</td><td>400 according to the assumed contract. A documented JSON error is returned.</td></tr><tr><td>Missing resource</td><td>Send a valid but nonexistent ID.</td><td>404 with the documented error structure.</td></tr><tr><td>Authentication</td><td>Call with no credentials or an expired token.</td><td>401. No order data is returned.</td></tr><tr><td>Authorization</td><td>Call with a valid token for a different customer.</td><td>403 or contract-defined 404. No order data is disclosed.</td></tr><tr><td>Methods and headers</td><td>Send an unsupported method or request an unavailable representation.</td><td>Enforce the documented method and content negotiation policy, e.g. 405 or 406.</td></tr><tr><td>Reliability and performance</td><td>Repeat reads and test normal load, throttling and dependency failure.</td><td>Reads create no new order or payment. Check response time, 429 for throttling if configured, and the documented failure response.</td></tr><tr><td>Integration and privacy</td><td>Compare service response with the order store and inspect prohibited fields.</td><td>Returned data stays consistent and sensitive payment details are omitted.</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "1(a)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.2,
    "topics": [
      "Agile development"
    ],
    "subtopic": "Extreme Programming workflow",
    "prompt": "Explain Extreme Programming with a diagram, covering the main phases and activities.",
    "links": [
      [
        "ucs503-l04",
        9
      ],
      [
        "ucs503-l04",
        10
      ],
      [
        "ucs503-l04",
        11
      ]
    ],
    "data": "",
    "answer": "<p><strong>Extreme Programming (XP)</strong> is an agile approach that delivers working software in small increments and adapts through close customer feedback. Its values are communication, simplicity, feedback, courage and respect.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/xp-cycle.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/xp-cycle.svg\" alt=\"XP proceeds through planning, design, coding, testing and small releases in a repeated cycle.\"></a><figcaption>Repeat the cycle with customer feedback and reprioritized stories. <a href=\"paper-solution-assets/ucs503/xp-cycle.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Phase</th><th scope=\"col\">Exam points</th></tr></thead><tbody><tr><td>Planning</td><td>The customer writes and prioritizes stories. Developers estimate them, then select an iteration’s work using team capacity and recent velocity.</td></tr><tr><td>Design</td><td>Keep the design simple. Use CRC cards where useful, refactor continuously and use a time-boxed spike to reduce technical uncertainty.</td></tr><tr><td>Coding</td><td>Write the test before implementing a story, pair program, follow shared coding standards and integrate small changes frequently.</td></tr><tr><td>Testing and release</td><td>Run automated unit and integration tests. Validate stories with customer acceptance tests and release a small working increment.</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "1(b)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.25,
    "topics": [
      "Agile development"
    ],
    "subtopic": "User card for product search",
    "prompt": "Create a product-search user story and the front and back of its user card for an e-commerce site. Include success and failure messages.",
    "links": [
      [
        "ucs503-l05",
        8
      ],
      [
        "ucs503-l05",
        10
      ],
      [
        "ucs503-l05",
        11
      ]
    ],
    "data": "",
    "answer": "<p><strong>Front of card.</strong> As a shopper, I want to search by product name or keyword so that I can find relevant products quickly. Sketch a search field, a Search button and a results list.</p><h4>Back of card · acceptance criteria</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Condition</th><th scope=\"col\">Expected result and message</th></tr></thead><tbody><tr><td>A nonempty keyword matches listed products</td><td>Display the matching product names and links. Show “Products found” and the result count.</td></tr><tr><td>A valid keyword matches nothing</td><td>Show “No products found” and suggest trying a different keyword.</td></tr><tr><td>The submitted query is empty or spaces only</td><td>Show “Enter a product name or keyword” and keep focus in the input.</td></tr><tr><td>The search service fails</td><td>Show “Search is temporarily unavailable. Please try again.” Keep the query so the user can retry.</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "2(a)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.31,
    "topics": [
      "UML modeling"
    ],
    "subtopic": "ShopGlobal class diagram and cardinality",
    "prompt": "Draw a class diagram for the ShopGlobal case, showing classes, relationships and multiplicities. Customers have an account and may optionally register as web users. Accounts own a cart and can have multiple orders. Orders may have multiple payments, and cart and order line items each refer to one product.",
    "links": [
      [
        "ucs503-l12",
        14
      ],
      [
        "ucs503-l12",
        15
      ],
      [
        "ucs503-l12",
        21
      ]
    ],
    "data": "",
    "answer": "<figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/shopglobal-class.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/shopglobal-class.svg\" alt=\"UML class diagram for Customer, WebUser, Account, ShoppingCart, Order, Payment, LineItem and Product.\"></a><figcaption>Numbers at an association end show how many of those objects can be related to one object at the opposite end. <a href=\"paper-solution-assets/ucs503/shopglobal-class.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><ul><li>Every customer has exactly one account. Online registration creates at most one WebUser profile per customer, while phone and catalog orders remain available without it. The WebUser can reach the cart through that same account.</li><li>An account owns one cart and can have zero or more orders. Each order belongs to one account. Every payment belongs to exactly one account, and an order may have zero or many payments. A payment is applied to at most one order in this model.</li><li>Each line item refers to exactly one product. One product can appear in many line items. Put a constraint on LineItem: exactly one of the cart and order associations is present {xor}. This prevents simultaneous ownership.</li><li>Use unique identifiers for customer, login, order and payment. A payment allocated to an order must belong to the same account as that order.</li></ul>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "2(b)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.6,
    "topics": [
      "UML modeling"
    ],
    "subtopic": "ShopGlobal objects and statechart",
    "prompt": "Identify five significant objects in the ShopGlobal case and draw a statechart for the most significant one. The case supplies possible web-user states and order statuses.",
    "links": [
      [
        "ucs503-l15",
        12
      ],
      [
        "ucs503-l15",
        13
      ]
    ],
    "data": "",
    "answer": "<p><strong>Five significant objects.</strong> Example instances are Customer C101, Account A101, ShoppingCart SC101, Order O501 and Payment P701. Choose O501 as the most significant because it tracks fulfillment across all ordering channels.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/order-state.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/order-state.svg\" alt=\"UML statechart of an Order from New through On hold, Shipped, Delivered and Closed.\"></a><figcaption>The bracketed guard controls dispatch. The On hold state can return to New after the issue is resolved. <a href=\"paper-solution-assets/ucs503/order-state.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><p>Create the order in New. Put it On hold for stock or payment problems. Resolve the issue to return to New, then ship when fulfillment clears it. Delivery confirmation sets Delivered. Final settlement or closing the order marks it Closed.</p>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "3",
    "marks": 8,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.66,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Testing a recurring-payment feature",
    "prompt": "Choose, explain and justify four types of testing for a FinTech feature that schedules weekly, monthly or annual payments, sends notices before deductions, and allows users to change or cancel recurring payments at any time.",
    "links": [
      [
        "ucs503-l19",
        7
      ],
      [
        "ucs503-l19",
        29
      ],
      [
        "ucs503-l20",
        114
      ],
      [
        "ucs503-l20",
        41
      ],
      [
        "ucs503-l20",
        46
      ]
    ],
    "data": "",
    "answer": "<p>Pick one representative flow for each supported interval, starting with the shortest. Test against a simulated clock and controlled payment and notification dependencies so future dates can be exercised reliably.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Testing type</th><th scope=\"col\">What to test</th><th scope=\"col\">Why it matters</th></tr></thead><tbody><tr><td>Functional / system</td><td>Create weekly, monthly and annual schedules. Assert the next due dates, the advance notice and exactly one deduction per run. Test change and cancel before the next run.</td><td>Validates the complete customer-facing workflow.</td></tr><tr><td>Integration</td><td>Connect the scheduler, ledger, payment provider and notification service. Simulate provider decline, repeated callback, and unavailable notification service.</td><td>Checks contracts and retry behavior across services. A repeated callback must not cause a second debit.</td></tr><tr><td>Boundary and date testing</td><td>Use end-of-month and leap-year schedules, time-zone changes, and an edit or cancellation just before the cutoff. Check the product’s explicit rollover and cutoff rules.</td><td>Recurring dates and last-minute changes contain boundary cases that a typical midmonth run misses.</td></tr><tr><td>Security and authorization</td><td>Check that only the owner or an authorized role can read, edit or cancel its schedule. Confirm account details stay private and changes are logged.</td><td>Protects money movement and makes schedule changes traceable.</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "4(a)",
    "marks": 2,
    "page": 1,
    "lastPage": 2,
    "scanStart": 0.87,
    "topics": [
      "Project management"
    ],
    "subtopic": "Organic COCOMO effort and development time",
    "prompt": "For an organic product estimated at 32,000 lines of code and an average engineer salary of Rs. 15,000 per month, determine the required effort and nominal development time.",
    "links": [
      [
        "ucs503-l24",
        10
      ],
      [
        "ucs503-l24",
        11
      ]
    ],
    "data": "",
    "answer": "<p><strong>Use Basic COCOMO I, organic mode.</strong> The paper specifies the mode and gives no numerical effort multipliers. With size in KLOC, the lecture model is E = a × KLOC<sup>b</sup> and T = c × E<sup>d</sup>.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Step</th><th scope=\"col\">Substitution</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><td>Convert size</td><td>32,000 LOC ÷ 1,000</td><td>32 KLOC</td></tr><tr><td>Estimate effort</td><td>E = 2.4 × (32)<sup>1.05</sup> = 2.4 × 38.0546</td><td>91.33 person-months</td></tr><tr><td>Estimate development time</td><td>T = 2.5 × (91.3311)<sup>0.38</sup> = 2.5 × 5.5595</td><td>13.90 months</td></tr></tbody></table></div><p><strong>Final answer.</strong> Effort ≈ 91.33 person-months. Nominal development time ≈ 13.90 months. Use unrounded effort in the time calculation.</p><p>The salary is only needed if labor cost is requested. At ₹15,000 per person-month, the estimated labor cost would be about ₹1,369,966.60.</p>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "4(b)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.1,
    "topics": [
      "Project management"
    ],
    "subtopic": "Project network, forward and backward passes",
    "prompt": "Draw the activity network for the precedence data. Show forward and backward passes, tabulate ES, EF, LS, LF and slack, and identify the critical activities, path and duration.",
    "links": [
      [
        "ucs503-l25",
        9
      ],
      [
        "ucs503-l25",
        18
      ],
      [
        "ucs503-l25",
        27
      ]
    ],
    "data": "Activity: A, B, C, D, E, F, G, H\nImmediate predecessors: —; —; A; B; B; —; E and F; C and D\nDuration: 6, 4, 3, 4, 3, 10, 3, 2",
    "answer": "<h4>Activity-on-arrow network</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cpm-dec24.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cpm-dec24.svg\" alt=\"Activity-on-arrow network. Critical path F → G.\"></a><figcaption>Numbered circles are events. Arrows show activities and durations. Dashed δ arrows have zero duration and encode precedence. The critical activities are highlighted. Use the timing table below as the legend for annotating each activity with ES, EF, LS, LF and slack. <a href=\"paper-solution-assets/ucs503/cpm-dec24.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>1. Forward pass</h4><p>Start at time 0. For each activity, ES is the maximum EF of its predecessors, and EF = ES + duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">ES calculation</th><th scope=\"col\">EF calculation</th></tr></thead><tbody><tr><td>A</td><td>0 → 0</td><td>0 + 6 = 6</td></tr><tr><td>B</td><td>0 → 0</td><td>0 + 4 = 4</td></tr><tr><td>C</td><td>EF(A) → 6</td><td>6 + 3 = 9</td></tr><tr><td>D</td><td>EF(B) → 4</td><td>4 + 4 = 8</td></tr><tr><td>E</td><td>EF(B) → 4</td><td>4 + 3 = 7</td></tr><tr><td>F</td><td>0 → 0</td><td>0 + 10 = 10</td></tr><tr><td>G</td><td>max(EF(E)=7, EF(F)=10) → 10</td><td>10 + 3 = 13</td></tr><tr><td>H</td><td>max(EF(C)=9, EF(D)=8) → 9</td><td>9 + 2 = 11</td></tr></tbody></table></div><p>Project finish = max(EF(G)=13, EF(H)=11) = <strong>13</strong>.</p><h4>2. Backward pass</h4><p>Set the terminal activities’ latest finish to 13. For other activities, LF is the minimum LS of their successors, and LS = LF − duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">LF calculation</th><th scope=\"col\">LS calculation</th></tr></thead><tbody><tr><td>H</td><td>Project finish → 13</td><td>13 − 2 = 11</td></tr><tr><td>G</td><td>Project finish → 13</td><td>13 − 3 = 10</td></tr><tr><td>F</td><td>LS(G) → 10</td><td>10 − 10 = 0</td></tr><tr><td>E</td><td>LS(G) → 10</td><td>10 − 3 = 7</td></tr><tr><td>D</td><td>LS(H) → 11</td><td>11 − 4 = 7</td></tr><tr><td>C</td><td>LS(H) → 11</td><td>11 − 3 = 8</td></tr><tr><td>B</td><td>min(LS(D)=7, LS(E)=7) → 7</td><td>7 − 4 = 3</td></tr><tr><td>A</td><td>LS(C) → 8</td><td>8 − 6 = 2</td></tr></tbody></table></div><h4>3. Times, slack and critical path</h4><p>Total slack = LS − ES = LF − EF. Zero-slack activities make up the critical path.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">Duration</th><th scope=\"col\">Predecessors</th><th scope=\"col\">ES</th><th scope=\"col\">EF</th><th scope=\"col\">LS</th><th scope=\"col\">LF</th><th scope=\"col\">Slack</th></tr></thead><tbody><tr><td>A</td><td>6</td><td>—</td><td>0</td><td>6</td><td>2</td><td>8</td><td>2</td></tr><tr><td>B</td><td>4</td><td>—</td><td>0</td><td>4</td><td>3</td><td>7</td><td>3</td></tr><tr><td>C</td><td>3</td><td>A</td><td>6</td><td>9</td><td>8</td><td>11</td><td>2</td></tr><tr><td>D</td><td>4</td><td>B</td><td>4</td><td>8</td><td>7</td><td>11</td><td>3</td></tr><tr><td>E</td><td>3</td><td>B</td><td>4</td><td>7</td><td>7</td><td>10</td><td>3</td></tr><tr><td><strong>F</strong></td><td>10</td><td>—</td><td>0</td><td>10</td><td>0</td><td>10</td><td>0</td></tr><tr><td><strong>G</strong></td><td>3</td><td>E, F</td><td>10</td><td>13</td><td>10</td><td>13</td><td>0</td></tr><tr><td>H</td><td>2</td><td>C, D</td><td>9</td><td>11</td><td>11</td><td>13</td><td>2</td></tr></tbody></table></div><p><strong>Critical path F → G. Critical duration 13 time units.</strong> The critical activities are F, G.</p>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "5(a)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.34,
    "topics": [
      "Software design"
    ],
    "subtopic": "Architectural styles for database systems",
    "prompt": "Discuss three suitable architectural styles with diagrams, considering scalability, performance, data consistency, complexity and design constraints.",
    "links": [
      [
        "ucs503-l22",
        8
      ],
      [
        "ucs503-l22",
        20
      ],
      [
        "ucs503-l22",
        28
      ],
      [
        "ucs503-l22",
        29
      ]
    ],
    "data": "",
    "answer": "<p>Choose the style according to application size, data ownership and how much business logic should be shared. Three suitable patterns are shown below.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/database-styles.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/database-styles.svg\" alt=\"Architectural sketches for two-tier client–server, three-tier and shared repository styles.\"></a><figcaption>Illustrative database architectures. <a href=\"paper-solution-assets/ucs503/database-styles.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Style</th><th scope=\"col\">Design and constraints</th><th scope=\"col\">When it fits</th></tr></thead><tbody><tr><td>Two-tier client–server</td><td>Clients talk directly to a database server. Keep permissions narrow, use transactions and parameterized queries, and budget concurrent connections. Large client fleets make policy updates harder.</td><td>Small, controlled internal deployments and low-latency database access.</td></tr><tr><td>Three-tier</td><td>Presentation calls an application service, and only that service accesses the database. Centralize validation, authorization and transactions. Scale service instances separately and use a connection pool.</td><td>Public or large multi-user systems with shared business rules.</td></tr><tr><td>Data-centered repository</td><td>Producers and consumers share a central data store via agreed schemas or controlled interfaces. Define write ownership, consistency rules, schema migration and recovery. The repository can become a bottleneck.</td><td>Several subsystems need consistent shared data, such as ingestion, reporting and audit.</td></tr></tbody></table></div><p>For a moderate-to-large transactional application, three-tier is a defensible default because it keeps policy in the service while retaining database transaction guarantees.</p>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "5(b)",
    "marks": 2,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.51,
    "topics": [
      "Software design"
    ],
    "subtopic": "TaskManager and Notification coupling",
    "prompt": "Use the supplied Java example to identify and discuss the coupling between TaskManager and Notification.",
    "links": [
      [
        "ucs503-l23",
        19
      ],
      [
        "ucs503-l23",
        22
      ],
      [
        "ucs503-l23",
        29
      ],
      [
        "ucs503-l23",
        31
      ]
    ],
    "data": "class Notification {\n  public void sendNotification(String message) {\n    System.out.println(\"Notification sent: \" + message);\n  }\n}\nclass TaskManager {\n  public void executeTask(Notification notification, String taskName) {\n    // Executes the task\n    notification.sendNotification(\"Task \" + taskName + \" completed.\");\n  }\n}",
    "answer": "<p><strong>Message coupling through a public method, with a concrete-type dependency.</strong> TaskManager calls <code>notification.sendNotification(...)</code> and supplies one String message. It does not manipulate the notifier’s internal state. Under a taxonomy that names primitive arguments, the passed message is an example of data coupling. The <code>Notification</code> parameter is a behavioral collaborator, not a record from which TaskManager reads a subset of fields.</p><p>TaskManager nevertheless depends on the concrete Notification class. Make the dependency weaker by accepting a <code>Notifier</code> interface exposing <code>sendNotification(String)</code> and supplying an implementation externally. This also makes the class easier to unit test.</p>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "6(a)",
    "marks": 3,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.64,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Unit versus integration testing",
    "prompt": "Compare unit and integration testing. Use diagrams to explain integration approaches and where stubs and drivers are useful.",
    "links": [
      [
        "ucs503-l19",
        13
      ],
      [
        "ucs503-l19",
        15
      ],
      [
        "ucs503-l19",
        21
      ],
      [
        "ucs503-l19",
        23
      ]
    ],
    "data": "",
    "answer": "<p><strong>Unit testing</strong> tests a component in isolation against its own specification. A driver calls the unit and collects results. Stubs stand in for units it calls. <strong>Integration testing</strong> connects components and checks interfaces, data flow, error propagation and timing across them.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/integration.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/integration.svg\" alt=\"Top-down testing uses a main module and stubs. Bottom-up testing uses a driver and lower-level cluster.\"></a><figcaption>Top-down and bottom-up test harnesses. <a href=\"paper-solution-assets/ucs503/integration.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Approach</th><th scope=\"col\">How to apply it</th><th scope=\"col\">Stubs and drivers</th></tr></thead><tbody><tr><td>Top-down</td><td>Test control and orchestration first. Replace simulated children one at a time.</td><td>Use stubs for called modules that are unavailable.</td></tr><tr><td>Bottom-up</td><td>Group low-level modules into a cluster, test it, then move up to its callers.</td><td>Use a driver to call the cluster until the real caller is integrated.</td></tr><tr><td>Sandwich</td><td>Run top-down and bottom-up in parallel and join them in the middle.</td><td>Stubs support the upper part, drivers support the lower part.</td></tr><tr><td>Big bang</td><td>Connect all available modules at once. Fault localization is harder.</td><td>Usually uses fewer temporary harnesses at the integration stage.</td></tr></tbody></table></div><p>Run regression tests whenever a stub or driver is replaced so previously working behavior remains covered.</p>"
  },
  {
    "paper": "ucs503-dec24",
    "number": "6(b)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.69,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Control-flow graph for a nested-loop function",
    "prompt": "Draw the supplied module function’s flow graph, compute cyclomatic complexity by three methods and identify independent paths with corresponding test cases.",
    "links": [
      ["ucs503-l18", 13],
      ["ucs503-l20", 96],
      [
        "ucs503-l18",
        14
      ],
      [
        "ucs503-l18",
        16
      ],
      [
        "ucs503-l18",
        19
      ],
      [
        "ucs503-l20",
        87
      ]
    ],
    "data": "int module(int n) {\n  int sum = 0;\n  for (int i = 1; i <= n; i++) {\n    int j = i;\n    while (j > 0) {\n      sum += j;\n      j--;\n      if (sum > 10) {\n        return sum;\n      }\n    }\n  }\n  return sum;\n}",
    "answer": cfgAnswer('module') +
      '<h4>Checking the return value</h4><p>For n = 4, the running totals are 1, then 1 + 2 + 1 = 4, then 4 + 3 + 2 + 1 = 10. Line 8 uses <code>sum &gt; 10</code>, so equality continues the loop. Adding 4 gives <strong>14</strong> and exits immediately.</p>' +
      '<p>For an executable repeat-loop test, use <strong>n = 2 → 4</strong>. This repeats known edges. It cannot force the immediate bypass in path 2.</p>'
  },
  {
    "paper": "ucs503-may24",
    "number": "1",
    "marks": 10,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.24,
    "topics": [
      "Software design",
      "Software testing"
    ],
    "subtopic": "Composition, inheritance, modularity and static analysis",
    "prompt": "Compare composition with inheritance and say when to prefer each. Explain inheritance-based code reuse and the drawbacks of excessive inheritance. Diagram how module count affects development and integration costs, then list faults from at least four static-analysis fault classes.",
    "links": [
      [
        "ucs503-l12",
        18
      ],
      [
        "ucs503-l12",
        19
      ],
      [
        "ucs503-l21",
        12
      ],
      [
        "ucs503-l20",
        30
      ]
    ],
    "data": "",
    "answer": "<p><strong>Composition</strong> builds behavior by giving a class a collaborator or part and delegating work to it. In UML, strict ownership of a part’s lifetime is shown by a filled diamond. Use composition for a has-a relationship or when behavior should be replaceable. For example, an Order can contain LineItems.</p><p><strong>Inheritance</strong> models an is-a relationship. A subtype reuses inherited state and operations and can override behavior. Use it when subtype instances can safely substitute for the base type and share a stable contract, such as different concrete Shape types with a common draw operation.</p><p>Inheritance reduces duplicated code through common base implementations, but deep hierarchies can expose implementation details, make changes ripple downward, complicate control flow and constrain reuse. Prefer a small hierarchy for true substitutability, and delegate interchangeable features through an interface.</p><h4>Modularity and cost trade-off</h4><p>As the number of modules rises, the typical module becomes smaller and easier to develop. Integration involves more interfaces and coordination, so its cost rises. Plot both costs against module count. Their sum is often U-shaped, with the minimum near a balance between module complexity and interface overhead.</p><figure class=\"model-figure\"><a href=\"lectures/ucs503-l21/12.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"lectures/ucs503-l21/12.webp\" alt=\"Lecture chart showing development and integration cost curves and the minimum of total cost.\"></a><figcaption>Lecture 21, slide 12 shows the conceptual cost curves. <a href=\"lectures/ucs503-l21/12.webp\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>Static-analysis fault classes</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Class</th><th scope=\"col\">Example faults</th></tr></thead><tbody><tr><td>Data</td><td>Use before initialization, unused variables, unreachable definitions</td></tr><tr><td>Control</td><td>Unreachable statements, branches that cannot be taken, unintended fall-through</td></tr><tr><td>Input/output</td><td>Input read and discarded, output never assigned before use</td></tr><tr><td>Interface</td><td>Wrong number, order or types of arguments, mismatched return type</td></tr><tr><td>Storage management</td><td>Memory leak, invalid pointer use or repeated release</td></tr></tbody></table></div>"
  },
  {
    "paper": "ucs503-may24",
    "number": "2",
    "marks": 10,
    "page": 1,
    "lastPage": 1,
    "scanStart": 0.46,
    "topics": [
      "UML modeling"
    ],
    "subtopic": "Vending-machine statechart and flight-booking sequence diagram",
    "prompt": "(a) Model a vending machine with Idle, Coin Inserted, Dispensing and Item Sold states. Show coin insertion, cancel, product selection, completed dispense and the choices after sale. (b) Draw a flight-booking sequence diagram showing the customer, booking system, payment gateway and airline reservation system.",
    "links": [
      [
        "ucs503-l15",
        7
      ],
      [
        "ucs503-l15",
        8
      ],
      [
        "ucs503-l15",
        12
      ],
      [
        "ucs503-l15",
        13
      ]
    ],
    "data": "",
    "answer": "<h4>(a) Vending-machine UML statechart</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/vending-state.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/vending-state.svg\" alt=\"The vending machine starts Idle, accepts a coin, dispenses a selected item, and reaches Item Sold.\"></a><figcaption>Show cancel/refund from Coin Inserted to Idle, and both paths out of Item Sold. <a href=\"paper-solution-assets/ucs503/vending-state.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><p>Keep the machine available after a sale. With no further input, it returns to Idle. An additional coin starts another purchase by returning it directly to Coin Inserted.</p><h4>(b) Flight booking UML sequence diagram</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/flight-sequence.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/flight-sequence.svg\" alt=\"Flight booking lifelines for the customer, booking system, payment gateway and airline reservation system.\"></a><figcaption>Read messages top to bottom. Dashed arrows are returns. <a href=\"paper-solution-assets/ucs503/flight-sequence.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><p><strong>Alternative flow.</strong> If authorization fails, cancel or let the airline seat hold expire and tell the customer the payment failed. If authorization succeeds but airline confirmation fails, release the hold and void or refund payment as appropriate. Issue a ticket only after the airline returns a confirmed booking reference.</p>"
  },
  {
    "paper": "ucs503-may24",
    "number": "3",
    "marks": 10,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.08,
    "topics": [
      "Project management"
    ],
    "subtopic": "Semi-detached COCOMO and critical path",
    "prompt": "(a) Estimate the effort and development time for a 20,000,000-line semi-detached project with a moderately experienced team and a schedule that is not very tight. (b) Draw the eight-task activity-on-arc network, tabulate early and late timings and slack, and state the critical time, path and activities.",
    "links": [
      [
        "ucs503-l24",
        10
      ],
      [
        "ucs503-l24",
        11
      ],
      [
        "ucs503-l25",
        8
      ],
      [
        "ucs503-l25",
        9
      ],
      [
        "ucs503-l25",
        18
      ],
      [
        "ucs503-l25",
        27
      ]
    ],
    "data": "A: UI design; B: backend development; C: database setup; D: API integration; E: authentication; F: expense tracking; G: graphical reports; H: notifications.\n\nActivity: A, B, C, D, E, F, G, H\nImmediate predecessors: —; —; A; B; C; D and E; F; F\nDuration: 15, 20, 10, 25, 15, 30, 20, 15",
    "answer": "<h4>(a) COCOMO</h4><p><strong>Use Basic COCOMO I, semi-detached mode.</strong> The paper specifies the mode and gives no numerical effort multipliers. With size in KLOC, the lecture model is E = a × KLOC<sup>b</sup> and T = c × E<sup>d</sup>.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Step</th><th scope=\"col\">Substitution</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><td>Convert size</td><td>20,000,000 LOC ÷ 1,000</td><td>20,000 KLOC</td></tr><tr><td>Estimate effort</td><td>E = 3 × (20,000)<sup>1.12</sup> = 3 × 65,637.7364</td><td>196,913.21 person-months</td></tr><tr><td>Estimate development time</td><td>T = 2.5 × (196,913.2091)<sup>0.35</sup> = 2.5 × 71.2847</td><td>178.21 months</td></tr></tbody></table></div><p><strong>Final answer.</strong> Effort ≈ 196,913.21 person-months. Nominal development time ≈ 178.21 months. Use unrounded effort in the time calculation.</p><h4>(b) Scheduling and critical path</h4><h4>Activity-on-arrow network</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cpm-release.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cpm-release.svg\" alt=\"Activity-on-arrow network. Critical path B → D → F → G.\"></a><figcaption>Numbered circles are events. Arrows show activities and durations. Dashed δ arrows have zero duration and encode precedence. The critical activities are highlighted. Use the timing table below as the legend for annotating each activity with ES, EF, LS, LF and slack. <a href=\"paper-solution-assets/ucs503/cpm-release.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>1. Forward pass</h4><p>Start at time 0. For each activity, ES is the maximum EF of its predecessors, and EF = ES + duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">ES calculation</th><th scope=\"col\">EF calculation</th></tr></thead><tbody><tr><td>A</td><td>0 → 0</td><td>0 + 15 = 15</td></tr><tr><td>B</td><td>0 → 0</td><td>0 + 20 = 20</td></tr><tr><td>C</td><td>EF(A) → 15</td><td>15 + 10 = 25</td></tr><tr><td>D</td><td>EF(B) → 20</td><td>20 + 25 = 45</td></tr><tr><td>E</td><td>EF(C) → 25</td><td>25 + 15 = 40</td></tr><tr><td>F</td><td>max(EF(D)=45, EF(E)=40) → 45</td><td>45 + 30 = 75</td></tr><tr><td>G</td><td>EF(F) → 75</td><td>75 + 20 = 95</td></tr><tr><td>H</td><td>EF(F) → 75</td><td>75 + 15 = 90</td></tr></tbody></table></div><p>Project finish = max(EF(G)=95, EF(H)=90) = <strong>95</strong>.</p><h4>2. Backward pass</h4><p>Set the terminal activities’ latest finish to 95. For other activities, LF is the minimum LS of their successors, and LS = LF − duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">LF calculation</th><th scope=\"col\">LS calculation</th></tr></thead><tbody><tr><td>H</td><td>Project finish → 95</td><td>95 − 15 = 80</td></tr><tr><td>G</td><td>Project finish → 95</td><td>95 − 20 = 75</td></tr><tr><td>F</td><td>min(LS(G)=75, LS(H)=80) → 75</td><td>75 − 30 = 45</td></tr><tr><td>E</td><td>LS(F) → 45</td><td>45 − 15 = 30</td></tr><tr><td>D</td><td>LS(F) → 45</td><td>45 − 25 = 20</td></tr><tr><td>C</td><td>LS(E) → 30</td><td>30 − 10 = 20</td></tr><tr><td>B</td><td>LS(D) → 20</td><td>20 − 20 = 0</td></tr><tr><td>A</td><td>LS(C) → 20</td><td>20 − 15 = 5</td></tr></tbody></table></div><h4>3. Times, slack and critical path</h4><p>Total slack = LS − ES = LF − EF. Zero-slack activities make up the critical path.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">Duration</th><th scope=\"col\">Predecessors</th><th scope=\"col\">ES</th><th scope=\"col\">EF</th><th scope=\"col\">LS</th><th scope=\"col\">LF</th><th scope=\"col\">Slack</th></tr></thead><tbody><tr><td>A</td><td>15</td><td>—</td><td>0</td><td>15</td><td>5</td><td>20</td><td>5</td></tr><tr><td><strong>B</strong></td><td>20</td><td>—</td><td>0</td><td>20</td><td>0</td><td>20</td><td>0</td></tr><tr><td>C</td><td>10</td><td>A</td><td>15</td><td>25</td><td>20</td><td>30</td><td>5</td></tr><tr><td><strong>D</strong></td><td>25</td><td>B</td><td>20</td><td>45</td><td>20</td><td>45</td><td>0</td></tr><tr><td>E</td><td>15</td><td>C</td><td>25</td><td>40</td><td>30</td><td>45</td><td>5</td></tr><tr><td><strong>F</strong></td><td>30</td><td>D, E</td><td>45</td><td>75</td><td>45</td><td>75</td><td>0</td></tr><tr><td><strong>G</strong></td><td>20</td><td>F</td><td>75</td><td>95</td><td>75</td><td>95</td><td>0</td></tr><tr><td>H</td><td>15</td><td>F</td><td>75</td><td>90</td><td>80</td><td>95</td><td>5</td></tr></tbody></table></div><p><strong>Critical path B → D → F → G. Critical duration 95 days.</strong> The critical activities are B, D, F, G.</p>"
  },
  {
    "paper": "ucs503-may24",
    "number": "4",
    "marks": 10,
    "page": 2,
    "lastPage": 2,
    "scanStart": 0.53,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Equivalence classes, boundary values and control-flow graph",
    "prompt": "(a) Apply equivalence class partitioning and boundary value analysis to a username and password login, a patient blood-pressure check and an alphanumeric field of maximum length ten. (b) Use the supplied C code to draw the control-flow graph, identify independent paths and calculate cyclomatic complexity three ways.",
    "links": [
      ["ucs503-l18", 13],
      ["ucs503-l20", 96],
      [
        "ucs503-l18",
        14
      ],
      [
        "ucs503-l18",
        16
      ],
      [
        "ucs503-l18",
        33
      ],
      [
        "ucs503-l18",
        36
      ],
      [
        "ucs503-l20",
        87
      ]
    ],
    "data": "int main() {\n  int i, j;\n  int sum = 0;\n  for (i = 0; i < 5; i++) {\n    if (i % 2 == 0) {\n      for (j = 0; j < 3; j++) {\n        if (j % 2 == 0)\n          sum += (i + j);\n      }\n    } else {\n      sum -= i;\n    }\n  }\n  printf(\"Sum: %d\\n\", sum);\n  return 0;\n}",
    "answer": "<h4>(a) Equivalence classes and boundary values</h4><p>The login and blood-pressure questions provide no exact bounds. State assumptions and adapt these examples to the specified validation rules. Test each varied field with other inputs valid.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Input</th><th scope=\"col\">Equivalence classes</th><th scope=\"col\">Boundary cases or representatives</th></tr></thead><tbody><tr><td>Login</td><td>Both credentials present and valid. Missing username, missing password, malformed username, wrong password and unknown account are separate invalid cases.</td><td>For an assumed username length 3–30 and password length 8–64, test 2/3/4 and 29/30/31 for username, then 7/8/9 and 63/64/65 for password. Also exercise blank and unknown credentials.</td></tr><tr><td>Blood pressure</td><td>For an illustrative system validation contract only, assume integer systolic range 70–250 and diastolic 40–150 with systolic greater than diastolic. Partition missing, nonnumeric, below minimum, in range, above maximum, and invalid systolic/diastolic ordering.</td><td>Test systolic 69/70/71 and 249/250/251 with diastolic fixed at 50. Test diastolic 39/40/41 and 149/150/151 with systolic fixed at 180. Check equal and reversed readings separately.</td></tr><tr><td>Alphanumeric text</td><td>Valid ASCII letters and digits up to ten characters. Invalid punctuation, spaces or other characters; too long; blank if the field is required.</td><td>For required input, test lengths 0/1/2 and 9/10/11. Include all letters, all digits, mixed input and a prohibited character.</td></tr></tbody></table></div>" +
      '<h4>(b) Control-flow graph and basis paths</h4>' + cfgAnswer('nested') +
      '<h4>Actual execution</h4><p>For even i, only j = 0 and 2 contribute, adding i + (i + 2) = 2i + 2. For odd i, subtract i.</p>' +
      '<div class="trace-table-wrap"><table class="solution-table"><thead><tr><th scope="col">i</th><th scope="col">Change</th><th scope="col">Running sum</th></tr></thead><tbody><tr><td>0</td><td>+0 + 2</td><td>2</td></tr><tr><td>1</td><td>−1</td><td>1</td></tr><tr><td>2</td><td>+2 + 4</td><td>7</td></tr><tr><td>3</td><td>−3</td><td>4</td></tr><tr><td>4</td><td>+4 + 6</td><td>14</td></tr></tbody></table></div><p>At i = 5, line 5 is false. Line 20 prints <code>Sum: 14</code>.</p>'
  },
  {
    "paper": "ucs503-may24",
    "number": "5",
    "marks": 10,
    "page": 3,
    "lastPage": 3,
    "scanStart": 0.08,
    "topics": [
      "Software testing"
    ],
    "subtopic": "Build readiness testing and walk decision table",
    "prompt": "(a) Identify and diagram the type of testing used to check whether a new build is ready for full testing by exercising critical features. (b) Construct a decision table for recommending a walk using weather, morning versus other times, weekdays versus weekends and personal schedule. Rain or storms favor staying indoors.",
    "links": [
      [
        "ucs503-l20",
        68
      ],
      [
        "ucs503-l20",
        70
      ],
      [
        "ucs503-l20",
        120
      ]
    ],
    "data": "",
    "answer": "<h4>(a) Smoke test before comprehensive testing</h4><p><strong>Smoke testing</strong> is a broad, shallow build-verification check. Its goal is to decide if the build is stable enough for deeper tests. Run a minimal critical-path suite against each deployed build.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/smoke-gate.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/smoke-gate.svg\" alt=\"Smoke testing routes a passing build to full testing and a failing build to correction and a new run.\"></a><figcaption>Use the smoke suite as an entry gate for deeper testing. <a href=\"paper-solution-assets/ucs503/smoke-gate.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><ul><li>Sign in with an authorized user and reach the project dashboard.</li><li>Create a project and verify it appears in the list.</li><li>Assign a task and verify the assignment is visible. A blocker fails the build, triggers diagnosis and a rebuild, and requires another smoke run.</li></ul><h4>(b) Walk decision table</h4><p><strong>Assumptions.</strong> The paper names the factors without assigning outcomes for every dry-weather case. Use these rules: a busy schedule means stay in. In the morning, an idle schedule permits a walk on either day type, with a shorter weekday walk. Later, walk if sunny and idle, or if cloudy, idle and on a weekend. Rain and storms override every other rule. “Any” denotes a don’t-care condition.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Rule</th><th scope=\"col\">Weather</th><th scope=\"col\">Time</th><th scope=\"col\">Day</th><th scope=\"col\">Schedule</th><th scope=\"col\">Recommendation</th></tr></thead><tbody><tr><td>R1</td><td>Rain or storm</td><td>Any</td><td>Any</td><td>Any</td><td>Stay in</td></tr><tr><td>R2</td><td>Sunny or cloudy</td><td>Any</td><td>Any</td><td>Busy</td><td>Stay in</td></tr><tr><td>R3</td><td>Sunny or cloudy</td><td>Morning</td><td>Weekday</td><td>Idle</td><td>Go for a short walk</td></tr><tr><td>R4</td><td>Sunny or cloudy</td><td>Morning</td><td>Weekend</td><td>Idle</td><td>Go for a walk</td></tr><tr><td>R5</td><td>Sunny</td><td>Later</td><td>Any</td><td>Idle</td><td>Go for a walk</td></tr><tr><td>R6</td><td>Cloudy</td><td>Later</td><td>Weekend</td><td>Idle</td><td>Go for a walk</td></tr><tr><td>R7</td><td>Cloudy</td><td>Later</td><td>Weekday</td><td>Idle</td><td>Stay in</td></tr></tbody></table></div><p><strong>One test per rule.</strong> Use rainy weekend morning with an idle schedule, sunny weekday evening while busy, cloudy weekday morning while idle, sunny weekend morning while idle, sunny weekday evening while idle, cloudy weekend evening while idle, and cloudy weekday evening while idle. Check the outcome in the corresponding row. Add a storm case to test both named weather values covered by R1.</p>"
  }
];
const questions = paperEntries.map((entry,order)=>({
  ...entry, order, id:entry.paper+'-'+entry.number,
  paper:papers.find(p=>p.id === entry.paper), refs:[]
}));
const solutions = Object.fromEntries(questions.map(question=>[question.id,question.answer]));
const slideReferences = {};
const questionLectureSlides = Object.fromEntries(questions.map(q=>[q.id,q.links.map(([deck,page])=>{
  const key = deck+'-'+page;
  slideReferences[key] = [deck,page,lectureCatalog.find(item=>item.id === deck).title];
  return key;
})]));

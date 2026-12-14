const papers = [
  {
    "id": "ucs503-dec25",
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
    "answer": "<p><strong>Choose an iterative and incremental Agile process.</strong> Each iteration can adapt to changing listening behavior and unreliable metadata, while each increment delivers a testable part of the recommendation feature.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/spotify-iteration.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/spotify-iteration.svg\" alt=\"Iterative delivery from backlog to implementation, experiment and review.\"></a><figcaption>Use the experiment results to drive the next iteration. <a href=\"paper-solution-assets/ucs503/spotify-iteration.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><ol><li>Prioritize one small feature at a time, such as combining listening history across devices before introducing time-of-day or social signals. Set evaluation and quality criteria for the increment.</li><li>Prototype uncertain ideas, validate input quality and build the smallest usable improvement. Test data pipelines and compare offline recommendation metrics to the current system.</li><li>Roll out the candidate to a small experiment group. Compare relevant metrics and watch for regressions, such as weaker recommendations for some listener groups.</li><li>Expand the rollout if it meets the criteria. Otherwise revise the implementation or remove the experiment and feed the results into the backlog.</li></ol><p>This process accommodates changing requirements and supports frequent evidence-driven releases while limiting the scope of each experiment.</p>"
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
    "answer": "<h4>Modularity and cost trade-off</h4><p>As the number of modules rises, the typical module becomes smaller and easier to develop. Integration involves more interfaces and coordination, so its cost rises. Plot both costs against module count. Their sum is often U-shaped, with the minimum near a balance between module complexity and interface overhead.</p><figure class=\"model-figure\"><a href=\"lectures/ucs503-l21/12.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"lectures/ucs503-l21/12.webp\" alt=\"Lecture chart showing development and integration cost curves and the minimum of total cost.\"></a><figcaption>Lecture 21, slide 12 shows the conceptual cost curves. <a href=\"lectures/ucs503-l21/12.webp\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>Static-analysis fault classes</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Class</th><th scope=\"col\">Example faults</th></tr></thead><tbody><tr><td>Data</td><td>Use before initialization, unused variables, unreachable definitions</td></tr><tr><td>Control</td><td>Unreachable statements, branches that cannot be taken, unintended fall-through</td></tr><tr><td>Input/output</td><td>Input read and discarded, output never assigned before use</td></tr><tr><td>Interface</td><td>Wrong number, order or types of arguments, mismatched return type</td></tr><tr><td>Storage management</td><td>Memory leak, invalid pointer use or repeated release</td></tr></tbody></table></div>"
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
    "answer": "<p><strong>Use Basic COCOMO I, embedded mode.</strong> The paper specifies the mode and gives no numerical effort multipliers. With size in KLOC, the lecture model is E = a × KLOC<sup>b</sup> and T = c × E<sup>d</sup>.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Step</th><th scope=\"col\">Substitution</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><td>Convert size</td><td>30,000,000 LOC ÷ 1,000</td><td>30,000 KLOC</td></tr><tr><td>Estimate effort</td><td>E = 3.6 × (30,000)<sup>1.20</sup> = 3.6 × 235,800.9257</td><td>848,883.33 person-months</td></tr><tr><td>Estimate development time</td><td>T = 2.5 × (848,883.3324)<sup>0.32</sup> = 2.5 × 78.9280</td><td>197.32 months</td></tr></tbody></table></div><p><strong>Final answer.</strong> Effort ≈ 848,883.33 person-months. Nominal development time ≈ 197.32 months. Use unrounded effort in the time calculation.</p>"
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
    "answer": "<h4>Activity-on-arrow network</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cpm-dec25.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cpm-dec25.svg\" alt=\"Activity-on-arrow network. Critical path B → D → F → G.\"></a><figcaption>Numbered circles are events. Arrows show activities and durations. Dashed δ arrows have zero duration and encode precedence. The critical activities are highlighted. Use the timing table below as the legend for annotating each activity with ES, EF, LS, LF and slack. <a href=\"paper-solution-assets/ucs503/cpm-dec25.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>1. Forward pass</h4><p>Start at time 0. For each activity, ES is the maximum EF of its predecessors, and EF = ES + duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">ES calculation</th><th scope=\"col\">EF calculation</th></tr></thead><tbody><tr><td>A</td><td>0 → 0</td><td>0 + 4 = 4</td></tr><tr><td>B</td><td>0 → 0</td><td>0 + 6 = 6</td></tr><tr><td>C</td><td>EF(A) → 4</td><td>4 + 5 = 9</td></tr><tr><td>D</td><td>max(EF(A)=4, EF(B)=6) → 6</td><td>6 + 7 = 13</td></tr><tr><td>E</td><td>EF(C) → 9</td><td>9 + 4 = 13</td></tr><tr><td>F</td><td>max(EF(C)=9, EF(D)=13) → 13</td><td>13 + 6 = 19</td></tr><tr><td>G</td><td>max(EF(E)=13, EF(F)=19) → 19</td><td>19 + 3 = 22</td></tr></tbody></table></div><p>Project finish = max(EF(G)=22) = <strong>22</strong>.</p><h4>2. Backward pass</h4><p>Set the terminal activities’ latest finish to 22. For other activities, LF is the minimum LS of their successors, and LS = LF − duration.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">LF calculation</th><th scope=\"col\">LS calculation</th></tr></thead><tbody><tr><td>G</td><td>Project finish → 22</td><td>22 − 3 = 19</td></tr><tr><td>F</td><td>LS(G) → 19</td><td>19 − 6 = 13</td></tr><tr><td>E</td><td>LS(G) → 19</td><td>19 − 4 = 15</td></tr><tr><td>D</td><td>LS(F) → 13</td><td>13 − 7 = 6</td></tr><tr><td>C</td><td>min(LS(E)=15, LS(F)=13) → 13</td><td>13 − 5 = 8</td></tr><tr><td>B</td><td>LS(D) → 6</td><td>6 − 6 = 0</td></tr><tr><td>A</td><td>min(LS(C)=8, LS(D)=6) → 6</td><td>6 − 4 = 2</td></tr></tbody></table></div><h4>3. Times, slack and critical path</h4><p>Total slack = LS − ES = LF − EF. Zero-slack activities make up the critical path.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Activity</th><th scope=\"col\">Duration</th><th scope=\"col\">Predecessors</th><th scope=\"col\">ES</th><th scope=\"col\">EF</th><th scope=\"col\">LS</th><th scope=\"col\">LF</th><th scope=\"col\">Slack</th></tr></thead><tbody><tr><td>A</td><td>4</td><td>—</td><td>0</td><td>4</td><td>2</td><td>6</td><td>2</td></tr><tr><td><strong>B</strong></td><td>6</td><td>—</td><td>0</td><td>6</td><td>0</td><td>6</td><td>0</td></tr><tr><td>C</td><td>5</td><td>A</td><td>4</td><td>9</td><td>8</td><td>13</td><td>4</td></tr><tr><td><strong>D</strong></td><td>7</td><td>A, B</td><td>6</td><td>13</td><td>6</td><td>13</td><td>0</td></tr><tr><td>E</td><td>4</td><td>C</td><td>9</td><td>13</td><td>15</td><td>19</td><td>6</td></tr><tr><td><strong>F</strong></td><td>6</td><td>C, D</td><td>13</td><td>19</td><td>13</td><td>19</td><td>0</td></tr><tr><td><strong>G</strong></td><td>3</td><td>E, F</td><td>19</td><td>22</td><td>19</td><td>22</td><td>0</td></tr></tbody></table></div><p><strong>Critical path B → D → F → G. Critical duration 22 time units.</strong> The critical activities are B, D, F, G.</p>"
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
    "answer": "<p><strong>Assumptions.</strong> The paper names the factors without assigning outcomes for every dry-weather case. Use these rules: a busy schedule means stay in. In the morning, an idle schedule permits a walk on either day type, with a shorter weekday walk. Later, walk if sunny and idle, or if cloudy, idle and on a weekend. Rain and storms override every other rule. “Any” denotes a don’t-care condition.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Rule</th><th scope=\"col\">Weather</th><th scope=\"col\">Time</th><th scope=\"col\">Day</th><th scope=\"col\">Schedule</th><th scope=\"col\">Recommendation</th></tr></thead><tbody><tr><td>R1</td><td>Rain or storm</td><td>Any</td><td>Any</td><td>Any</td><td>Stay in</td></tr><tr><td>R2</td><td>Sunny or cloudy</td><td>Any</td><td>Any</td><td>Busy</td><td>Stay in</td></tr><tr><td>R3</td><td>Sunny or cloudy</td><td>Morning</td><td>Weekday</td><td>Idle</td><td>Go for a short walk</td></tr><tr><td>R4</td><td>Sunny or cloudy</td><td>Morning</td><td>Weekend</td><td>Idle</td><td>Go for a walk</td></tr><tr><td>R5</td><td>Sunny</td><td>Later</td><td>Any</td><td>Idle</td><td>Go for a walk</td></tr><tr><td>R6</td><td>Cloudy</td><td>Later</td><td>Weekend</td><td>Idle</td><td>Go for a walk</td></tr><tr><td>R7</td><td>Cloudy</td><td>Later</td><td>Weekday</td><td>Idle</td><td>Stay in</td></tr></tbody></table></div><p><strong>One test per rule.</strong> Use rainy weekend morning with an idle schedule, sunny weekday evening while busy, cloudy weekday morning while idle, sunny weekend morning while idle, sunny weekday evening while idle, cloudy weekend evening while idle, and cloudy weekday evening while idle. Check the outcome in the corresponding row. Add a storm case to test both named weather values covered by R1.</p>"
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
    "answer": "<p><strong>Unit testing</strong> tests a component in isolation against its own specification. A driver calls the unit and collects results. Stubs stand in for units it calls. <strong>Integration testing</strong> connects components and checks interfaces, data flow, error propagation and timing across them.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/integration.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/integration.svg\" alt=\"Top-down testing uses a main module and stubs. Bottom-up testing uses a driver and lower-level cluster.\"></a><figcaption>Top-down and bottom-up test harnesses. <a href=\"paper-solution-assets/ucs503/integration.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Approach</th><th scope=\"col\">How to apply it</th><th scope=\"col\">Stubs and drivers</th></tr></thead><tbody><tr><td>Top-down</td><td>Test control and orchestration first. Replace simulated children one at a time.</td><td>Use stubs for called modules that are unavailable.</td></tr><tr><td>Bottom-up</td><td>Group low-level modules into a cluster, test it, then move up to its callers.</td><td>Use a driver to call the cluster until the real caller is integrated.</td></tr><tr><td>Sandwich</td><td>Run top-down and bottom-up in parallel and join them in the middle.</td><td>Stubs support the upper part, drivers support the lower part.</td></tr><tr><td>Big bang</td><td>Connect all available modules at once. Fault localization is harder.</td><td>Usually uses fewer temporary harnesses at the integration stage.</td></tr></tbody></table></div><p>Run regression tests whenever a stub or driver is replaced so previously working behavior remains covered.</p>"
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
    "answer": "<p><strong>Scope.</strong> Model a single LiveStreamSession from the creator’s perspective. Configuration creates a Ready session. Start requires valid settings and an available encoder. A failed start keeps the session Ready and reports an error.</p><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/livestream-state.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/livestream-state.svg\" alt=\"UML statechart from Draft to Ready, Live, Reconnecting, Ended and Failed.\"></a><figcaption>Transition labels show events, optional [guards], and / actions. <a href=\"paper-solution-assets/ucs503/livestream-state.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><p>While Live, joining, leaving, posting, moderating and confirming a paid message are internal events. Update viewer counts or chat state without ending the stream. A brief encoder loss enters Reconnecting. Recovery before timeout returns to Live, while timeout ends the attempt in Failed. Creator stop ends the session and stops delivery. Publish a replay after ending if that option is enabled.</p>"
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
    "answer": "<figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/livestream-class.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/livestream-class.svg\" alt=\"UML class diagram for users, live-stream sessions, rooms, messages, Super Chats, payments, moderation and notifications.\"></a><figcaption>Filled diamonds show ownership. The hollow triangle shows inheritance. Numbers on associations are multiplicities. <a href=\"paper-solution-assets/ucs503/livestream-class.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><ul><li>Each session has one creator and one chat room. A user can create multiple sessions or view multiple sessions. Authorization determines which users can moderate a given room.</li><li>A room contains zero or more messages. Each message has one author. SuperChat specializes ChatMessage and is highlighted only after its associated payment is verified. An individual verified payment sponsors at most one SuperChat.</li><li>Each moderation action has one authorized moderator and one target message. A stream can trigger several notifications, and each notification has one recipient.</li></ul><p><strong>Responsibilities.</strong> LiveStreamSession owns the broadcast lifecycle, ChatRoom owns posting and removal, Payment verifies settlement, and Notification handles delivery.</p>"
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
    "answer": "<p><strong>Method.</strong> Partition by validity and type, then select one representative from each class and test just below, at and just above each limit. Test one field at a time with all other fields valid.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Field</th><th scope=\"col\">Valid and invalid equivalence classes</th><th scope=\"col\">Boundary cases</th></tr></thead><tbody><tr><td>Age</td><td>Valid integer 18–60. Invalid &lt;18, &gt;60, wrong type or blank.</td><td>17, 18, 19, 59, 60, 61. Also 18.5, “abc” and blank.</td></tr><tr><td>ItemQuantity</td><td>Valid integer 1–50. Invalid &lt;1, &gt;50, wrong type or blank.</td><td>0, 1, 2, 49, 50, 51. Also 1.5 and blank.</td></tr><tr><td>Discount_Rate</td><td>Valid decimal from 0.0 to 30.0 inclusive. Invalid below 0.0, above 30.0, malformed or blank.</td><td>Assume step 0.1 percentage points. Test −0.1, 0.0, 0.1, 29.9, 30.0 and 30.1. For a different precision use its smallest supported increment.</td></tr><tr><td>PIN</td><td>Valid string of exactly four digits. Invalid length &lt;4 or &gt;4, any nondigit or blank.</td><td>“123” reject, “1234” accept, “12345” reject. Also accept “0123” and reject “12a4”.</td></tr></tbody></table></div>"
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
    "answer": "<figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cfg-string.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cfg-string.svg\" alt=\"Block-labeled control-flow graph for the string example. True and false edges are marked T and F.\"></a><figcaption>Each letter identifies the same basic block used in the path table. Exit is shared by all return or print branches. <a href=\"paper-solution-assets/ucs503/cfg-string.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>Cyclomatic complexity by three methods</h4><ol><li><strong>Edges and nodes.</strong> The connected graph has E = 17 and N = 13. E − N + 2 = 17 − 13 + 2 = <strong>6</strong>.</li><li><strong>Decision count.</strong> The graph has 5 binary decision nodes. V(G) = 5 + 1 = <strong>6</strong>.</li><li><strong>Regions.</strong> There are 5 bounded regions plus the exterior region, giving <strong>6</strong>.</li></ol><h4>Basis paths and test inputs</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Path</th><th scope=\"col\">Block sequence</th><th scope=\"col\">Test or feasibility</th></tr></thead><tbody><tr><td>P1</td><td>S → A → P → X</td><td>len=0, empty string</td></tr><tr><td>P2</td><td>S → A → B → Q → X</td><td>“aba”, len=3, first and last match</td></tr><tr><td>P3</td><td>S → A → B → C → R → X</td><td>“ab”, len=2, starts with a</td></tr><tr><td>P4</td><td>S → A → B → C → D → T → X</td><td>“ba”, len=2, starts with b</td></tr><tr><td>P5</td><td>S → A → B → C → D → E → U → X</td><td>Infeasible for a valid string and length</td></tr><tr><td>P6</td><td>S → A → B → C → D → E → V → X</td><td>“cd”, len=2, general case</td></tr></tbody></table></div><p><strong>Why P5 is infeasible.</strong> For len=1, s[0] and s[len−1] are the same location, so B takes its true branch before E is reached. The source graph still has complexity 6. Record the unreachable path and test the five feasible cases.</p>"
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
    "answer": "<figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cfg-triangle.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cfg-triangle.svg\" alt=\"Block-labeled control-flow graph for the triangle example. True and false edges are marked T and F.\"></a><figcaption>Each letter identifies the same basic block used in the path table. Exit is shared by all return or print branches. <a href=\"paper-solution-assets/ucs503/cfg-triangle.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>Cyclomatic complexity by three methods</h4><ol><li><strong>Edges and nodes.</strong> The connected graph has E = 11 and N = 9. E − N + 2 = 11 − 9 + 2 = <strong>4</strong>.</li><li><strong>Decision count.</strong> The graph has 3 binary decision nodes. V(G) = 3 + 1 = <strong>4</strong>.</li><li><strong>Regions.</strong> There are 3 bounded regions plus the exterior region, giving <strong>4</strong>.</li></ol><h4>Basis paths and test inputs</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Path</th><th scope=\"col\">Block sequence</th><th scope=\"col\">Test or feasibility</th></tr></thead><tbody><tr><td>P1</td><td>S → A → P → X</td><td>(1, 2, 3) → invalid</td></tr><tr><td>P2</td><td>S → A → B → Q → X</td><td>(3, 3, 3) → equilateral</td></tr><tr><td>P3</td><td>S → A → B → C → R → X</td><td>(3, 3, 4) → isosceles</td></tr><tr><td>P4</td><td>S → A → B → C → T → X</td><td>(3, 4, 5) → scalene</td></tr></tbody></table></div><p><strong>Counting convention.</strong> The displayed graph uses one node for each whole if-condition, as in a basic-block exam solution. A short-circuit C graph expands the three OR terms in A, the two AND terms in B, and the three OR terms in C into eight decisions, giving V(G)=9 for that expanded graph. Counts and paths must use the same graph.</p>"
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
    "answer": "<figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cfg-module.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cfg-module.svg\" alt=\"Block-labeled control-flow graph for the module example. True and false edges are marked T and F.\"></a><figcaption>Each letter identifies the same basic block used in the path table. Exit is shared by all return or print branches. <a href=\"paper-solution-assets/ucs503/cfg-module.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>Cyclomatic complexity by three methods</h4><ol><li><strong>Edges and nodes.</strong> The connected graph has E = 12 and N = 10. E − N + 2 = 12 − 10 + 2 = <strong>4</strong>.</li><li><strong>Decision count.</strong> The graph has 3 binary decision nodes. V(G) = 3 + 1 = <strong>4</strong>.</li><li><strong>Regions.</strong> There are 3 bounded regions plus the exterior region, giving <strong>4</strong>.</li></ol><h4>Basis paths and test inputs</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Path</th><th scope=\"col\">Block sequence</th><th scope=\"col\">Test or feasibility</th></tr></thead><tbody><tr><td>P1</td><td>S → A → H → X</td><td>n=0 → 0</td></tr><tr><td>P2</td><td>S → A → B → C → D → E → C → G → A → H → X</td><td>n=1 → 1</td></tr><tr><td>P3</td><td>P2 with another A → B → C → D → E → C → D → E → C → G → A iteration before H</td><td>n=2 → 4. The two inner passes for i=2 add 2 and 1.</td></tr><tr><td>P4</td><td>Follow the loop for i=1,2,3, then A → B → C → D → E → F → X</td><td>n=4 → 14. At the start of i=4, sum=10. The first addition gives 14 and triggers early return.</td></tr></tbody></table></div><p><strong>Loop coverage.</strong> The cases cover skipping the outer loop, a single iteration, repeated inner and outer iterations, and an early return. Within the loop, j starts at i ≥ 1, so the first test of j &gt; 0 always succeeds.</p>"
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
    "answer": "<h4>(a) Equivalence classes and boundary values</h4><p>The login and blood-pressure questions provide no exact bounds. State assumptions and adapt these examples to the specified validation rules. Test each varied field with other inputs valid.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Input</th><th scope=\"col\">Equivalence classes</th><th scope=\"col\">Boundary cases or representatives</th></tr></thead><tbody><tr><td>Login</td><td>Both credentials present and valid. Missing username, missing password, malformed username, wrong password and unknown account are separate invalid cases.</td><td>For an assumed username length 3–30 and password length 8–64, test 2/3/4 and 29/30/31 for username, then 7/8/9 and 63/64/65 for password. Also exercise blank and unknown credentials.</td></tr><tr><td>Blood pressure</td><td>For an illustrative system validation contract only, assume integer systolic range 70–250 and diastolic 40–150 with systolic greater than diastolic. Partition missing, nonnumeric, below minimum, in range, above maximum, and invalid systolic/diastolic ordering.</td><td>Test systolic 69/70/71 and 249/250/251 with diastolic fixed at 50. Test diastolic 39/40/41 and 149/150/151 with systolic fixed at 180. Check equal and reversed readings separately.</td></tr><tr><td>Alphanumeric text</td><td>Valid ASCII letters and digits up to ten characters. Invalid punctuation, spaces or other characters; too long; blank if the field is required.</td><td>For required input, test lengths 0/1/2 and 9/10/11. Include all letters, all digits, mixed input and a prohibited character.</td></tr></tbody></table></div><h4>(b) Control-flow graph and basis paths</h4><figure class=\"model-figure\"><a href=\"paper-solution-assets/ucs503/cfg-nested.svg\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" decoding=\"async\" src=\"paper-solution-assets/ucs503/cfg-nested.svg\" alt=\"Block-labeled control-flow graph for the nested example. True and false edges are marked T and F.\"></a><figcaption>Each letter identifies the same basic block used in the path table. Exit is shared by all return or print branches. <a href=\"paper-solution-assets/ucs503/cfg-nested.svg\" target=\"_blank\" rel=\"noopener\">Open full-size diagram</a></figcaption></figure><h4>Cyclomatic complexity by three methods</h4><ol><li><strong>Edges and nodes.</strong> The connected graph has E = 15 and N = 12. E − N + 2 = 15 − 12 + 2 = <strong>5</strong>.</li><li><strong>Decision count.</strong> The graph has 4 binary decision nodes. V(G) = 4 + 1 = <strong>5</strong>.</li><li><strong>Regions.</strong> There are 4 bounded regions plus the exterior region, giving <strong>5</strong>.</li></ol><h4>Basis paths and test inputs</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Path</th><th scope=\"col\">Block sequence</th><th scope=\"col\">Test or feasibility</th></tr></thead><tbody><tr><td>P1</td><td>S → A → J → X</td><td>Structural path. The known initial i=0 makes the first A=false infeasible.</td></tr><tr><td>P2</td><td>S → A → B → H → I → A → J → X</td><td>Odd-i branch, e.g. i=1 during the actual run.</td></tr><tr><td>P3</td><td>S → A → B → C → D → I → A → J → X</td><td>Structural inner-loop bypass. j starts at 0, so the first D=false is infeasible.</td></tr><tr><td>P4</td><td>S → A → B → C → D → E → F → G → D → I → A → J → X</td><td>Inner true branch. F executes for j=0 and j=2.</td></tr><tr><td>P5</td><td>S → A → B → C → D → E → G → D → I → A → J → X</td><td>Inner false branch. F is skipped for j=1.</td></tr></tbody></table></div><p><strong>Feasibility.</strong> These are structural basis paths. The supplied program has no input, and its full execution traverses loops with fixed bounds. After i=0,1,2,3,4, sum is 2, 1, 7, 4, 14 respectively, so the printed value is <code>Sum: 14</code>.</p>"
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

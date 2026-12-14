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
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "data": "A: requirements drafting; B: UI wireframing; C: server configuration; D: REST endpoint coding; E: role-based access control setup; F: task assignment feature; G: dashboard visualization.\n\nActivity: A, B, C, D, E, F, G\nImmediate predecessors: —; —; A; A and B; C; C and D; E and F\nDuration: 4, 6, 5, 7, 4, 6, 3"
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
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "contextPage": 2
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
    "data": ""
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
    "data": "void string_logic(const char *s, int len) {\n  if (len == 0) {\n    printf(\"Empty string\\n\");\n  } else if (s[0] == s[len - 1]) {\n    printf(\"1st and last character same\\n\");\n  } else if (s[0] == 'a') {\n    printf(\"Starts with 'a'\\n\");\n  } else if (s[0] == 'b') {\n    printf(\"Starts with 'b'\\n\");\n  } else if (len == 1) {\n    printf(\"Single-character string\\n\");\n  } else {\n    printf(\"General string case\\n\");\n  }\n}"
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
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "data": "A: UI design; B: backend development; C: database setup; D: API integration; E: authentication; F: expense tracking; G: graphical reports; H: notifications.\n\nActivity: A, B, C, D, E, F, G, H\nImmediate predecessors: —; —; A; B; C; D and E; F; F\nDuration: 15, 20, 10, 25, 15, 30, 20, 15"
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
    "data": "int main() {\n  float a, b, c;\n  printf(\"Enter three sides of the triangle: \");\n  scanf(\"%f%f%f\", &a, &b, &c);\n  if (a + b <= c || a + c <= b || b + c <= a) {\n    printf(\"Not a valid triangle.\\n\");\n  } else {\n    if (a == b && b == c) {\n      printf(\"Equilateral triangle.\\n\");\n    } else if (a == b || b == c || a == c) {\n      printf(\"Isosceles triangle.\\n\");\n    } else {\n      printf(\"Scalene triangle.\\n\");\n    }\n  }\n  return 0;\n}"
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
    "data": ""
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
    "links": [],
    "data": ""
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
    "links": [],
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "data": ""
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
    "data": ""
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
      ]
    ],
    "data": ""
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
    "data": ""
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
    "data": "Activity: A, B, C, D, E, F, G, H\nImmediate predecessors: —; —; A; B; B; —; E and F; C and D\nDuration: 6, 4, 3, 4, 3, 10, 3, 2"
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
    "data": ""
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
    "data": "class Notification {\n  public void sendNotification(String message) {\n    System.out.println(\"Notification sent: \" + message);\n  }\n}\nclass TaskManager {\n  public void executeTask(Notification notification, String taskName) {\n    // Executes the task\n    notification.sendNotification(\"Task \" + taskName + \" completed.\");\n  }\n}"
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
    "data": ""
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
    "data": "int module(int n) {\n  int sum = 0;\n  for (int i = 1; i <= n; i++) {\n    int j = i;\n    while (j > 0) {\n      sum += j;\n      j--;\n      if (sum > 10) {\n        return sum;\n      }\n    }\n  }\n  return sum;\n}"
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
    "data": ""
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
    "data": ""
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
    "data": "A: UI design; B: backend development; C: database setup; D: API integration; E: authentication; F: expense tracking; G: graphical reports; H: notifications.\n\nActivity: A, B, C, D, E, F, G, H\nImmediate predecessors: —; —; A; B; C; D and E; F; F\nDuration: 15, 20, 10, 25, 15, 30, 20, 15"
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
    "data": "int main() {\n  int i, j;\n  int sum = 0;\n  for (i = 0; i < 5; i++) {\n    if (i % 2 == 0) {\n      for (j = 0; j < 3; j++) {\n        if (j % 2 == 0)\n          sum += (i + j);\n      }\n    } else {\n      sum -= i;\n    }\n  }\n  printf(\"Sum: %d\\n\", sum);\n  return 0;\n}"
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
    "data": ""
  }
];
const questions = paperEntries.map((entry,order)=>({
  ...entry, order, id:entry.paper+'-'+entry.number,
  paper:papers.find(p=>p.id === entry.paper), refs:[]
}));
const solutions = {};
const slideReferences = {};
const questionLectureSlides = Object.fromEntries(questions.map(q=>[q.id,q.links.map(([deck,page])=>{
  const key = deck+'-'+page;
  slideReferences[key] = [deck,page,lectureCatalog.find(item=>item.id === deck).title];
  return key;
})]));

const lectureCatalog = [
  {
    "id": "ucs503-l01",
    "number": "01",
    "title": "Introduction to Software Engineering",
    "filename": "L01 Introduction to Software Engineering.pdf",
    "count": 55,
    "group": "Unit 1 · Foundations, process models and Agile"
  },
  {
    "id": "ucs503-l02",
    "number": "02",
    "title": "Software Engineering Basics",
    "filename": "L02 Software Engineering Basics-2.pdf",
    "count": 26,
    "group": "Unit 1 · Foundations, process models and Agile"
  },
  {
    "id": "ucs503-l03",
    "number": "03",
    "title": "Software Process Models",
    "filename": "L03 Software Process Models.pdf",
    "count": 27,
    "group": "Unit 1 · Foundations, process models and Agile"
  },
  {
    "id": "ucs503-l04",
    "number": "04",
    "title": "Agile Model",
    "filename": "L04 Agile Model.pdf",
    "count": 21,
    "group": "Unit 1 · Foundations, process models and Agile"
  },
  {
    "id": "ucs503-l05",
    "number": "05",
    "title": "User Stories and Cards",
    "filename": "L05 User Stories and Cards.pdf",
    "count": 15,
    "group": "Unit 1 · Foundations, process models and Agile"
  },
  {
    "id": "ucs503-l07",
    "number": "07",
    "title": "Requirements Engineering",
    "filename": "L07 Requirement Engineering.pdf",
    "count": 28,
    "group": "Unit 2 · Requirements engineering and analysis"
  },
  {
    "id": "ucs503-l08",
    "number": "08",
    "title": "Requirements Gathering",
    "filename": "L08 Requirement Gathering.pdf",
    "count": 29,
    "group": "Unit 2 · Requirements engineering and analysis"
  },
  {
    "id": "ucs503-l09",
    "number": "09",
    "title": "Requirements Modeling",
    "filename": "L09 Requirement Modeling.pdf",
    "count": 30,
    "group": "Unit 2 · Requirements engineering and analysis"
  },
  {
    "id": "ucs503-l11",
    "number": "11",
    "title": "Data Flow Diagrams (Levels 0 and 1)",
    "filename": "L11 DFD (Data Flow Diagram Level 0 and Level 1).pdf",
    "count": 26,
    "group": "Unit 2 · Requirements engineering and analysis"
  },
  {
    "id": "ucs503-l13",
    "figures": {
      "2": {"diagram": "figures/ucs503/medicine.svg"},
      "3": {"diagram": "figures/ucs503/inventory.svg", "slide": "figures/ucs503/inventory-case.svg"}
    },
    "number": "13",
    "title": "Case Studies: Use Case and Activity Diagrams",
    "filename": "L13 Case Studies- Use case Diagram and Activity diagram.pdf",
    "count": 3,
    "group": "Unit 2 · Requirements engineering and analysis",
    "portrait": true
  },
  {
    "id": "ucs503-l14",
    "number": "14",
    "title": "Nonfunctional Requirements",
    "filename": "L14 Non Functional Requirements.pdf",
    "count": 2,
    "group": "Unit 2 · Requirements engineering and analysis",
    "portrait": true
  },
  {
    "id": "ucs503-l10",
    "number": "10",
    "title": "Use Case, Activity and Swimlane Diagrams",
    "filename": "L10 Use Case, Activity and Swimlane Diagram (UML) File.pdf",
    "count": 38,
    "group": "Unit 3 · UML diagrams"
  },
  {
    "id": "ucs503-l12",
    "number": "12",
    "title": "Class Diagrams",
    "filename": "L12 Class Diagrams.pdf",
    "count": 23,
    "group": "Unit 3 · UML diagrams"
  },
  {
    "id": "ucs503-l15",
    "number": "15",
    "title": "Sequence, Collaboration, State, Component and Deployment Diagrams",
    "filename": "L15 UML-III (Sequence, Collaboration, State, Component and Deployment Diagram).pdf",
    "count": 19,
    "group": "Unit 3 · UML diagrams"
  },
  {
    "id": "ucs503-l16",
    "number": "16",
    "title": "Function Point Analysis",
    "filename": "L16 Function Point Analysis.pdf",
    "count": 23,
    "group": "Unit 4 · Function points and software testing"
  },
  {
    "id": "ucs503-l17",
    "number": "17",
    "title": "Test Cases",
    "filename": "L17 Test Case.pdf",
    "count": 5,
    "group": "Unit 4 · Function points and software testing"
  },
  {
    "id": "ucs503-l18",
    "number": "18",
    "title": "Testing Techniques",
    "filename": "L18 Testing Techniques.pdf",
    "count": 37,
    "group": "Unit 4 · Function points and software testing"
  },
  {
    "id": "ucs503-l19",
    "number": "19",
    "title": "Software Testing Strategies",
    "filename": "L19 Software Testing Strategies.pdf",
    "count": 35,
    "group": "Unit 4 · Function points and software testing"
  },
  {
    "id": "ucs503-l20",
    "number": "20",
    "title": "Software Testing in Detail",
    "filename": "L20 Software Testing Elaborated.pdf",
    "count": 122,
    "group": "Unit 4 · Function points and software testing"
  },
  {
    "id": "ucs503-l21",
    "number": "21",
    "title": "Software Design Techniques",
    "filename": "L21 Software Design Techniques.pdf",
    "count": 16,
    "group": "Unit 5 · Software design"
  },
  {
    "id": "ucs503-l22",
    "number": "22",
    "title": "Architectural Design",
    "filename": "L22 Architectural Design.pdf",
    "count": 31,
    "group": "Unit 5 · Software design"
  },
  {
    "id": "ucs503-l23",
    "number": "23",
    "title": "Component Design: Coupling and Cohesion",
    "filename": "L23 Component Design- Coupling and Cohesion.pdf",
    "count": 35,
    "group": "Unit 5 · Software design"
  },
  {
    "id": "ucs503-l24",
    "number": "24",
    "title": "Cost Management (COCOMO)",
    "filename": "L24 Time Management.ppt",
    "count": 15,
    "group": "Unit 6 · Project time and cost management"
  },
  {
    "id": "ucs503-l25",
    "number": "25",
    "title": "Time Management (Critical Path)",
    "filename": "L25 Cost Management.ppt",
    "count": 27,
    "group": "Unit 6 · Project time and cost management"
  }
];

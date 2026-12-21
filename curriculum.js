// A course has one permanent ID and prefix, regardless of where it is taught.
// Reference that same ID from any number of branch and semester lists.
const curriculum = {
  branches: {
    COPC: {
      name: 'Computer Science and Engineering',
      terms: {
        5: ['ucs420', 'ucs421', 'ucs503', 'ucs553', 'ucs510', 'utd004', 'ucs548', 'uml501']
      }
    },
    ECE: {
      name: 'Electronics and Communication Engineering',
      terms: {
        3: ['uec311', 'uec612', 'uec313', 'uma035']
      }
    }
  },
  semesterCount: 8,
  courses: {
    ucs420: {name:'Cognitive Computing', prefix:'', tone:'#6155cc'},
    ucs421: {name:'Ethics and Risk Mitigation in AI', prefix:'erm-', tone:'#138578', papers:'erm-question-1.html'},
    ucs503: {name:'Software Engineering', prefix:'ucs503-', tone:'#3168c7'},
    ucs553: {name:'Enterprise Web Application', prefix:'ucs553-', tone:'#ba541c'},
    ucs510: {name:'Computer Architecture and Organization', prefix:'cao-', tone:'#b05a25'},
    utd004: {name:'Campus 2 Corporate', prefix:'c2c-', tone:'#197950', formulas:true},
    ucs548: {name:'Data Science', prefix:'ds-', tone:'#aa4476', diagrams:false},
    uml501: {name:'Machine Learning', prefix:'ml-', tone:'#5357bc'},
    uec311: {name:'Circuit Analysis and Synthesis', prefix:'uec311-', tone:'#147d8a', start:'syllabus', papers:false, lectures:false, diagrams:false, syllabus:'ece-s3-syllabus.html#uec311'},
    uec612: {name:'Digital System Design', prefix:'uec612-', tone:'#5c62bd', start:'syllabus', papers:false, lectures:false, diagrams:false, syllabus:'ece-s3-syllabus.html#uec612'},
    uec313: {name:'Engineering Materials', prefix:'uec313-', tone:'#a15d32', start:'syllabus', papers:false, lectures:false, diagrams:false, syllabus:'ece-s3-syllabus.html#uec313'},
    uma035: {name:'Optimization Techniques', prefix:'uma035-', tone:'#25815c', start:'syllabus', papers:false, lectures:false, diagrams:false, syllabus:'ece-s3-syllabus.html#uma035'}
  }
};

// Keep the original storage names for existing courses and derive new ones by prefix.
function diagramField(prefix) {
  return prefix ? prefix.slice(0,-1)+'DiagramStars' : 'diagramStars';
}

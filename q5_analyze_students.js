const _ = require("lodash");

function analyzeStudents(students) {
  const grouped = _.groupBy(students, "grade");
  return _.mapValues(grouped, (group) => _.meanBy(group, "marks"));
}

// Demo
const students = [
  { name: "Riya", grade: "A", marks: 92 },
  { name: "Kabir", grade: "A", marks: 88 },
  { name: "Neha", grade: "B", marks: 70 },
  { name: "Dev", grade: "B", marks: 70 },
];

console.log("Average marks per grade:", analyzeStudents(students));
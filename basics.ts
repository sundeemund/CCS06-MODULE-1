const studentName: string = "Ana";
let age: number = 20;
const enrolled: boolean = true;

function welcome(name: string): string {
  return `Welcome, ${name}!`;
}
console.log(welcome(studentName));

interface Student {
  name: string;
  course: string;
}
const student: Student = { name: "Ana", course: "BSIT" };
console.log(student.course);
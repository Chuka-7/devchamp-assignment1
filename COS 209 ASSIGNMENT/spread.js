// Spread operators allow arrays/objects to be expanded
const arr1 = [1, 2, 3];
const arr2 = [4, 5];

const combined = [...arr1, ...arr2];
console.log(combined);

const student = { name: "Samuel", level: "200" };
const updatedStudent = { ...student, course: "COS209" };
console.log(updatedStudent);

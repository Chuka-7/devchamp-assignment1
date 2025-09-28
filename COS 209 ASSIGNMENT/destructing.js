// Destructuring makes it easy to extract values from arrays and objects
const person = { name: "Samuel", age: 20, course: "COS209" };
const { name, course } = person;

console.log(`${name} is studying ${course}`);

const numbers = [10, 20, 30];
const [first, second] = numbers;
console.log(first, second); // 10 20

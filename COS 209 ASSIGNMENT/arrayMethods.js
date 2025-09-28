// Common Array methods: map, filter, reduce, forEach
const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(num => num * num);
console.log("Squares:", squares);

const evens = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evens);

const sum = numbers.reduce((acc, val) => acc + val, 0);
console.log("Sum:", sum);

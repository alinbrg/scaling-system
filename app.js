// console.log("Hello World from app.js!");

const userName = "Alice";
let userName2 = "Bob";
const userName3 = "Charlie";

// console.log(userName);
// console.log(userName2);

// userName = "Charlie"; // This will cause an error because userName is a constant
userName2 = 500; // This is allowed because userName2 is a variable

// console.log(userName);
// console.log(userName2);

const userLastName = "tedsfsdfds"; // 'Smith', `Amith`
const userAge = 30;
const isUSerStudent = true;
const isUSerEmployed = false;
let userStatus;
let userCity = null;

// console.log("typeof userLastName", typeof userLastName); // string
// console.log("typeof userAge", typeof userAge); // number
// console.log("typeof isUSerStudent", typeof isUSerStudent); // boolean
// console.log("typeof isUSerEmployed", typeof isUSerEmployed); // boolean
// console.log("typeof userStatus", typeof userStatus); // undefined
// console.log("typeof userCity", typeof userCity); // object (null is considered an object in JavaScript)

const phonePrice = 150,
	laptopPrice = 1000,
	tabletPrice = 500,
	phoneQuantity = 2;

const totalPrice = phonePrice + laptopPrice + tabletPrice;
console.log("Total Price:", totalPrice);

const differenceBetweenLaptopAndPhone = laptopPrice - phonePrice;
console.log(
	"Difference between Laptop and Phone:",
	differenceBetweenLaptopAndPhone,
);

const totalPhonePrice = phonePrice * phoneQuantity;
console.log("Total Phone Price:", totalPhonePrice);

const averagePrice = totalPrice / 3;
console.log("Average Price:", averagePrice);

// power
const base = 2;
const exponent = 3;
const powerResult = base ** exponent;

// console.log(powerResult);

//% modulus
const dividend = 10;
const divisor = 3;
const remainder = dividend % divisor;

// console.log("Remainder:", remainder);

// console.log(40 / 0); // Infinity
// console.log(typeof Infinity); // number
// console.log(-40 / 0); // -Infinity
// console.log(typeof -Infinity);
// console.log(typeof NaN); // number

const text1 = "Hello";
const text2 = "World";
const combinedText = "Combined Text: " + text1 + " " + text2;

console.log(combinedText);

console.log(`Combined Text using Template Literals: ${text1} ${text2}`);
console.log("Combined Text using Template Literals: ${text1} ${text2}");

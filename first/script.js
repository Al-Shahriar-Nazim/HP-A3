// problem - 01 :Create a variable called carName, assign the value Volvo to it.
let carName = "Volvo";

// problem -02 :On one single line, declare three variables with the following names and values:
let name = "Shahriar";
let age = 22;
let profession = "Web Developer";

/* problem -03 :Use the correct assignment operator that will 
result in x being 50(same as x = x * y). */
let x = 10;
let y = 5;
x = x * y;
console.log(x)

// problem -04 :Use comments to describe the correct data type of the following variables:

let number = 5;  //number
let names = "shahriar" //string

const per = {
    firstName: "John",
    lastName: "Doe"
};  //object

// problem -05 :Execute the function named myFunction.
function myFunction() {
    alert("Hello World!");
}
myFunction()

/* problem -06 : Create an object called person with name = John, age = 50, Then,
   access the object to alert("John is 50").*/
const person = {
    name: "John",
    age: 50
}
alert(person.name + " is " + person.age)

// problem -07 : The <button> element should do something when someone clicks on it. Try to fix it!
function myfun() {
    alert("what are you doing")
}

// problem -08 :
// 1. Alert the number of items in an array, using the correct Array property: 

const cars = ["Volvo", "Jeep", "Mercedes"];
console.log(cars.length)

//2. Change the first item of Brand to "Ford".
const Brand = ["Volvo", "Jeep", "Mercedes"];
Brand[0] = "Ford";
console.log(Brand)


// problem -09 : 
//1. Use the correct Math method to create a random number.
let randomNum = Math.random()
// 2. Use the correct Math method to return the largest number of 10 and 20.
let largestNum = Math.max(20, 30)
// 3. Use the correct Math method to get the square root of 9.
let squreRoot = Math.sqrt(9)

// problem - 10 : 
//1. Choose the correct comparison operator to alert true, when x is greater than y. 
x = 10;
y = 5;
if (x > y) {
    alert(true)
}

// 2. Choose the correct conditional (ternary) operator to alert "Too young" if age is less than 18, otherwise alert "Old enough".
let ages = 22;
ages < 18 ? alert("Too young") : alert("old enough")

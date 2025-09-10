// problem -01 : Write a function to convert Celsius to Fahrenheit. The function should take a single argument, which is the temperature in Celsius.
function celsiusToFahrenheit(celsius) {
    let formula = (celsius * 9 / 5) + 32
    return formula;
}

console.log(celsiusToFahrenheit(0)); // 32
console.log(celsiusToFahrenheit(25)); // 77

// problem -02 : Write a function to check if a number is even. The function should take a single argument, which is the number to check.
function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(4)); // true
console.log(isEven(7)); // false

//problem - 03 : Write a function to sum two numbers. The function should take two arguments, which are the numbers to sum.
function sumTwoNumbers(num1, num2) {
    total = num1 + num2;
    return total;
}
console.log(sumTwoNumbers(3, 4))
console.log(sumTwoNumbers(10, 20))

// problem - 04 : Write a function to find the smallest number in an array. The function should take a single argument, which is the array to search.
function findSmallestNum(arr) {
    return Math.min(...arr);
}

console.log(findSmallestNum([3, 5, 1, 9])); // 1
console.log(findSmallestNum([-1, -5, 0, 10])); // -5

// problem - 05 : Write a function to count the number of vowels in a string. The function should take a single argument, which is the string to search.
/*  
function countVowels(str) {
  let vowels = 'aeiouAEIOU';
  return ...;
}

console.log(countVowels("hello world")); // 3
console.log(countVowels("Javascript")); // 3
*/

// problem -06 : Write a function to get the first element of an array. The function should take a single argument, which is the array.
function getFirstElement(arr) {
    return arr[0];
}

console.log(getFirstElement([1, 2, 3])); // 1
console.log(getFirstElement(["a", "b", "c"])); // "a"

//problem -07 : Write a function to check if an array is empty. The function should take a single argument, which is the array.
function isArrayEmpty(arr) {
    return arr.length === 0;
}

console.log(isArrayEmpty([])); // true
console.log(isArrayEmpty([1, 2, 3])); // false

//problem -08 : Write a function to return the factorial of a number. The function should take a single argument, which is the number.
function factorialize(num) {
    if (num === 0 || num === 1) return 1;
    return num * factorialize(num - 1)
}

console.log(factorialize(5)); // 120
console.log(factorialize(7)); // 5040

//problem -09 : Write a function to reverse a string. The function should take a single argument, which is the string to reverse.
function reverseString(str) {
    return str.split('').reverse().join('')
}

console.log(reverseString("hello")); // "olleh"
console.log(reverseString("world")); // "dlrow"

// problem - 10 : Write a function to convert a string to lowercase. The function should take a single argument, which is the string to convert.
function toLowerCase(str) {
    return str.toLowerCase();
}

console.log(toLowerCase("HELLO WORLD")); // "hello world"
console.log(toLowerCase("JavaScript")); // "javascript"

// problem - 11 : Write a function to find the length of a string. The function should take a single argument, which is the string.
function stringLength(str) {
    return str.length;
}

console.log(stringLength("hello")); // 5
console.log(stringLength("world")); // 5

// problem - 12 : Write a function to merge two arrays. The function should take two arguments, which are the arrays to merge.
function mergeArrays(arr1, arr2) {
    return arr1.concat(arr2);
}

console.log(mergeArrays([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]
console.log(mergeArrays(["a", "b"], ["c", "d"])); // ["a", "b", "c", "d"]

// problem - 13 : Write a function to get the last element of an array. The function should take a single argument, which is the array.
function getLastElement(arr) {
    return arr[arr.length - 1];
}

console.log(getLastElement([1, 2, 3])); // 3
console.log(getLastElement(["a", "b", "c"])); // "c"

// problem - 14 : Write a function to get the first character of a string. The function should take a single argument, which is the string.
function getFirstCharacter(str) {
    return str.charAt(0)
}

console.log(getFirstCharacter("hello")); // "h"
console.log(getFirstCharacter("world")); // "w"

//problem - 15 : Write a function to find the sum of all elements in an array. The function should take a single argument, which is the array.
function sumArray(arr) {
    return arr.reduce((acc, curr) => acc + curr, 0)
}

console.log(sumArray([1, 2, 3, 4])); // 10
console.log(sumArray([-1, -2, -3, -4])); // -10
console.log(sumArray([1.5, 2.5, 3.5])); // 7.5

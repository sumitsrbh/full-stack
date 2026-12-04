/*1. Problem statement
Given a non-negative integer, calculate the sum of all its digits.

Input:
const num = 5274


Expected output:
18

*/

function sumOfDigits(num) {
  // Your implementation
  
  if (num / 10 === 0) return 0
  let sum = (num % 10) + sumOfDigits(Math.floor(num / 10))
  return sum
}

console.log(sumOfDigits(5274)) // 18
console.log(sumOfDigits(123)) // 6
console.log(sumOfDigits(9)) // 9
console.log(sumOfDigits(0)) // 0

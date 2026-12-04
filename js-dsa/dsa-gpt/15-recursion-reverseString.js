console.log(reverseString('world')) // "dlrow"
console.log(reverseString('abc')) // "cba"
console.log(reverseString('a')) // "a"
console.log(reverseString('')) // ""

function reverseString(str) {
  // Your implementation
  if (str.length === 0) return ''
  return reverseString(str.slice(1)) + str[0]
}

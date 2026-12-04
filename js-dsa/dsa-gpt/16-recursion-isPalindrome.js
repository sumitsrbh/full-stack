// Problem statement
// Given a string, determine whether it is a palindrome using recursion.

// A palindrome reads the same forward and backward.

function isPalindrome(str) {
  if (str.length <= 1) return true
  if (str[0] !== str[str.length - 1]) return false
  return isPalindrome(str.slice(1, -1))
}

console.log(isPalindrome('racecar'))
console.log(isPalindrome('car'))
console.log(isPalindrome('ship'))

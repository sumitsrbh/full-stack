function factorial(n) {
  // Your implementation
  if (n === 0) return 1
  return n * factorial(n - 1)
}

console.log(factorial(4)) // 24
console.log(factorial(3)) // 6
console.log(factorial(1)) // 1
console.log(factorial(0)) // 1

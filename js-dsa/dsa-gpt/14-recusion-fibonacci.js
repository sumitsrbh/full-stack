// Given a non-negative integer n, return the nth Fibonacci number.

function fibonacci(n) {
  // Your implementation
  if (n === 0) return 0
  if (n === 1) return 1
  const fib = fibonacci(n - 1) + fibonacci(n - 2)
  return fib
}

console.log(fibonacci(0)) // 0
console.log(fibonacci(1)) // 1
console.log(fibonacci(5)) // 5
console.log(fibonacci(7)) // 13

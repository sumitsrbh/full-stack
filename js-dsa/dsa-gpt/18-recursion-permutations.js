// Now implement Problem #18
// Generate All Permutations — Recursion + Backtracking

// Suggested function signature:

function permutations(
  str,
  current = [],
  used = Array(str.length).fill(false),
  result = [],
) {
  if (current.length === str.length) {
    result.push(current.join(''))
    return
  }
  for (let i = 0; i < str.length; i++) {
    if (used[i]) continue

    current.push(str[i])
    used[i] = true
    permutations(str, current, used, result)
    current.pop()
    used[i] = false
  }
  return result
}

console.log(permutations('abcd'))

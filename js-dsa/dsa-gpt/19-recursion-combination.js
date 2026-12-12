function combinations(nums, k, startIndex = 0, current = [], result = []) {
  if (current.length === k) {
    result.push([...current])
    return result
  }
  for (let i = startIndex; i < nums.length; i++) {
    current.push(nums[i])
    combinations(nums, k, i + 1, current, result)
    current.pop()
  }
  return result
}

console.log(combinations([1, 2, 3, 4, 5, 6], 3))

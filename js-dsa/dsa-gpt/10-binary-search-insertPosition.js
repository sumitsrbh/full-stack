/*
Given a sorted array of distinct integers, find the index where the target exists. If it doesn't exist, return the index where it should be inserted to maintain sorted order.
*/

const nums = [1, 3, 5, 6]

// Expected results:
console.log(searchInsert(nums, 5)) // 2
console.log(searchInsert(nums, 2)) // 1
console.log(searchInsert(nums, 7)) // 4
console.log(searchInsert(nums, 0)) // 0

function findMid(left, right) {
  return Math.floor((left + right) / 2)
}

function searchInsert(nums, target) {
  // Your implementation
  let left = 0
  let right = nums.length - 1
  while (left <= right) {
    const mid = findMid(left, right)
    if (nums[mid] === target) {
      return mid
    }
    if (nums[mid] < target) left = mid + 1
    if (nums[mid] > target) right = mid - 1
  }
  return left
}

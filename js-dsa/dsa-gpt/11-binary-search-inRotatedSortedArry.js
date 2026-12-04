/*A sorted array has been rotated at an unknown pivot.

For example:
const nums = [4, 5, 6, 7, 0, 1, 2]


The original sorted array was:
[0, 1, 2, 4, 5, 6, 7]


Your task is to find the index of a target value.
*/
const { findMid } = require('./utilityFn')

const nums = [4, 5, 6, 7, 0, 1, 2]
const arr = [6, 7, 0, 1, 2, 4, 5]
const target = 6

console.log(search(nums, 0)) // 4
console.log(search(nums, 3)) // -1
console.log(search(nums, 6)) // 2
console.log(search(arr, 6)) // 0

function search(arr, target) {
  // Your implementation
  let left = 0
  let right = arr.length - 1
  while (left <= right) {
    let mid = findMid(left, right)
    if (arr[mid] === target) return mid
    if (arr[mid] >= arr[left]) {
      if (arr[left] <= target && target <= arr[mid]) {
        right = mid - 1
      } else {
        left = mid + 1
      }
    } else if (arr[mid] < arr[right]) {
      if (arr[mid] <= target && target <= arr[right]) {
        left = mid + 1
      } else {
        right = mid - 1
      }
    }
  }
  return -1
}

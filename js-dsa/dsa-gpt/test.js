const arr = [1, 4, 6, [7, 8, [11, 12, 13]], 14]

function flattenArr(inputArry) {
  let flatArr = []
  for (let i = 0; i < inputArry.length; i++) {
    const item = inputArry[i]
    if (Array.isArray(item)) {
      flatArr.push(...flattenArr(item))
    } else {
      flatArr.push(item)
    }
  }
  return flatArr
}

console.log(flattenArr(arr))

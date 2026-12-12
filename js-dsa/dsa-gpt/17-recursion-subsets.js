function possibleSubset(str, index = 0, subset = '', result = []) {
  if (index === str.length) {
    result.push(subset)
    return result
  }
  //   console.log('Index:', index, 'subset include:', subset)
  possibleSubset(str, index + 1, subset + str[index], result)
  //   console.log('Index:', index, 'subset exclude:', subset)
  possibleSubset(str, index + 1, subset, result)
  return result
}

console.log(possibleSubset('abc'))
console.log(possibleSubset('abcd'))
console.log(possibleSubset('12345'))



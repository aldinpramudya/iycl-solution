function ArrayRotation(arr) { 
  let firstIndex = arr[0]
  let part1 = arr.slice(firstIndex);
  let part2 = arr.slice(0, firstIndex);
  let resultArray = part1.concat(part2);
  let result = resultArray.join("");
  console.log(result)
}
   

ArrayRotation([3,2,1,6])
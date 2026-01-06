
function mergeSort(arr) {
  if (arr.length <= 1) return arr.slice();

  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);

  const sortedLeft = mergeSort(left);
  const sortedRight = mergeSort(right);

  return merge(sortedLeft, sortedRight);
}

function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  while (i < left.length) {
    result.push(left[i]);
    i++;
  }
  while (j < right.length) {
    result.push(right[j]);
    j++;
  }

  return result;
}

console.log("mergeSort of Empty Set:", mergeSort([])); 
console.log("mergeSort of single Element:", mergeSort([73]));
console.log("mergeSort of ([5,2,9,1,5,6]):", mergeSort([5,2,9,1,5,6]));
console.log("mergeSort of ([3,-1,0,-7,2]):", mergeSort([3,-1,0,-7,2])); 
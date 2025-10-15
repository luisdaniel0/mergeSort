function mergeSort(arr) {
  // Base case: an empty array or single-element array is already sorted
  if (arr.length < 2) {
    return arr;
  }

  // Find middle index to split array into left and right halves
  const mid = Math.floor(arr.length / 2); // rounds down

  // Slice the array into left and right
  const leftArr = arr.slice(0, mid); // elements from 0 to mid-1
  const rightArr = arr.slice(mid); // elements from mid to end

  // Recursively sort both halves, then merge them into a single sorted array
  return merge(mergeSort(leftArr), mergeSort(rightArr));
}

function merge(leftArr, rightArr) {
  const sortedArr = []; // this will store the merged sorted elements
  let i = 0; // pointer for leftArr
  let j = 0; // pointer for rightArr

  // Compare elements from leftArr and rightArr, add the smaller to sortedArr
  while (i < leftArr.length && j < rightArr.length) {
    if (leftArr[i] <= rightArr[j]) {
      sortedArr.push(leftArr[i]);
      i++;
    } else {
      sortedArr.push(rightArr[j]);
      j++;
    }
  }

  // At this point, one of the arrays may still have remaining elements
  // Append them to the end of sortedArr (they are already sorted)
  while (i < leftArr.length) {
    sortedArr.push(leftArr[i]);
    i++;
  }
  while (j < rightArr.length) {
    sortedArr.push(rightArr[j]);
    j++;
  }

  /* Detailed comment about the return:
     We return a new array `sortedArr` which contains:
     - all the elements that have been merged in order,
     - plus any leftover elements from leftArr or rightArr.
     This ensures all elements are included in sorted order.
     Using the spread operator [...arr] creates a new array with the elements copied in order.
  */
  return sortedArr;
}

console.log(mergeSort([4, 5, 1, 6, 3])); // Output: [1, 3, 4, 5, 6]

// Time Complexity: O(n log n)
// Space Complexity: O(n) due to temporary arrays during merge

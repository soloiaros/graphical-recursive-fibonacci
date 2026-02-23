export default function mergeSort(array) {
  if (!Array.isArray(array)) return undefined;
  if (array.length === 1 || array.length === 0) {
    return array;
  }

  const leftPart = mergeSort(array.slice(0, Math.floor(array.length / 2)));
  const rightPart = mergeSort(array.slice(Math.floor(array.length / 2)));
  if (!leftPart || !rightPart) return undefined;

  const sortedArray = [];
  while (true) {
    if (leftPart.length === 0 && rightPart.length === 0) break;
    else if (leftPart.length === 0) sortedArray.unshift(rightPart.pop());
    else if (rightPart.length === 0) sortedArray.unshift(leftPart.pop());
    else {
      const popped = leftPart.at(-1) > rightPart.at(-1) ? leftPart.pop() : rightPart.pop();
      sortedArray.unshift(popped)
    }
  }
  
  return sortedArray;
}
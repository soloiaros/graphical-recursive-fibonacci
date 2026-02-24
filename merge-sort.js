export default function mergeSort(array) {
  if (!Array.isArray(array)) return undefined;
  if (array.length === 1 || array.length === 0) {
    return array;
  }

  const leftPart = mergeSort(array.slice(0, Math.floor(array.length / 2)));
  const rightPart = mergeSort(array.slice(Math.floor(array.length / 2)));
  if (!leftPart || !rightPart) return undefined;

  const sortedArray = [];
  let [pointerA, pointerB] = [0, 0]
  while (true) {
    if (pointerA >= leftPart.length && pointerB >= rightPart.length) break;
    else if (pointerA >= leftPart.length) {
      sortedArray.push(rightPart.at(pointerB));
      pointerB += 1;
    }
    else if (pointerB >= rightPart.length) {
      sortedArray.push(leftPart.at(pointerA));
      pointerA += 1;
    }
    else {
      if (leftPart.at(pointerA) < rightPart.at(pointerB)) {
        sortedArray.push(leftPart.at(pointerA));
        pointerA += 1;
      } else {
        sortedArray.push(rightPart.at(pointerB));
        pointerB += 1;
      }
    }
  }
  
  return sortedArray;
}
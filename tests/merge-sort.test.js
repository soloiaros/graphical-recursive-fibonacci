import mergeSort from "../merge-sort.js";

describe('Test the recursive merge function', () => {

  it('Function defined', () => {
    expect(mergeSort).toBeDefined();
  });

  it('Produces expected results - ex.1', () => {
    expect(mergeSort([9, 8, 7, 6, 5])).toStrictEqual([5, 6, 7, 8, 9]);
  });

  it('Produces expected results - ex.2', () => {
    expect(mergeSort([1, 6, 3, 9])).toStrictEqual([1, 3, 6, 9]);
  });

  it('Takes empty arrays', () => {
    expect(mergeSort([])).toStrictEqual([]);
  });

  it('Takes one-integer arrays', () => {
    expect(mergeSort([1])).toStrictEqual([1]);
  });

  it('Fails on non-array input', () => {
    expect(mergeSort(1)).toBeUndefined();
  });

  it('Sorts arrays with repeating values', () => {
    expect(mergeSort([5, 5, 2, 5, 4, 9])).toStrictEqual([2, 4, 5, 5, 5, 9]);
  })

})
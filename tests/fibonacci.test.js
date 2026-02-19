import { generateFibonacci } from "../fibonacci.js";

describe('Test function execution', () => {

  it('Function defined', () => {
    expect(generateFibonacci).toBeDefined();
  });

  it('Can take 1 as an input', () => {
    expect(generateFibonacci(1)).toStrictEqual([0]);
  });

  it('Can take 0 as an input', () => {
    expect(generateFibonacci(0)).toStrictEqual([]);
  });

  it('Returns undefined on non-numeric input', () => {
    expect(generateFibonacci('hi')).toBeUndefined();
  });

  it('Returns undefined on negative integer input', () => {
    expect(generateFibonacci(-9)).toBeUndefined();
  });

  it('Returns undefined on NaN input', () => {
    expect(generateFibonacci(NaN)).toBeUndefined();
  });

  it('Returns undefined on non-integers', () => {
    expect(generateFibonacci(5.555)).toBeUndefined();
  });

  it('Returns correct sequence - ex.1', () => {
    expect(generateFibonacci(3)).toStrictEqual([0, 1, 1]);
  });

  it('Returns correct sequence - ex.2', () => {
    expect(generateFibonacci(5)).toStrictEqual([0, 1, 1, 2, 3]);
  });

  it('Returns correct sequence - ex.3', () => {
    expect(generateFibonacci(10)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
  });

})
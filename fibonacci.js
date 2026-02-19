export function generateFibonacci(n) {
  if (n === 2) {
    return [0, 1]
  }
  let prevNumbers = generateFibonacci(n - 1);
  prevNumbers.push(prevNumbers.at(-2) + prevNumbers.at(-1));
  return prevNumbers;
}
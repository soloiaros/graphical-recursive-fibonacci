export default function generateFibonacci(n) {
  if (!(typeof n === 'number' && n % 1 === 0 && n >= 0)) {
    return undefined;
  }
  if (n === 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  if (n === 2) {
    return [0, 1];
  }
  let prevNumbers = generateFibonacci(n - 1);
  prevNumbers.push(prevNumbers.at(-2) + prevNumbers.at(-1));
  return prevNumbers;
}
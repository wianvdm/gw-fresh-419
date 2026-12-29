export function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') throw new TypeError('add takes two numbers');
  return a + b;
}

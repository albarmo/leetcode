/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  const INT_MIN = -(2 ** 31);
  const INT_MAX = 2 ** 31 - 1;

  let str = x.toString();
  const isNegative = x < 0;

  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    if (str[i] === "-") continue;
    reversed += str[i];
  }
  const result = isNegative ? -parseInt(reversed) : parseInt(reversed);
  const isOutOfBounds = result < INT_MIN || result > INT_MAX;

  return isOutOfBounds ? 0 : result;
};

console.log(reverse(123));
console.log(reverse(-123));
console.log(reverse(120));
console.log(reverse(1534236469));

// Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.

// Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

// Example 1:

// Input: x = 123
// Output: 321
// Example 2:

// Input: x = -123
// Output: -321
// Example 3:

// Input: x = 120
// Output: 21

// Constraints:

// -231 <= x <= 231 - 1

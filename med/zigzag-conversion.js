/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function (s, numRows) {
  if (numRows === 1) return s;

  const columns = [];

    for ( let i = 0; i < s.length; i += 2 * numRows - 2 ) {
      console.log(s[i])
    // for (let j = 0; j < numRows && i + j < s.length; j++) {
    //   columns[j] = (columns[j] || "") + s[i + j];
    // }
   
    // for (
    //   let j = numRows - 2;
    //   j >= 1 && i + (2 * numRows - 2 - j) < s.length;
    //   j--
    // ) {
    //   columns[j] = (columns[j] || "") + s[i + (2 * numRows - 2 - j)];
    // }
  }

  console.log(columns);

  let result = "";
  for (let j = 0; j < numRows; j++) {
    if (columns[j]) {
      result += columns[j];
    }
  }

  return columns;
};

// [
// ['P', '', 'A', '', 'H', '', 'N'],
// ['A','P','L','S','I','I','G'],
// ['Y','','I','','R','','']
// ]

console.log(convert("PAYPALISHIRING", 3)); // PAHNAPLSIIGYIR
// console.log(convert("PAYPALISHIRING", 4)); // PINALSIGYAHRPI
// console.log(convert("A", 2));

// The string "PAYPALISHIRING" is written
// in a zigzag pattern on a given number of rows like this:
// (you may want to display this pattern in a fixed font for better legibility)

// P   A   H   N
// A P L S I I G
// Y   I   R
// And then read line by line: "PAHNAPLSIIGYIR"

// Write the code that will take a string and make this conversion given a number of rows:

// string convert(string s, int numRows);

// Example 1:

// Input: s = "PAYPALISHIRING", numRows = 3
// Output: "PAHNAPLSIIGYIR"
// Example 2:

// Input: s = "PAYPALISHIRING", numRows = 4
// Output: "PINALSIGYAHRPI"
// Explanation:
// P     I    N
// A   L S  I G
// Y A   H R
// P     I
// Example 3:

// Input: s = "A", numRows = 1
// Output: "A"

// Constraints:

// 1 <= s.length <= 1000
// s consists of English letters (lower-case and upper-case), ',' and '.'.
// 1 <= numRows <= 1000

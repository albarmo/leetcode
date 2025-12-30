function lengthOfLongestSubstring(s) {
  if (!s || s.length === 0) return 0;
  let temp = [];

  for (let i = 0; i < s.length; i++) {
    let newString = "";

    for (let j = i; j < s.length; j++) {
      if (newString.includes(s[j])) break;
      newString += s[j];
    }

    temp.push(newString.length);
  }

  return Math.max(...temp);
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbbb")); // 1
console.log(lengthOfLongestSubstring("pwwkew")); // 3
console.log(lengthOfLongestSubstring("")); // 0
console.log(lengthOfLongestSubstring(" ")); // 0
console.log(lengthOfLongestSubstring("dvdf")); // 3

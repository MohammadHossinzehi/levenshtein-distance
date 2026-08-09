/**
 * Levenshtein Distance Calculator
 * Multiple algorithm implementations for edit distance computation
 */

/**
 * Wagner-Fischer iterative algorithm (DP tabulation)
 * Most efficient for production use
 * Time: O(mn), Space: O(mn)
 */
function levenshteinWagnerFischer(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  
  if (m === 0) return n;
  if (n === 0) return m;
  
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],      // deletion
          dp[i][j - 1],      // insertion
          dp[i - 1][j - 1]   // substitution
        );
      }
    }
  }
  
  return { distance: dp[m][n], matrix: dp };
}

/**
 * Space-optimized variant using two rows
 * Reduces space to O(min(m,n))
 * Time: O(mn), Space: O(min(m,n))
 */
function levenshteinOptimized(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  
  if (m === 0) return n;
  if (n === 0) return m;
  
  let prev = Array(n + 1).fill(0);
  let curr = Array(n + 1).fill(0);
  
  for (let j = 0; j <= n; j++) prev[j] = j;
  
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        curr[j] = prev[j - 1];
      } else {
        curr[j] = 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
      }
    }
    [prev, curr] = [curr, prev];
  }
  
  return prev[n];
}

/**
 * Recursive approach with memoization
 * Easier to understand but slower than iterative
 * Time: O(mn), Space: O(mn)
 */
function levenshteinMemo(str1, str2) {
  const memo = {};
  
  function helper(i, j) {
    if (i === 0) return j;
    if (j === 0) return i;
    
    const key = `${i},${j}`;
    if (key in memo) return memo[key];
    
    let cost = 0;
    if (str1[i - 1] !== str2[j - 1]) cost = 1;
    
    memo[key] = Math.min(
      helper(i - 1, j) + 1,      // deletion
      helper(i, j - 1) + 1,      // insertion
      helper(i - 1, j - 1) + cost // substitution
    );
    
    return memo[key];
  }
  
  return helper(str1.length, str2.length);
}

/**
 * Damerau-Levenshtein (allows transposition)
 * Time: O(mn), Space: O(mn)
 */
function damerauLevenshtein(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  
  if (m === 0) return n;
  if (n === 0) return m;
  
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,      // deletion
        dp[i][j - 1] + 1,      // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
      
      // transposition
      if (i > 1 && j > 1 &&
          str1[i - 1] === str2[j - 2] &&
          str1[i - 2] === str2[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  
  return dp[m][n];
}

/**
 * Compute alignment (backtracking through DP matrix)
 */
function getAlignment(str1, str2, matrix) {
  const m = str1.length;
  const n = str2.length;
  let i = m, j = n;
  const align1 = [], align2 = [];
  
  while (i > 0 || j > 0) {
    if (i === 0) {
      align1.push('-');
      align2.push(str2[--j]);
    } else if (j === 0) {
      align1.push(str1[--i]);
      align2.push('-');
    } else if (str1[i - 1] === str2[j - 1]) {
      align1.push(str1[--i]);
      align2.push(str2[--j]);
    } else {
      const min = Math.min(matrix[i - 1][j], matrix[i][j - 1], matrix[i - 1][j - 1]);
      if (matrix[i - 1][j - 1] === min) {
        align1.push(str1[--i]);
        align2.push(str2[--j]);
      } else if (matrix[i - 1][j] === min) {
        align1.push(str1[--i]);
        align2.push('-');
      } else {
        align1.push('-');
        align2.push(str2[--j]);
      }
    }
  }
  
  return {
    alignment1: align1.reverse().join(''),
    alignment2: align2.reverse().join('')
  };
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    levenshtein: levenshteinWagnerFischer,
    levenshteinOptimized,
    levenshteinMemo,
    damerauLevenshtein,
    getAlignment
  };
}

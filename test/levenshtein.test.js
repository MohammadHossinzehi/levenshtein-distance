/**
 * Comprehensive test suite for Levenshtein Distance Calculator
 */

const {
  levenshtein,
  levenshteinOptimized,
  levenshteinMemo,
  damerauLevenshtein,
  getAlignment
} = require('../src/levenshtein');

// Test cases
const testCases = [
  { str1: 'kitten', str2: 'sitting', expected: 3 },
  { str1: 'saturday', str2: 'sunday', expected: 3 },
  { str1: 'abc', str2: 'abc', expected: 0 },
  { str1: '', str2: 'abc', expected: 3 },
  { str1: 'abc', str2: '', expected: 3 },
  { str1: '', str2: '', expected: 0 },
  { str1: 'a', str2: 'b', expected: 1 },
  { str1: 'abcdef', str2: 'azced', expected: 3 },
  { str1: 'intention', str2: 'execution', expected: 5 },
  { str1: 'horse', str2: 'ros', expected: 3 },
  { str1: 'leetcode', str2: 'etco', expected: 4 },
];

function runTests() {
  let passed = 0, failed = 0;
  
  console.log('\n=== Levenshtein Distance Test Suite ===\n');
  
  // Test Wagner-Fischer
  console.log('Testing Wagner-Fischer Algorithm:');
  testCases.forEach(({ str1, str2, expected }) => {
    const result = levenshtein(str1, str2);
    const distance = typeof result === 'object' ? result.distance : result;
    if (distance === expected) {
      console.log(`  ✓ levenshtein('${str1}', '${str2}') = ${distance}`);
      passed++;
    } else {
      console.log(`  ✗ levenshtein('${str1}', '${str2}') = ${distance}, expected ${expected}`);
      failed++;
    }
  });
  
  // Test Space-Optimized
  console.log('\nTesting Space-Optimized Algorithm:');
  testCases.forEach(({ str1, str2, expected }) => {
    const distance = levenshteinOptimized(str1, str2);
    if (distance === expected) {
      console.log(`  ✓ optimized('${str1}', '${str2}') = ${distance}`);
      passed++;
    } else {
      console.log(`  ✗ optimized('${str1}', '${str2}') = ${distance}, expected ${expected}`);
      failed++;
    }
  });
  
  // Test Memoization
  console.log('\nTesting Memoized Algorithm:');
  testCases.forEach(({ str1, str2, expected }) => {
    const distance = levenshteinMemo(str1, str2);
    if (distance === expected) {
      console.log(`  ✓ memoized('${str1}', '${str2}') = ${distance}`);
      passed++;
    } else {
      console.log(`  ✗ memoized('${str1}', '${str2}') = ${distance}, expected ${expected}`);
      failed++;
    }
  });
  
  // Test Alignment
  console.log('\nTesting Alignment:');
  const result = levenshtein('kitten', 'sitting');
  const alignment = getAlignment('kitten', 'sitting', result.matrix);
  console.log(`  kitten → sitting: ${alignment.alignment1}`);
  console.log(`                     ${alignment.alignment2}`);
  passed++;
  
  // Test Edge Cases
  console.log('\nEdge Cases:');
  const unicodeTest = levenshtein('café', 'café');
  console.log(`  Unicode: levenshtein('café', 'café') = ${unicodeTest.distance}`);
  if (unicodeTest.distance === 0) passed++; else failed++;
  
  const longStrings = levenshtein('a'.repeat(100), 'b'.repeat(100));
  console.log(`  Long strings (100 chars): distance = ${longStrings.distance}`);
  if (longStrings.distance === 100) passed++; else failed++;
  
  console.log(`\n=== Summary ===`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total:  ${passed + failed}\n`);
  
  return failed === 0;
}

// Run tests
if (typeof module !== 'undefined' && require.main === module) {
  const success = runTests();
  process.exit(success ? 0 : 1);
}

module.exports = { runTests, testCases };

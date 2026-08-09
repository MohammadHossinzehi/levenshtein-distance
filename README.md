# Levenshtein Distance Calculator

Fast, efficient edit distance calculator with interactive visualization and multiple algorithm implementations.

## Features

- **Multiple Algorithms**: Wagner-Fischer dynamic programming, recursive with memoization, and optimized space-efficient variants
- **Interactive Visualization**: Real-time edit distance matrix display with step-by-step alignment reconstruction
- **High Performance**: Optimized implementations with O(mn) time complexity and multiple space optimization options
- **Web UI**: Browser-based interface for testing and exploring Levenshtein distance with visual feedback
- **Comprehensive Testing**: Full test suite with edge cases, performance benchmarks, and validation

## What is Levenshtein Distance?

The Levenshtein distance is the minimum number of single-character edits (insertions, deletions, substitutions) required to transform one string into another. It's fundamental to spell-checking, fuzzy matching, DNA sequence alignment, and approximate string searching.

Examples:
- `kitten` → `sitting`: 3 (substitute k>s, e>i, insert g)
- `saturday` → `sunday`: 3 (delete a, delete r, delete t)
- `abc` → `abc`: 0 (already equal)

## Installation

```bash
npm install
```

## Usage

### Basic CLI

```bash
node src/cli.js kitten sitting
# Output: Levenshtein distance: 3
```

### Programmatic

```javascript
const { levenshtein } = require('./src/levenshtein');

const distance = levenshtein('kitten', 'sitting');
console.log(distance); // 3
```

### Web Visualization

```bash
npm run dev
# Open http://localhost:3000
```

## Algorithm Implementations

### 1. Wagner-Fischer (Iterative DP)
Classic tabulation approach, most efficient for production use.
- Time: O(mn), Space: O(mn)

### 2. Recursive with Memoization
Top-down approach with caching for educational purposes.
- Time: O(mn), Space: O(mn)

### 3. Space-Optimized (Two-Row)
Reduces space to O(min(m,n)) by tracking only current and previous rows.
- Time: O(mn), Space: O(min(m,n))

### 4. Damerau-Levenshtein (Optional Transposition)
Extends base distance to allow character transposition as a single operation.
- Time: O(mn), Space: O(mn)

## Running Tests

```bash
npm test
# Runs full test suite including edge cases and performance benchmarks
```

## Performance Benchmarks

Included benchmark suite measures performance across:
- Short strings (< 10 chars)
- Medium strings (10-100 chars)
- Long strings (100+ chars)
- Unicode and special characters

Run with: `npm run benchmark`

## Design Decisions

1. **Multiple Implementations**: Different algorithms serve different use cases (speed vs. clarity vs. space).
2. **Web Visualization**: Interactive matrix display helps understand algorithm behavior and alignment reconstruction.
3. **Comprehensive Testing**: Edge cases (empty strings, unicode, identical strings) are thoroughly tested.
4. **No Dependencies**: Pure JavaScript for browser and Node.js compatibility with zero external dependencies.
5. **Modular Structure**: Separate modules for core algorithms, CLI interface, and web UI.

## Files

- `src/levenshtein.js` - Core algorithm implementations
- `src/cli.js` - Command-line interface
- `src/visualizer.js` - Interactive visualization logic
- `index.html` - Web UI
- `test/levenshtein.test.js` - Test suite
- `benchmark/benchmark.js` - Performance benchmarks

## License

MIT

## References

- Wagner-Fischer, "The String-to-String Correction Problem" (1974)
- Ukkonen, "Algorithms for Approximate String Matching" (1985)

# Repeating Decimals Library

A TypeScript library for handling numbers with repeating decimals using exact rational arithmetic.

## Features

- Exact representation of rational numbers as fractions
- Automatic detection and display of repeating decimal patterns
- Full arithmetic operations (addition, subtraction, multiplication, division)
- Parse repeating decimal notation: `0.(3)` = 1/3, `0.1(6)` = 1/6
- Interactive REPL for exploring and calculating with repeating decimals
- Uses BigInt for arbitrary precision

## Installation

```bash
npm install
npm run build
```

## REPL Usage

Start the interactive REPL:

```bash
npm run repl
```

### REPL Examples

```
> 1/3
1/3 = 0.(3) ≈ 0.3333333333333333

> 1/7
1/7 = 0.(142857) ≈ 0.14285714285714285

> 1/3 + 1/6
1/2 = 0.5 ≈ 0.5

> 0.(3)
1/3 = 0.(3) ≈ 0.3333333333333333

> 0.(9)
1 = 1 ≈ 1

> 0.1(6)
1/6 = 0.1(6) ≈ 0.16666666666666666

> x = 1/3
x = 1/3 = 0.(3)

> y = 1/6
y = 1/6 = 0.1(6)

> x + y
1/2 = 0.5 ≈ 0.5

> 2/3 * 3/4
1/2 = 0.5 ≈ 0.5

> vars
Variables:
  x = 1/3 = 0.(3)
  y = 1/6 = 0.1(6)
```

### REPL Commands

- `help` or `?` - Show help message
- `exit` or `quit` - Exit the REPL
- `vars` - Show all stored variables
- `clear` - Clear all variables

### Repeating Decimal Notation

- `0.(3)` means 0.333... (repeating 3)
- `0.(142857)` means 0.142857142857... (repeating 142857)
- `0.1(6)` means 0.1666... (1 then repeating 6)
- `0.58(3)` means 0.58333... (58 then repeating 3)

## Library Usage

```typescript
import { Fraction } from 'repeating-decimals';

// Create fractions
const third = new Fraction(1, 3);
const sixth = new Fraction(1, 6);

// Arithmetic
const sum = third.add(sixth);        // 1/2
const diff = third.subtract(sixth);  // 1/6
const prod = third.multiply(sixth);  // 1/18
const quot = third.divide(sixth);    // 2

// Display formats
third.toString();           // "1/3"
third.toRepeatingDecimal(); // "0.(3)"
third.toDecimalString(10);  // "0.3333333333..."
third.toNumber();           // 0.3333333333333333

// Parse from strings
Fraction.parse("1/3");      // 1/3
Fraction.parse("0.(3)");    // 1/3
Fraction.parse("0.1(6)");   // 1/6
Fraction.parse("0.25");     // 1/4
Fraction.parse("42");       // 42/1

// Parse from numbers
Fraction.fromNumber(0.25);  // 1/4
Fraction.fromNumber(1.5);   // 3/2

// Comparisons
third.equals(new Fraction(2, 6));     // true
third.lessThan(sixth);                // false
third.greaterThan(sixth);             // true
```

## API Reference

### Constructor

```typescript
new Fraction(numerator: number | bigint, denominator?: number | bigint)
```

Creates a new fraction, automatically simplified to lowest terms.

### Arithmetic Methods

- `add(other: Fraction): Fraction`
- `subtract(other: Fraction): Fraction`
- `multiply(other: Fraction): Fraction`
- `divide(other: Fraction): Fraction`
- `negate(): Fraction`
- `reciprocal(): Fraction`

### Comparison Methods

- `equals(other: Fraction): boolean`
- `lessThan(other: Fraction): boolean`
- `greaterThan(other: Fraction): boolean`
- `lessThanOrEqual(other: Fraction): boolean`
- `greaterThanOrEqual(other: Fraction): boolean`

### Display Methods

- `toString(): string` - Returns "numerator/denominator" or just the integer
- `toRepeatingDecimal(): string` - Returns repeating decimal notation like "0.(3)"
- `toDecimalString(maxDigits?: number): string` - Returns decimal string with "..." if truncated
- `toNumber(): number` - Converts to JavaScript number (may lose precision)

### Static Methods

- `Fraction.parse(str: string): Fraction` - Parse from fraction, decimal, or repeating decimal notation
- `Fraction.fromNumber(num: number): Fraction` - Convert JavaScript number to fraction

## How It Works

### Repeating Decimal Detection

The library uses long division to detect repeating patterns:

1. Track remainders during division
2. When a remainder repeats, we've found the cycle
3. Format as `integer.(repeating)` or `integer.nonrepeating(repeating)`

Example: 1/7 = 0.142857142857...
- Remainders: 1, 3, 2, 6, 4, 5, 1 (cycle detected)
- Result: `0.(142857)`

### Parsing Repeating Decimals

To convert `0.a(b)` to a fraction:
- Let x = 0.a(b)
- Multiply by appropriate power of 10
- Solve algebraically to get exact fraction

Example: 0.1(6)
- Let x = 0.1666...
- 10x = 1.666...
- 100x = 16.666...
- 100x - 10x = 15
- 90x = 15
- x = 15/90 = 1/6

## License

MIT

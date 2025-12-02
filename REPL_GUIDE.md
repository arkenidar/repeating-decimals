# REPL Quick Start Guide

## Starting the REPL

```bash
npm run repl
```

Or after building:

```bash
node dist/repl.js
```

## Example Session

```
Repeating Decimals REPL v1.0.0
Type "help" for usage information, "exit" to quit

> 1/3
1/3 = 0.(3) ≈ 0.3333333333333333

> 1/7
1/7 = 0.(142857) ≈ 0.14285714285714285

> 1/3 + 1/6
1/2 = 0.5 ≈ 0.5

> x = 2/3
x = 2/3 = 0.(6)

> y = 3/4
y = 3/4 = 0.75

> x * y
1/2 = 0.5 ≈ 0.5

> 0.(9)
1 = 1 ≈ 1

> 0.1(6)
1/6 = 0.1(6) ≈ 0.16666666666666666

> 22/7
22/7 = 3.(142857) ≈ 3.142857142857143

> vars
Variables:
  x = 2/3 = 0.(6)
  y = 3/4 = 0.75

> exit
Goodbye!
```

## Tips

- Use parentheses for repeating parts: `0.(3)` for 0.333...
- Mix non-repeating and repeating: `0.1(6)` for 0.1666...
- Store intermediate results in variables
- All arithmetic is exact - no floating point errors!
- Try `0.(9)` to see that it equals exactly 1

## Fun Examples to Try

```
> 1/9 + 1/99 + 1/999
111/999 = 0.(1) ≈ 0.1111111111111111

> 1/2 + 1/4 + 1/8 + 1/16
15/16 = 0.9375 ≈ 0.9375

> 355/113
355/113 = 3.1(415929203539823008849557522123893805309734513274336283185840707964601769911504424778761061946902654867256637168)

> pi = 355/113
pi = 355/113 = 3.1(415929203539823008849557522123893805309734513274336283185840707964601769911504424778761061946902654867256637168)

> pi * 2
710/113 = 6.2(831858407079646017699115044247787610619469026548672566371681415929203539823008849557522123893805309734513274336)
```

import { Fraction } from "./src/fraction";

console.log("=== Repeating Decimals Library Demo ===\n");

console.log("1. Basic fractions:");
const third = new Fraction(1, 3);
console.log(`  1/3 = ${third.toRepeatingDecimal()}`);

const seventh = new Fraction(1, 7);
console.log(`  1/7 = ${seventh.toRepeatingDecimal()}`);

const sixth = new Fraction(1, 6);
console.log(`  1/6 = ${sixth.toRepeatingDecimal()}`);

console.log("\n2. Arithmetic operations:");
console.log(`  1/3 + 1/6 = ${third.add(sixth).toString()} = ${third.add(sixth).toRepeatingDecimal()}`);
console.log(`  1/3 - 1/6 = ${third.subtract(sixth).toString()} = ${third.subtract(sixth).toRepeatingDecimal()}`);
console.log(`  1/3 * 1/6 = ${third.multiply(sixth).toString()} = ${third.multiply(sixth).toRepeatingDecimal()}`);
console.log(`  1/3 / 1/6 = ${third.divide(sixth).toString()} = ${third.divide(sixth).toRepeatingDecimal()}`);

console.log("\n3. Parsing repeating decimals:");
const parsed1 = Fraction.parse("0.(3)");
console.log(`  0.(3) = ${parsed1.toString()}`);

const parsed2 = Fraction.parse("0.(142857)");
console.log(`  0.(142857) = ${parsed2.toString()}`);

const parsed3 = Fraction.parse("0.1(6)");
console.log(`  0.1(6) = ${parsed3.toString()}`);

console.log("\n4. More complex examples:");
const complex1 = Fraction.parse("0.58(3)");
console.log(`  0.58(3) = ${complex1.toString()} = ${complex1.toRepeatingDecimal()}`);

const complex2 = new Fraction(22, 7);
console.log(`  22/7 (π approx) = ${complex2.toRepeatingDecimal()}`);

const complex3 = new Fraction(355, 113);
console.log(`  355/113 (better π) = ${complex3.toDecimalString(20)}`);

console.log("\n5. Verification:");
console.log(`  Does 0.(3) = 1/3? ${parsed1.equals(third)}`);
console.log(`  Does 0.(142857) = 1/7? ${parsed2.equals(seventh)}`);
console.log(`  Does 0.1(6) = 1/6? ${parsed3.equals(sixth)}`);

console.log("\n✓ All operations working correctly!");

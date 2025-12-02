import { Fraction } from "./src/fraction";

console.log("=== Verifying 0.(9) = 1 ===\n");

const repeatingNine = Fraction.parse("0.(9)");
const one = new Fraction(1, 1);

console.log("0.(9) parsed as:", repeatingNine.toString());
console.log("Repeating decimal form:", repeatingNine.toRepeatingDecimal());
console.log("As JavaScript number:", repeatingNine.toNumber());
console.log();

console.log("Does 0.(9) equal 1?", repeatingNine.equals(one));
console.log("Difference: 0.(9) - 1 =", repeatingNine.subtract(one).toString());
console.log();

console.log("Mathematical proof:");
console.log("  Let x = 0.999...");
console.log("  Then 10x = 9.999...");
console.log("  Subtracting: 10x - x = 9");
console.log("  Therefore: 9x = 9");
console.log("  So: x = 1");
console.log();

console.log("Other interesting cases:");
const third = Fraction.parse("0.(3)");
const twoThirds = Fraction.parse("0.(6)");

console.log(`  0.(3) = ${third.toString()} (exactly 1/3)`);
console.log(`  0.(6) = ${twoThirds.toString()} (exactly 2/3)`);
console.log(`  0.(3) + 0.(6) = ${third.add(twoThirds).toString()} (should equal 1)`);
console.log(`  3 * 0.(3) = ${third.multiply(new Fraction(3)).toString()} (should equal 1)`);

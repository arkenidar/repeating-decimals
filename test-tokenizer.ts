import { Fraction } from "./src/fraction";

const tests = ['0.(9)', '0.(3)', '0.1(6)', '1/3', '0.(142857)'];

console.log("Testing parsing:");
tests.forEach(t => {
  try {
    const f = Fraction.parse(t);
    console.log(`  ${t.padEnd(15)} = ${f.toString().padEnd(10)} = ${f.toRepeatingDecimal()}`);
  } catch(e) {
    console.log(`  ${t.padEnd(15)} ERROR: ${(e as Error).message}`);
  }
});

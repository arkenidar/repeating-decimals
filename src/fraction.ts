export class Fraction {
  readonly numerator: bigint;
  readonly denominator: bigint;

  constructor(numerator: number | bigint, denominator: number | bigint = 1) {
    if (denominator === 0 || denominator === 0n) {
      throw new Error("Denominator cannot be zero");
    }

    const num = BigInt(numerator);
    const den = BigInt(denominator);

    if (den < 0n) {
      this.numerator = -num;
      this.denominator = -den;
    } else {
      this.numerator = num;
      this.denominator = den;
    }

    const gcd = this.gcd(
      this.numerator < 0n ? -this.numerator : this.numerator,
      this.denominator
    );
    this.numerator = this.numerator / gcd;
    this.denominator = this.denominator / gcd;
  }

  private gcd(a: bigint, b: bigint): bigint {
    while (b !== 0n) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }

  private lcm(a: bigint, b: bigint): bigint {
    return (a * b) / this.gcd(a, b);
  }

  add(other: Fraction): Fraction {
    const lcm = this.lcm(this.denominator, other.denominator);
    const num1 = this.numerator * (lcm / this.denominator);
    const num2 = other.numerator * (lcm / other.denominator);
    return new Fraction(num1 + num2, lcm);
  }

  subtract(other: Fraction): Fraction {
    const lcm = this.lcm(this.denominator, other.denominator);
    const num1 = this.numerator * (lcm / this.denominator);
    const num2 = other.numerator * (lcm / other.denominator);
    return new Fraction(num1 - num2, lcm);
  }

  multiply(other: Fraction): Fraction {
    return new Fraction(
      this.numerator * other.numerator,
      this.denominator * other.denominator
    );
  }

  divide(other: Fraction): Fraction {
    if (other.numerator === 0n) {
      throw new Error("Division by zero");
    }
    return new Fraction(
      this.numerator * other.denominator,
      this.denominator * other.numerator
    );
  }

  negate(): Fraction {
    return new Fraction(-this.numerator, this.denominator);
  }

  reciprocal(): Fraction {
    if (this.numerator === 0n) {
      throw new Error("Cannot take reciprocal of zero");
    }
    return new Fraction(this.denominator, this.numerator);
  }

  equals(other: Fraction): boolean {
    return this.numerator === other.numerator && this.denominator === other.denominator;
  }

  lessThan(other: Fraction): boolean {
    return this.numerator * other.denominator < other.numerator * this.denominator;
  }

  greaterThan(other: Fraction): boolean {
    return this.numerator * other.denominator > other.numerator * this.denominator;
  }

  lessThanOrEqual(other: Fraction): boolean {
    return this.lessThan(other) || this.equals(other);
  }

  greaterThanOrEqual(other: Fraction): boolean {
    return this.greaterThan(other) || this.equals(other);
  }

  toString(): string {
    if (this.denominator === 1n) {
      return this.numerator.toString();
    }
    return `${this.numerator}/${this.denominator}`;
  }

  toNumber(): number {
    return Number(this.numerator) / Number(this.denominator);
  }

  toDecimalString(maxDigits: number = 50): string {
    const isNegative = this.numerator < 0n;
    const num = isNegative ? -this.numerator : this.numerator;
    const den = this.denominator;

    const integerPart = num / den;
    let remainder = num % den;

    if (remainder === 0n) {
      return (isNegative ? "-" : "") + integerPart.toString();
    }

    let result = (isNegative ? "-" : "") + integerPart.toString() + ".";
    let count = 0;

    while (remainder !== 0n && count < maxDigits) {
      remainder *= 10n;
      const digit = remainder / den;
      result += digit.toString();
      remainder = remainder % den;
      count++;
    }

    if (remainder !== 0n) {
      result += "...";
    }

    return result;
  }

  toRepeatingDecimal(): string {
    const isNegative = this.numerator < 0n;
    const num = isNegative ? -this.numerator : this.numerator;
    const den = this.denominator;

    const integerPart = num / den;
    let remainder = num % den;

    if (remainder === 0n) {
      return (isNegative ? "-" : "") + integerPart.toString();
    }

    const remainders = new Map<bigint, number>();
    const digits: string[] = [];
    let position = 0;

    while (remainder !== 0n && !remainders.has(remainder)) {
      remainders.set(remainder, position);
      remainder *= 10n;
      const digit = remainder / den;
      digits.push(digit.toString());
      remainder = remainder % den;
      position++;
    }

    let result = (isNegative ? "-" : "") + integerPart.toString();

    if (remainder === 0n) {
      return result + "." + digits.join("");
    }

    const repeatStart = remainders.get(remainder)!;
    const nonRepeating = digits.slice(0, repeatStart).join("");
    const repeating = digits.slice(repeatStart).join("");

    if (nonRepeating.length > 0) {
      result += "." + nonRepeating + "(" + repeating + ")";
    } else {
      result += ".(" + repeating + ")";
    }

    return result;
  }

  static parse(str: string): Fraction {
    str = str.trim();

    if (str.includes("/")) {
      const [num, den] = str.split("/").map(s => s.trim());
      return new Fraction(BigInt(num), BigInt(den));
    }

    const repeatMatch = str.match(/^(-)?(\d+)(?:\.(\d*)?\((\d+)\))?$/);
    if (repeatMatch) {
      const [, sign, intPart, nonRepPart = "", repPart] = repeatMatch;

      if (!repPart) {
        const decMatch = str.match(/^(-)?(\d+)\.(\d+)$/);
        if (decMatch) {
          const [, sign, intPart, decPart] = decMatch;
          const isNegative = sign === "-";
          const denominator = 10n ** BigInt(decPart.length);
          const numerator = BigInt(intPart + decPart) * (isNegative ? -1n : 1n);
          return new Fraction(numerator, denominator);
        }
        return new Fraction(BigInt(str));
      }

      const isNegative = sign === "-";
      const nonRepLen = nonRepPart.length;
      const repLen = repPart.length;

      const denominator = (10n ** BigInt(nonRepLen + repLen) - 10n ** BigInt(nonRepLen));
      const numeratorPart = BigInt(intPart + nonRepPart + repPart) - BigInt(intPart + (nonRepPart || "0"));

      const fraction = new Fraction(numeratorPart, denominator);
      const integerFraction = new Fraction(BigInt(intPart));
      const result = integerFraction.add(fraction);

      return isNegative ? result.negate() : result;
    }

    const decMatch = str.match(/^(-)?(\d+)\.(\d+)$/);
    if (decMatch) {
      const [, sign, intPart, decPart] = decMatch;
      const isNegative = sign === "-";
      const denominator = 10n ** BigInt(decPart.length);
      const numerator = BigInt(intPart + decPart) * (isNegative ? -1n : 1n);
      return new Fraction(numerator, denominator);
    }

    return new Fraction(BigInt(str));
  }

  static fromNumber(num: number): Fraction {
    if (!Number.isFinite(num)) {
      throw new Error("Cannot convert infinite or NaN to Fraction");
    }

    const str = num.toString();
    if (str.includes("e")) {
      const [mantissa, exponent] = str.split("e");
      const exp = parseInt(exponent);
      const base = Fraction.parse(mantissa);
      const powerOfTen = new Fraction(10n ** BigInt(Math.abs(exp)));
      return exp >= 0 ? base.multiply(powerOfTen) : base.divide(powerOfTen);
    }

    return Fraction.parse(str);
  }
}

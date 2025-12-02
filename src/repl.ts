#!/usr/bin/env node

import * as readline from "readline";
import { Fraction } from "./fraction";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

const variables = new Map<string, Fraction>();

function evaluate(input: string): string {
  input = input.trim();

  if (!input) return "";

  if (input === "help" || input === "?") {
    return `
Repeating Decimals REPL

Commands:
  help, ?           Show this help message
  exit, quit        Exit the REPL
  vars              Show all variables
  clear             Clear all variables

Syntax:
  Expression evaluation:
    1/3             → 0.(3)
    0.333...        → 1/3
    0.(142857)      → 1/7
    1/3 + 1/6       → 1/2
    2/3 * 3/4       → 1/2
    1/2 - 1/3       → 1/6
    2/3 / 4/5       → 5/6

  Variable assignment:
    x = 1/3         Store fraction in variable x
    y = x + 1/6     Use variables in expressions

  Functions:
    decimal(1/3)    Show decimal representation
    repeat(1/3)     Show repeating decimal notation

Format:
  Repeating decimals: 0.(3) means 0.333...
  Non-repeating then repeating: 0.1(6) means 0.1666...
`;
  }

  if (input === "exit" || input === "quit") {
    process.exit(0);
  }

  if (input === "vars") {
    if (variables.size === 0) {
      return "No variables defined";
    }
    let result = "Variables:\n";
    for (const [name, value] of variables) {
      result += `  ${name} = ${value.toString()} = ${value.toRepeatingDecimal()}\n`;
    }
    return result.trimEnd();
  }

  if (input === "clear") {
    variables.clear();
    return "Variables cleared";
  }

  const assignMatch = input.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
  if (assignMatch) {
    const [, varName, expr] = assignMatch;
    try {
      const value = evaluateExpression(expr);
      variables.set(varName, value);
      return `${varName} = ${value.toString()} = ${value.toRepeatingDecimal()}`;
    } catch (error) {
      return `Error: ${(error as Error).message}`;
    }
  }

  try {
    const result = evaluateExpression(input);
    return `${result.toString()} = ${result.toRepeatingDecimal()} ≈ ${result.toNumber()}`;
  } catch (error) {
    return `Error: ${(error as Error).message}`;
  }
}

function evaluateExpression(expr: string): Fraction {
  expr = expr.trim();

  const decimalMatch = expr.match(/^decimal\((.+)\)$/);
  if (decimalMatch) {
    const inner = evaluateExpression(decimalMatch[1]);
    const decimal = inner.toDecimalString(100);
    throw new Error(`Result: ${decimal}`);
  }

  const repeatMatch = expr.match(/^repeat\((.+)\)$/);
  if (repeatMatch) {
    const inner = evaluateExpression(repeatMatch[1]);
    const repeat = inner.toRepeatingDecimal();
    throw new Error(`Result: ${repeat}`);
  }

  const tokens = tokenize(expr);
  return parseExpression(tokens);
}

function tokenize(expr: string): string[] {
  const tokens: string[] = [];
  let current = "";
  let inParens = 0;

  for (let i = 0; i < expr.length; i++) {
    const char = expr[i];

    if (char === "(") {
      current += char;
      if (inParens > 0 || /^[a-zA-Z_]/.test(current) || /^\d/.test(current)) {
        inParens++;
      } else {
        inParens++;
      }
    } else if (char === ")") {
      current += char;
      inParens--;
      if (inParens === 0 && (/^[a-zA-Z_]/.test(current) || /^-?\d+\./.test(current))) {
        tokens.push(current);
        current = "";
      }
    } else if (inParens > 0) {
      current += char;
    } else if (/\s/.test(char)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
    } else if ("+-*/".includes(char)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      tokens.push(char);
    } else {
      current += char;
    }
  }

  if (current) {
    tokens.push(current);
  }

  return tokens;
}

function parseExpression(tokens: string[]): Fraction {
  if (tokens.length === 0) {
    throw new Error("Empty expression");
  }

  let result = parseTerm(tokens);

  while (tokens.length > 0 && (tokens[0] === "+" || tokens[0] === "-")) {
    const op = tokens.shift()!;
    const right = parseTerm(tokens);

    if (op === "+") {
      result = result.add(right);
    } else {
      result = result.subtract(right);
    }
  }

  if (tokens.length > 0) {
    throw new Error(`Unexpected token: ${tokens[0]}`);
  }

  return result;
}

function parseTerm(tokens: string[]): Fraction {
  let result = parseFactor(tokens);

  while (tokens.length > 0 && (tokens[0] === "*" || tokens[0] === "/")) {
    const op = tokens.shift()!;
    const right = parseFactor(tokens);

    if (op === "*") {
      result = result.multiply(right);
    } else {
      result = result.divide(right);
    }
  }

  return result;
}

function parseFactor(tokens: string[]): Fraction {
  if (tokens.length === 0) {
    throw new Error("Unexpected end of expression");
  }

  const token = tokens.shift()!;

  if (token === "-") {
    return parseFactor(tokens).negate();
  }

  if (token === "+") {
    return parseFactor(tokens);
  }

  if (variables.has(token)) {
    return variables.get(token)!;
  }

  try {
    return Fraction.parse(token);
  } catch (error) {
    throw new Error(`Invalid token: ${token}`);
  }
}

console.log("Repeating Decimals REPL v1.0.0");
console.log('Type "help" for usage information, "exit" to quit\n');

rl.prompt();

rl.on("line", (line) => {
  const result = evaluate(line);
  if (result) {
    console.log(result);
  }
  rl.prompt();
});

rl.on("close", () => {
  console.log("\nGoodbye!");
  process.exit(0);
});

#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add (+)       Adição
 *   subtract (-)  Subtração
 *   multiply (x)  Multiplicação
 *   divide (/)    Divisão (erro em divisão por zero)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.: node src/calculator.js add 2 3
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply, '*': multiply,
  divide, '/': divide,
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== 3) {
    throw new Error('Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>');
  }

  const fn = operations[op];
  if (!fn) {
    throw new Error(`Operação inválida: "${op}". Use add, subtract, multiply ou divide.`);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Entrada inválida: ambos os operandos devem ser números.');
  }

  return fn(a, b);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { add, subtract, multiply, divide, main };

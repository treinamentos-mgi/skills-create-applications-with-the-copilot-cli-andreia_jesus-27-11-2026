#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition (+)          Adição
 *   subtraction (-)       Subtração
 *   multiplication (x, *) Multiplicação
 *   division (/)          Divisão (erro em divisão por zero)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.: node src/calculator.js addition 2 3
 */

function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = {
  addition, '+': addition,
  subtraction, '-': subtraction,
  multiplication, x: multiplication, '*': multiplication,
  division, '/': division,
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== 3) {
    throw new Error('Uso: node src/calculator.js <addition|subtraction|multiplication|division> <número1> <número2>');
  }

  const fn = operations[op];
  if (!fn) {
    throw new Error(`Operação inválida: "${op}". Use addition, subtraction, multiplication ou division.`);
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

module.exports = { addition, subtraction, multiplication, division, main };

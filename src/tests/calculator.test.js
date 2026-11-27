const { add, subtract, multiply, divide, main } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('com zero', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(2, 5)).toBe(-3));
  test('com zero', () => expect(subtract(7, 0)).toBe(7));
  test('decimais', () => expect(subtract(1.5, 0.5)).toBe(1));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('por zero', () => expect(multiply(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(multiply(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(multiply(-3, -4)).toBe(12));
  test('decimais', () => expect(multiply(0.5, 4)).toBe(2));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => divide(5, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('main (CLI)', () => {
  test.each([
    [['add', '2', '3'], 5],
    [['subtract', '10', '4'], 6],
    [['multiply', '45', '2'], 90],
    [['divide', '20', '5'], 4],
    [['+', '2', '3'], 5],
    [['-', '10', '4'], 6],
    [['*', '45', '2'], 90],
    [['x', '45', '2'], 90],
    [['/', '20', '5'], 4],
  ])('%j => %d', (args, expected) => {
    expect(main(args)).toBe(expected);
  });

  test('divisão por zero', () => {
    expect(() => main(['divide', '1', '0'])).toThrow('Divisão por zero');
  });
  test('operação inválida', () => {
    expect(() => main(['pow', '1', '2'])).toThrow('Operação inválida');
  });
  test('operando não numérico', () => {
    expect(() => main(['add', 'a', '1'])).toThrow('Entrada inválida');
  });
  test('operando vazio', () => {
    expect(() => main(['add', '', '1'])).toThrow('Entrada inválida');
  });
  test('quantidade de argumentos incorreta', () => {
    expect(() => main(['add', '1'])).toThrow('Uso:');
    expect(() => main([])).toThrow('Uso:');
  });
});

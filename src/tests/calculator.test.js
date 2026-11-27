const { addition, subtraction, multiplication, division, main } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(addition(2, 3)).toBe(5));
  test('números negativos', () => expect(addition(-2, -3)).toBe(-5));
  test('com zero', () => expect(addition(7, 0)).toBe(7));
  test('decimais', () => expect(addition(0.1, 0.2)).toBeCloseTo(0.3));
  test('sinais diferentes', () => expect(addition(-5, 8)).toBe(3));
  test('operandos opostos resultam em zero', () => expect(addition(5, -5)).toBe(0));
  test('é comutativa', () => expect(addition(2, 3)).toBe(addition(3, 2)));
  test('números grandes', () => expect(addition(1e15, 1e15)).toBe(2e15));
  test('overflow resulta em Infinity', () => {
    expect(addition(Number.MAX_VALUE, Number.MAX_VALUE)).toBe(Infinity);
  });
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtraction(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtraction(2, 5)).toBe(-3));
  test('com zero', () => expect(subtraction(7, 0)).toBe(7));
  test('decimais', () => expect(subtraction(1.5, 0.5)).toBe(1));
  test('números iguais resultam em zero', () => expect(subtraction(9, 9)).toBe(0));
  test('dois negativos', () => expect(subtraction(-3, -5)).toBe(2));
  test('subtrair negativo equivale a somar', () => expect(subtraction(4, -6)).toBe(10));
  test('não é comutativa', () => expect(subtraction(10, 4)).not.toBe(subtraction(4, 10)));
  test('números grandes', () => expect(subtraction(1e15, 1)).toBe(999999999999999));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiplication(45, 2)).toBe(90));
  test('por zero', () => expect(multiplication(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(multiplication(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(multiplication(-3, -4)).toBe(12));
  test('decimais', () => expect(multiplication(0.5, 4)).toBe(2));
  test('pelo elemento neutro', () => expect(multiplication(7, 1)).toBe(7));
  test('é comutativa', () => expect(multiplication(6, 7)).toBe(multiplication(7, 6)));
  test('1 * 2 = 2', () => expect(multiplication(1, 2)).toBe(2));
  test('zero por negativo resulta em zero', () => {
    expect(multiplication(0, -5) + 0).toBe(0);
  });
  test('overflow resulta em Infinity', () => {
    expect(multiplication(Number.MAX_VALUE, 2)).toBe(Infinity);
  });
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(division(20, 5)).toBe(4));
  test('resultado decimal', () => expect(division(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(division(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(division(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => division(5, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => division(0, 0)).toThrow('Divisão por zero');
  });
  test('divisão de negativo por zero lança erro', () => {
    expect(() => division(-5, 0)).toThrow('Divisão por zero');
  });
  test('divisão por -0 lança erro', () => {
    expect(() => division(5, -0)).toThrow('Divisão por zero');
  });
  test('dois negativos', () => expect(division(-20, -5)).toBe(4));
  test('por um', () => expect(division(9, 1)).toBe(9));
  test('número por ele mesmo', () => expect(division(7, 7)).toBe(1));
  test('dividendo menor que divisor', () => expect(division(1, 3)).toBeCloseTo(0.3333, 4));
  test('não é comutativa', () => expect(division(20, 5)).not.toBe(division(5, 20)));
  test('divisor muito pequeno resulta em Infinity', () => {
    expect(division(Number.MAX_VALUE, Number.MIN_VALUE)).toBe(Infinity);
  });
});

describe('main (CLI)', () => {
  test.each([
    [['addition', '2', '3'], 5],
    [['subtraction', '10', '4'], 6],
    [['multiplication', '45', '2'], 90],
    [['division', '20', '5'], 4],
    [['+', '2', '3'], 5],
    [['-', '10', '4'], 6],
    [['*', '45', '2'], 90],
    [['x', '45', '2'], 90],
    [['/', '20', '5'], 4],
  ])('%j => %d', (args, expected) => {
    expect(main(args)).toBe(expected);
  });

  test('1 * 2 = 2', () => expect(main(['*', '1', '2'])).toBe(2));
  test('operandos decimais e negativos', () => {
    expect(main(['addition', '-1.5', '2.5'])).toBe(1);
    expect(main(['multiplication', '-3', '4'])).toBe(-12);
  });
  test('notação exponencial', () => expect(main(['addition', '1e2', '1'])).toBe(101));
  test('divisão por zero', () => {
    expect(() => main(['division', '1', '0'])).toThrow('Divisão por zero');
    expect(() => main(['/', '1', '0'])).toThrow('Divisão por zero');
  });
  test('nomes antigos não são mais aceitos', () => {
    expect(() => main(['add', '1', '2'])).toThrow('Operação inválida');
  });
  test('segundo operando não numérico', () => {
    expect(() => main(['subtraction', '1', 'b'])).toThrow('Entrada inválida');
  });
  test('operando só com espaços', () => {
    expect(() => main(['addition', '  ', '1'])).toThrow('Entrada inválida');
  });
  test('argumentos em excesso', () => {
    expect(() => main(['addition', '1', '2', '3'])).toThrow('Uso:');
  });
  test('operação inválida', () => {
    expect(() => main(['pow', '1', '2'])).toThrow('Operação inválida');
  });
  test('operando não numérico', () => {
    expect(() => main(['addition', 'a', '1'])).toThrow('Entrada inválida');
  });
  test('operando vazio', () => {
    expect(() => main(['addition', '', '1'])).toThrow('Entrada inválida');
  });
  test('quantidade de argumentos incorreta', () => {
    expect(() => main(['addition', '1'])).toThrow('Uso:');
    expect(() => main([])).toThrow('Uso:');
  });
});

import { formatCOP, formatFieldDate, formatLongDate, normalize } from './format';

describe('formatCOP', () => {
  it('formatea valores en pesos colombianos con separador de miles', () => {
    expect(formatCOP(60000)).toBe('$60.000');
    expect(formatCOP(1250000)).toBe('$1.250.000');
  });

  it('redondea sin decimales', () => {
    expect(formatCOP(19999.6)).toBe('$20.000');
  });

  it('formatea el cero', () => {
    expect(formatCOP(0)).toBe('$0');
  });
});

describe('formatLongDate', () => {
  it('escribe la fecha completa en español', () => {
    expect(formatLongDate(new Date(2026, 10, 16))).toBe('16 de noviembre de 2026');
  });
});

describe('formatFieldDate', () => {
  it('usa el formato DD / MM / AAAA con ceros a la izquierda', () => {
    expect(formatFieldDate(new Date(2026, 0, 5))).toBe('05 / 01 / 2026');
    expect(formatFieldDate(new Date(2026, 11, 31))).toBe('31 / 12 / 2026');
  });
});

describe('normalize', () => {
  it('pasa a minúsculas y quita tildes para comparar búsquedas', () => {
    expect(normalize('PeluQuería')).toBe('peluqueria');
    expect(normalize('Dra. Lucía Caminos')).toBe('dra. lucia caminos');
  });

  it('deja igual un texto sin tildes', () => {
    expect(normalize('paseo')).toBe('paseo');
  });
});

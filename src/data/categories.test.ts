import { CATEGORIES, getCategory, isCategory } from './categories';

describe('categorías de servicio', () => {
  it('tiene las cuatro categorías del diseño', () => {
    expect(CATEGORIES.map((c) => c.id)).toEqual(['veterinaria', 'peluqueria', 'paseo', 'hospedaje']);
  });

  it('getCategory devuelve la información de una categoría', () => {
    const categoria = getCategory('hospedaje');
    expect(categoria.label).toBe('Cuidado');
    expect(categoria.optionLabel).toBe('Hospedaje');
  });

  it('getCategory lanza error con una categoría que no existe', () => {
    // @ts-expect-error se fuerza un valor inválido a propósito
    expect(() => getCategory('acuario')).toThrow('Categoría desconocida: acuario');
  });

  it('isCategory reconoce solo categorías válidas', () => {
    expect(isCategory('paseo')).toBe(true);
    expect(isCategory('acuario')).toBe(false);
    expect(isCategory(null)).toBe(false);
  });
});

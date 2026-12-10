import { isCategory } from './categories';
import { OFFERS, PROVIDERS, getProvider } from './providers';

describe('proveedores y ofertas', () => {
  it('getProvider encuentra un proveedor por su id', () => {
    expect(getProvider('lucia-caminos')?.name).toBe('Dra. Lucía Caminos');
  });

  it('getProvider devuelve undefined si no existe o no hay id', () => {
    expect(getProvider('no-existe')).toBeUndefined();
    expect(getProvider(undefined)).toBeUndefined();
  });

  it('cada oferta apunta a un proveedor existente y a una categoría válida', () => {
    for (const oferta of OFFERS) {
      expect(getProvider(oferta.providerId)).toBeDefined();
      expect(isCategory(oferta.category)).toBe(true);
      expect(oferta.pricePerHour).toBeGreaterThan(0);
    }
  });

  it('los ids de proveedores no se repiten', () => {
    const ids = PROVIDERS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

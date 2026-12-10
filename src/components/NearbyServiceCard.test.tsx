import { screen } from '@testing-library/react';
import { PROVIDERS } from '../data/providers';
import { renderWithProviders } from '../test/utils';
import { NearbyServiceCard } from './NearbyServiceCard';

describe('NearbyServiceCard', () => {
  it('la tarjeta completa es un enlace al perfil del proveedor', () => {
    const proveedor = PROVIDERS[0];
    renderWithProviders(<NearbyServiceCard provider={proveedor} />);
    const enlace = screen.getByRole('link');
    expect(enlace).toHaveAttribute('href', `/servicios/${proveedor.id}`);
    expect(screen.getByRole('heading', { name: proveedor.name })).toBeInTheDocument();
    expect(screen.getByText(proveedor.specialty)).toBeInTheDocument();
    expect(screen.getByText(proveedor.reviews)).toBeInTheDocument();
  });
});

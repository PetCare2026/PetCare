import { screen } from '@testing-library/react';
import { OFFERS, type ServiceOffer } from '../data/providers';
import { renderWithProviders } from '../test/utils';
import { ServiceResultCard } from './ServiceResultCard';

describe('ServiceResultCard', () => {
  it('muestra nombre, proveedor, categoría, precio por hora y botón de reserva', () => {
    const oferta = OFFERS[0];
    renderWithProviders(<ServiceResultCard offer={oferta} />);

    expect(screen.getByRole('heading', { name: 'Consulta veterinaria a domicilio' })).toBeInTheDocument();
    expect(screen.getByText('Dra. Lucía Caminos')).toBeInTheDocument();
    expect(screen.getByText('Veterinaria')).toBeInTheDocument();
    expect(screen.getByText(/\$60\.000/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Reservar Consulta veterinaria a domicilio' })).toHaveAttribute(
      'href',
      '/servicios/lucia-caminos?servicio=veterinaria',
    );
  });

  it('si el proveedor no existe no muestra su nombre', () => {
    const oferta: ServiceOffer = { ...OFFERS[2], providerId: 'desconocido' };
    const { container } = renderWithProviders(<ServiceResultCard offer={oferta} />);
    expect(container.querySelector('.pc-result__provider')).not.toBeInTheDocument();
  });
});

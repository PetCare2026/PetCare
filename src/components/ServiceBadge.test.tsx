import { render, screen } from '@testing-library/react';
import { ServiceBadge } from './ServiceBadge';

describe('ServiceBadge', () => {
  it('muestra el nombre de la categoría con tamaño mediano por defecto', () => {
    render(<ServiceBadge category="peluqueria" />);
    const badge = screen.getByText('Peluquería');
    expect(badge).toHaveClass('pc-badge', 'pc-badge--peluqueria', 'pc-badge--md');
  });

  it('acepta el tamaño pequeño', () => {
    render(<ServiceBadge category="hospedaje" size="sm" />);
    expect(screen.getByText('Cuidado')).toHaveClass('pc-badge--sm');
  });
});

import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { loginAs, renderAtRoute } from '../test/utils';
import { NavBar } from './NavBar';

describe('NavBar', () => {
  it('el logo lleva al inicio', () => {
    loginAs();
    renderAtRoute(<NavBar />, { path: '/resultados', route: '/resultados' });
    expect(screen.getByRole('link', { name: 'PetCare — Ir al inicio' })).toHaveAttribute('href', '/dashboard');
  });

  it('cerrar sesión borra la sesión y lleva al login', async () => {
    loginAs();
    renderAtRoute(<NavBar />, { path: '/resultados', route: '/resultados' });
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));
    expect(screen.getByText('Ruta: destino')).toBeInTheDocument();
    expect(localStorage.getItem('petcare.session')).toBeNull();
  });
});

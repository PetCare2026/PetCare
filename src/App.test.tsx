import { screen } from '@testing-library/react';
import App from './App';
import { loginAs, renderWithProviders } from './test/utils';

describe('rutas de la aplicación', () => {
  it('sin sesión, una ruta privada manda al inicio de sesión', () => {
    renderWithProviders(<App />, { route: '/dashboard' });
    expect(screen.getByLabelText(/usuario/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();
  });

  it('la ruta /registro es pública', () => {
    renderWithProviders(<App />, { route: '/registro' });
    expect(screen.getByLabelText(/correo/i)).toBeInTheDocument();
  });

  it('una ruta que no existe redirige al dashboard cuando hay sesión', () => {
    loginAs('leo');
    renderWithProviders(<App />, { route: '/ruta-que-no-existe' });
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument();
    expect(screen.queryByLabelText(/contraseña/i)).not.toBeInTheDocument();
  });
});

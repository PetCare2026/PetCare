import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthProvider, useAuth } from './AuthContext';

/** Componente de prueba que expone las acciones del contexto con botones. */
function PanelSesion() {
  const { user, login, register, logout } = useAuth();
  return (
    <div>
      <p>{user ? `Hola ${user.username}` : 'Sin sesión'}</p>
      <button onClick={() => login('leo', '1234')}>Entrar</button>
      <button onClick={() => login('', '').catch(() => undefined)}>Entrar vacío</button>
      <button
        onClick={() => register({ fullName: 'Ana Pérez', username: 'ana', email: 'ana@correo.com', password: 'x' })}
      >
        Registrar
      </button>
      <button onClick={logout}>Salir</button>
    </div>
  );
}

const renderPanel = () =>
  render(
    <AuthProvider>
      <PanelSesion />
    </AuthProvider>,
  );

describe('AuthContext', () => {
  it('arranca sin sesión', () => {
    renderPanel();
    expect(screen.getByText('Sin sesión')).toBeInTheDocument();
  });

  it('recupera la sesión guardada al cargar', () => {
    localStorage.setItem('petcare.session', JSON.stringify({ username: 'kevin' }));
    renderPanel();
    expect(screen.getByText('Hola kevin')).toBeInTheDocument();
  });

  it('login actualiza el usuario', async () => {
    renderPanel();
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(await screen.findByText('Hola leo')).toBeInTheDocument();
  });

  it('un login fallido deja al usuario sin sesión', async () => {
    renderPanel();
    await userEvent.click(screen.getByRole('button', { name: 'Entrar vacío' }));
    await new Promise((r) => setTimeout(r, 400));
    expect(screen.getByText('Sin sesión')).toBeInTheDocument();
  });

  it('register inicia sesión con el usuario nuevo', async () => {
    renderPanel();
    await userEvent.click(screen.getByRole('button', { name: 'Registrar' }));
    expect(await screen.findByText('Hola ana')).toBeInTheDocument();
  });

  it('logout cierra la sesión', async () => {
    localStorage.setItem('petcare.session', JSON.stringify({ username: 'kevin' }));
    renderPanel();
    await userEvent.click(screen.getByRole('button', { name: 'Salir' }));
    expect(screen.getByText('Sin sesión')).toBeInTheDocument();
    expect(localStorage.getItem('petcare.session')).toBeNull();
  });

  it('useAuth lanza error fuera del AuthProvider', () => {
    const silenciar = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<PanelSesion />)).toThrow('useAuth debe usarse dentro de <AuthProvider>.');
    silenciar.mockRestore();
  });
});

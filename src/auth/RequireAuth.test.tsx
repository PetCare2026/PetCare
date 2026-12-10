import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { loginAs } from '../test/utils';
import { AuthProvider } from './AuthContext';
import { RequireAuth } from './RequireAuth';

/** Muestra a qué ruta quería ir el usuario antes de pedirle iniciar sesión. */
function LoginFalso() {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  return <p>Pantalla de login (venía de {from})</p>;
}

const renderRutas = (ruta: string) =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[ruta]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/login" element={<LoginFalso />} />
          <Route element={<RequireAuth />}>
            <Route path="/resultados" element={<p>Contenido privado</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );

describe('RequireAuth', () => {
  it('sin sesión redirige al login guardando la ruta de origen con sus filtros', () => {
    renderRutas('/resultados?categoria=paseo');
    expect(screen.getByText('Pantalla de login (venía de /resultados?categoria=paseo)')).toBeInTheDocument();
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
  });

  it('con sesión deja ver la ruta protegida', () => {
    loginAs('leo');
    renderRutas('/resultados');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });
});

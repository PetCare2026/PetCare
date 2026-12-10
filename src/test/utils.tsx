import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthContext';

const futureFlags = { v7_startTransition: true, v7_relativeSplatPath: true };

/** Renderiza un elemento dentro del router y del proveedor de sesión. */
export function renderWithProviders(ui: ReactElement, { route = '/' }: { route?: string } = {}) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[route]} future={futureFlags}>
        {ui}
      </MemoryRouter>
    </AuthProvider>,
  );
}

/** Renderiza un elemento en una ruta y muestra un marcador al navegar a otras rutas. */
export function renderAtRoute(ui: ReactElement, { path, route }: { path: string; route: string }) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[route]} future={futureFlags}>
        <Routes>
          <Route path={path} element={ui} />
          <Route path="*" element={<p>Ruta: destino</p>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

/** Guarda una sesión simulada como si el usuario ya hubiera iniciado sesión. */
export function loginAs(username = 'leo') {
  localStorage.setItem('petcare.session', JSON.stringify({ username }));
}

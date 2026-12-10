import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';

// Cada prueba arranca sin sesión ni reservas guardadas
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
});

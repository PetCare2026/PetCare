import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/utils';
import { Button } from './Button';

describe('Button', () => {
  it('por defecto es un botón primario mediano de tipo button', () => {
    renderWithProviders(<Button>Buscar</Button>);
    const boton = screen.getByRole('button', { name: 'Buscar' });
    expect(boton).toHaveAttribute('type', 'button');
    expect(boton).toHaveClass('pc-btn', 'pc-btn--primary', 'pc-btn--md');
    expect(boton).not.toHaveClass('pc-btn--full');
  });

  it('aplica variante, tamaño, ancho completo y clases extra', () => {
    renderWithProviders(
      <Button variant="ghost" size="lg" fullWidth className="extra">
        Volver
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Volver' })).toHaveClass(
      'pc-btn--ghost',
      'pc-btn--lg',
      'pc-btn--full',
      'extra',
    );
  });

  it('permite cambiar el tipo a submit', () => {
    renderWithProviders(<Button type="submit">Enviar</Button>);
    expect(screen.getByRole('button', { name: 'Enviar' })).toHaveAttribute('type', 'submit');
  });

  it('ejecuta onClick al hacer clic', async () => {
    const alHacerClic = vi.fn();
    renderWithProviders(<Button onClick={alHacerClic}>Reservar</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(alHacerClic).toHaveBeenCalledTimes(1);
  });

  it('no ejecuta onClick si está deshabilitado', async () => {
    const alHacerClic = vi.fn();
    renderWithProviders(
      <Button onClick={alHacerClic} disabled>
        Reservar
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(alHacerClic).not.toHaveBeenCalled();
  });

  it('con la prop to se muestra como enlace', () => {
    renderWithProviders(
      <Button to="/registro" variant="secondary">
        Crear cuenta
      </Button>,
    );
    const enlace = screen.getByRole('link', { name: 'Crear cuenta' });
    expect(enlace).toHaveAttribute('href', '/registro');
    expect(enlace).toHaveClass('pc-btn--secondary');
  });
});

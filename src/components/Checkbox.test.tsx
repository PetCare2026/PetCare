import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('se marca y desmarca al hacer clic en la etiqueta', async () => {
    render(<Checkbox>Acepto los términos</Checkbox>);
    const casilla = screen.getByRole('checkbox', { name: 'Acepto los términos' });
    expect(casilla).not.toBeChecked();
    await userEvent.click(screen.getByText('Acepto los términos'));
    expect(casilla).toBeChecked();
    await userEvent.click(casilla);
    expect(casilla).not.toBeChecked();
  });

  it('muestra el error y lo asocia a la casilla', () => {
    render(<Checkbox error="Debes aceptar los términos">Acepto</Checkbox>);
    const casilla = screen.getByRole('checkbox', { name: 'Acepto' });
    expect(casilla).toHaveAttribute('aria-invalid', 'true');
    expect(casilla).toHaveAccessibleDescription('Debes aceptar los términos');
  });

  it('sin error no marca la casilla como inválida', () => {
    render(<Checkbox id="terminos">Acepto</Checkbox>);
    const casilla = screen.getByRole('checkbox', { name: 'Acepto' });
    expect(casilla).toHaveAttribute('id', 'terminos');
    expect(casilla).not.toHaveAttribute('aria-invalid');
    expect(casilla).not.toHaveAttribute('aria-describedby');
  });
});

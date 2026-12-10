import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert } from './Alert';

describe('Alert', () => {
  it('muestra título y mensaje con role status', () => {
    render(<Alert title="Reserva confirmada">Te esperamos el 20 de diciembre.</Alert>);
    const alerta = screen.getByRole('status');
    expect(alerta).toHaveTextContent('Reserva confirmada');
    expect(alerta).toHaveTextContent('Te esperamos el 20 de diciembre.');
  });

  it('sin onDismiss no muestra el botón de cerrar', () => {
    render(<Alert title="Listo">Mensaje</Alert>);
    expect(screen.queryByRole('button', { name: 'Cerrar aviso' })).not.toBeInTheDocument();
  });

  it('con onDismiss se puede cerrar', async () => {
    const alCerrar = vi.fn();
    render(
      <Alert title="Listo" onDismiss={alCerrar}>
        Mensaje
      </Alert>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }));
    expect(alCerrar).toHaveBeenCalledTimes(1);
  });
});

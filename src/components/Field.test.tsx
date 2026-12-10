import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import iconSearch from '../assets/icons/search.svg';
import { Field } from './Field';

describe('Field', () => {
  it('asocia la etiqueta con el campo y permite escribir', async () => {
    render(<Field label="Usuario" />);
    const campo = screen.getByLabelText('Usuario');
    await userEvent.type(campo, 'leo');
    expect(campo).toHaveValue('leo');
  });

  it('muestra la ayuda como descripción del campo', () => {
    render(<Field label="Correo" help="Te enviaremos la confirmación" />);
    expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('Te enviaremos la confirmación');
  });

  it('con error marca el campo inválido y une error, ayuda y descripción extra', () => {
    render(
      <>
        <p id="extra">Mínimo 8 caracteres</p>
        <Field label="Contraseña" error="Campo obligatorio" help="Usa letras y números" aria-describedby="extra" />
      </>,
    );
    const campo = screen.getByLabelText('Contraseña');
    expect(campo).toHaveAttribute('aria-invalid', 'true');
    expect(campo).toHaveAccessibleDescription('Campo obligatorio Usa letras y números Mínimo 8 caracteres');
  });

  it('sin ayuda ni error no tiene aria-describedby', () => {
    render(<Field label="Nombre" id="nombre" />);
    const campo = screen.getByLabelText('Nombre');
    expect(campo).toHaveAttribute('id', 'nombre');
    expect(campo).not.toHaveAttribute('aria-describedby');
    expect(campo).not.toHaveAttribute('aria-invalid');
  });

  it('muestra el icono decorativo cuando se le pasa', () => {
    const { container } = render(<Field label="Buscar" icon={iconSearch} />);
    expect(container.querySelector('.pc-field__icon')).toBeInTheDocument();
  });

  it('reenvía la referencia al input', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Field label="Buscar" ref={ref} />);
    expect(ref.current).toBe(screen.getByLabelText('Buscar'));
  });
});

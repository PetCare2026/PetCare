import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { SelectField, type SelectOption } from './SelectField';

const OPCIONES: SelectOption[] = [
  { value: 'veterinaria', label: 'Veterinaria' },
  { value: 'peluqueria', label: 'Peluquería' },
  { value: 'paseo', label: 'Paseo' },
  { value: 'hospedaje', label: 'Hospedaje' },
];

/** Envoltorio con estado para probar el select como lo usan las páginas. */
function SelectConEstado({ inicial = '', alCambiar }: { inicial?: string; alCambiar?: (v: string) => void }) {
  const [valor, setValor] = useState(inicial);
  return (
    <SelectField
      label="Tipo de servicio"
      options={OPCIONES}
      value={valor}
      onChange={(v) => {
        setValor(v);
        alCambiar?.(v);
      }}
    />
  );
}

const boton = () => screen.getByRole('button', { name: /tipo de servicio/i });

describe('SelectField', () => {
  it('muestra el placeholder cuando no hay valor', () => {
    render(<SelectConEstado />);
    expect(boton()).toHaveTextContent('Selecciona un servicio');
    expect(boton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('abre el menú y elige una opción con el mouse', async () => {
    const alCambiar = vi.fn();
    render(<SelectConEstado alCambiar={alCambiar} />);
    await userEvent.click(boton());
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(4);

    await userEvent.hover(screen.getByRole('option', { name: 'Paseo' }));
    await userEvent.click(screen.getByRole('option', { name: 'Paseo' }));
    expect(alCambiar).toHaveBeenCalledWith('paseo');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(boton()).toHaveTextContent('Paseo');
    expect(boton()).toHaveFocus();
  });

  it('un segundo clic en el botón cierra el menú', async () => {
    render(<SelectConEstado />);
    await userEvent.click(boton());
    await userEvent.click(boton());
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('marca como seleccionada la opción actual', async () => {
    render(<SelectConEstado inicial="peluqueria" />);
    await userEvent.click(boton());
    expect(screen.getByRole('option', { name: 'Peluquería' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-activedescendant', expect.stringMatching(/-1$/));
  });

  it('se abre con flecha abajo y se navega con el teclado', async () => {
    const alCambiar = vi.fn();
    render(<SelectConEstado alCambiar={alCambiar} />);
    boton().focus();
    await userEvent.keyboard('{ArrowDown}');
    const lista = screen.getByRole('listbox');
    expect(lista).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowUp}');
    expect(lista.getAttribute('aria-activedescendant')).toMatch(/-1$/);
    await userEvent.keyboard('{End}');
    expect(lista.getAttribute('aria-activedescendant')).toMatch(/-3$/);
    await userEvent.keyboard('{ArrowDown}');
    expect(lista.getAttribute('aria-activedescendant')).toMatch(/-3$/);
    await userEvent.keyboard('{Home}{ArrowUp}');
    expect(lista.getAttribute('aria-activedescendant')).toMatch(/-0$/);

    await userEvent.keyboard('{Enter}');
    expect(alCambiar).toHaveBeenCalledWith('veterinaria');
  });

  it('también se abre con flecha arriba y elige con la barra espaciadora', async () => {
    const alCambiar = vi.fn();
    render(<SelectConEstado alCambiar={alCambiar} />);
    boton().focus();
    await userEvent.keyboard('{ArrowUp}');
    await userEvent.keyboard('{ArrowDown} ');
    expect(alCambiar).toHaveBeenCalledWith('peluqueria');
  });

  it('otras teclas en el botón cerrado no abren el menú', async () => {
    render(<SelectConEstado />);
    boton().focus();
    await userEvent.keyboard('a');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('Escape cierra el menú y devuelve el foco al botón', async () => {
    render(<SelectConEstado />);
    await userEvent.click(boton());
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(boton()).toHaveFocus();
  });

  it('Tab cierra el menú', async () => {
    render(<SelectConEstado />);
    await userEvent.click(boton());
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'Tab' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('teclas sin acción no cambian nada', async () => {
    render(<SelectConEstado />);
    await userEvent.click(boton());
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'a' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('un clic fuera del componente cierra el menú', async () => {
    render(
      <>
        <SelectConEstado />
        <p>Afuera</p>
      </>,
    );
    await userEvent.click(boton());
    await userEvent.click(screen.getByRole('listbox'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Afuera'));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('muestra error y ayuda asociados al botón', () => {
    render(
      <SelectField
        id="servicio"
        label="Tipo de servicio"
        options={OPCIONES}
        value=""
        onChange={() => undefined}
        placeholder="Elige uno"
        error="Selecciona un servicio"
        help="Puedes cambiarlo después"
      />,
    );
    expect(boton()).toHaveTextContent('Elige uno');
    expect(boton()).toHaveAttribute('aria-invalid', 'true');
    expect(boton()).toHaveAccessibleDescription('Selecciona un servicio Puedes cambiarlo después');
  });
});

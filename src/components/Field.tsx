import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import './Field.css';

export type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string;
  /** Texto de ayuda persistente bajo el campo. */
  help?: string;
  /** Mensaje de error asociado al campo. */
  error?: string;
  /** Icono decorativo a la izquierda (por ejemplo la lupa de búsqueda). */
  icon?: string;
  id?: string;
};

/** PetCare/Field: etiqueta persistente, control de 48px y ayuda/error asociados. */
export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, help, error, icon, id, 'aria-describedby': extraDescribedBy, ...input },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  const describedBy =
    [error ? errorId : '', help ? helpId : '', extraDescribedBy].filter(Boolean).join(' ') || undefined;

  return (
    <div className="pc-field">
      <label className="pc-field__label" htmlFor={inputId}>
        {label}
      </label>
      <div className={`pc-field__control${error ? ' pc-field__control--error' : ''}`}>
        {icon && <img className="pc-field__icon" src={icon} alt="" width={20} height={20} />}
        <input
          ref={ref}
          id={inputId}
          className="pc-field__input"
          aria-invalid={error ? true : undefined}
          {...input}
          aria-describedby={describedBy}
        />
      </div>
      {error && (
        <p id={errorId} className="pc-field__error">
          {error}
        </p>
      )}
      {help && (
        <p id={helpId} className="pc-field__help">
          {help}
        </p>
      )}
    </div>
  );
});

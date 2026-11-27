import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import './Checkbox.css';

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> & {
  children: ReactNode;
  error?: string;
  id?: string;
};

/** PetCare/Selection: casilla de 20px con etiqueta y área táctil de 44px. */
export function Checkbox({ children, error, id, ...input }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className="pc-check-wrap">
      <label className="pc-check" htmlFor={inputId}>
        <input
          id={inputId}
          type="checkbox"
          className="pc-check__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...input}
        />
        <span className="pc-check__box" aria-hidden="true" />
        <span className="pc-check__label">{children}</span>
      </label>
      {error && (
        <p id={errorId} className="pc-check__error">
          {error}
        </p>
      )}
    </div>
  );
}

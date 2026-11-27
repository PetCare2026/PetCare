import { useEffect, useId, useRef, useState } from 'react';
import iconCalendar from '../assets/icons/calendar.svg';
import { formatFieldDate } from '../lib/format';
import { DatePicker } from './DatePicker';
import './Field.css';

type DateFieldProps = {
  label: string;
  value: Date | null;
  onChange: (date: Date) => void;
  minDate?: Date;
  help?: string;
  error?: string;
  id?: string;
};

/** PetCare/Field (Date): botón con calendario desplegable. */
export function DateField({ label, value, onChange, minDate, help, error, id }: DateFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const helpId = `${fieldId}-help`;
  const errorId = `${fieldId}-error`;
  const describedBy = [error ? errorId : '', help ? helpId : ''].filter(Boolean).join(' ') || undefined;

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="pc-field" ref={rootRef}>
      <label className="pc-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <button
        ref={buttonRef}
        id={fieldId}
        type="button"
        className={`pc-field__control pc-field__control--button${error ? ' pc-field__control--error' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onClick={() => setOpen((o) => !o)}
      >
        <img src={iconCalendar} alt="" width={20} height={20} />
        <span className={value ? 'pc-field__value' : 'pc-field__placeholder'}>
          {value ? formatFieldDate(value) : 'DD / MM / AAAA'}
        </span>
      </button>

      {open && (
        <div className="pc-popover">
          <DatePicker
            value={value}
            minDate={minDate}
            onChange={(date) => {
              onChange(date);
              setOpen(false);
              buttonRef.current?.focus();
            }}
          />
        </div>
      )}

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
}

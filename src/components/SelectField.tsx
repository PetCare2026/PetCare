import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import iconChevron from '../assets/icons/chevron.svg';
import iconCheck from '../assets/icons/check.svg';
import './Field.css';
import './SelectField.css';

export type SelectOption = { value: string; label: string };

type SelectFieldProps = {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  help?: string;
  error?: string;
  id?: string;
};

/** PetCare/Field (Select) + PetCare/SelectMenu: listbox accesible con teclado. */
export function SelectField({
  label,
  options,
  value,
  onChange,
  placeholder = 'Selecciona un servicio',
  help,
  error,
  id,
}: SelectFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const listId = `${fieldId}-list`;
  const helpId = `${fieldId}-help`;
  const errorId = `${fieldId}-error`;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = options.find((o) => o.value === value);
  const describedBy = [error ? errorId : '', help ? helpId : ''].filter(Boolean).join(' ') || undefined;

  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const openMenu = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((i) => Math.min(options.length - 1, i + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case 'Home':
        event.preventDefault();
        setActive(0);
        break;
      case 'End':
        event.preventDefault();
        setActive(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(active);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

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
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault();
            openMenu();
          }
        }}
      >
        <span className={selected ? 'pc-field__value' : 'pc-field__placeholder'}>
          {selected ? selected.label : placeholder}
        </span>
        <img src={iconChevron} alt="" width={20} height={20} />
      </button>

      {open && (
        <div className="pc-popover">
          <ul
            ref={listRef}
            id={listId}
            className="pc-select-menu"
            role="listbox"
            tabIndex={-1}
            aria-label={label}
            aria-activedescendant={`${listId}-${active}`}
            onKeyDown={onListKeyDown}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              return (
                <li
                  key={option.value}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  className={[
                    'pc-select-menu__option',
                    isSelected ? 'is-selected' : '',
                    index === active ? 'is-active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => choose(index)}
                >
                  <span>{option.label}</span>
                  {isSelected && <img src={iconCheck} alt="" width={20} height={20} />}
                </li>
              );
            })}
          </ul>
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

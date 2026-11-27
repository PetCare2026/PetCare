import { useMemo, useState } from 'react';
import iconLeft from '../assets/icons/left.svg';
import iconRight from '../assets/icons/right.svg';
import { formatLongDate } from '../lib/format';
import './DatePicker.css';

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const monthName = new Intl.DateTimeFormat('es-CO', { month: 'long' });

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type DatePickerProps = {
  value: Date | null;
  onChange: (date: Date) => void;
  /** Fechas anteriores a esta no se pueden elegir. */
  minDate?: Date;
};

/** PetCare/DatePicker: semana de lunes a domingo, 6 filas, mes en español. */
export function DatePicker({ value, onChange, minDate }: DatePickerProps) {
  const [view, setView] = useState(() => {
    const base = value ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const min = minDate ? startOfDay(minDate) : null;

  const days = useMemo(() => {
    const offset = (view.getDay() + 6) % 7; // lunes = 0
    const start = new Date(view.getFullYear(), view.getMonth(), 1 - offset);
    return Array.from(
      { length: 42 },
      (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i),
    );
  }, [view]);

  const shiftMonth = (delta: number) =>
    setView((v) => new Date(v.getFullYear(), v.getMonth() + delta, 1));

  const lastDayOfPreviousMonth = new Date(view.getFullYear(), view.getMonth(), 0);
  const canGoPrevious = !min || lastDayOfPreviousMonth >= min;

  return (
    <div className="pc-datepicker" role="dialog" aria-label="Elegir fecha">
      <div className="pc-datepicker__nav">
        <button
          type="button"
          className="pc-datepicker__nav-btn"
          aria-label="Mes anterior"
          disabled={!canGoPrevious}
          onClick={() => shiftMonth(-1)}
        >
          <img src={iconLeft} alt="" width={20} height={20} />
        </button>
        <p className="pc-datepicker__month" aria-live="polite">
          {capitalize(monthName.format(view))} {view.getFullYear()}
        </p>
        <button
          type="button"
          className="pc-datepicker__nav-btn"
          aria-label="Mes siguiente"
          onClick={() => shiftMonth(1)}
        >
          <img src={iconRight} alt="" width={20} height={20} />
        </button>
      </div>

      <div className="pc-datepicker__grid" aria-hidden="true">
        {WEEKDAYS.map((d) => (
          <span key={d} className="pc-datepicker__weekday">
            {d}
          </span>
        ))}
      </div>

      <div className="pc-datepicker__grid">
        {days.map((day) => {
          const inMonth = day.getMonth() === view.getMonth();
          const isSelected = value !== null && sameDay(day, value);
          const disabled = min !== null && day < min;
          return (
            <button
              key={day.toISOString()}
              type="button"
              className={[
                'pc-datepicker__day',
                inMonth ? '' : 'is-outside',
                isSelected ? 'is-selected' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={formatLongDate(day)}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => onChange(day)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      <p className="pc-datepicker__summary">
        {value ? `Seleccionado: ${formatLongDate(value)}` : 'Selecciona una fecha disponible.'}
      </p>
    </div>
  );
}

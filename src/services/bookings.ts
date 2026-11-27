import type { ServiceCategory } from '../data/categories';

/**
 * Reservas SIMULADAS (localStorage). Reemplazar por `POST ${API_URL}/reservas`.
 */
export type Booking = {
  id: string;
  providerId: string;
  category: ServiceCategory;
  /** Fecha en formato ISO (YYYY-MM-DD). */
  date: string;
};

const BOOKINGS_KEY = 'petcare.bookings';
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function listBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

export async function createBooking(input: Omit<Booking, 'id'>): Promise<Booking> {
  await delay(450);
  const booking: Booking = { id: crypto.randomUUID(), ...input };
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...listBookings(), booking]));
  } catch {
    /* sin almacenamiento: la reserva se confirma solo en memoria */
  }
  return booking;
}

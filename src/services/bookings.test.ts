import { createBooking, listBookings } from './bookings';

const BOOKINGS_KEY = 'petcare.bookings';

describe('servicio de reservas (simulado)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('listBookings devuelve una lista vacía al inicio', () => {
    expect(listBookings()).toEqual([]);
  });

  it('listBookings devuelve lista vacía si los datos están dañados', () => {
    localStorage.setItem(BOOKINGS_KEY, 'no es json');
    expect(listBookings()).toEqual([]);
  });

  it('createBooking crea una reserva con id y la guarda', async () => {
    const promesa = createBooking({ providerId: 'lucia-caminos', category: 'paseo', date: '2026-12-20' });
    await vi.advanceTimersByTimeAsync(450);
    const reserva = await promesa;

    expect(reserva.id).toEqual(expect.any(String));
    expect(reserva).toMatchObject({ providerId: 'lucia-caminos', category: 'paseo', date: '2026-12-20' });
    expect(listBookings()).toEqual([reserva]);
  });

  it('acumula varias reservas sin borrar las anteriores', async () => {
    const primera = createBooking({ providerId: 'lucia-caminos', category: 'paseo', date: '2026-12-20' });
    await vi.advanceTimersByTimeAsync(450);
    const segunda = createBooking({ providerId: 'andres-rojas', category: 'veterinaria', date: '2026-12-21' });
    await vi.advanceTimersByTimeAsync(450);

    const [a, b] = await Promise.all([primera, segunda]);
    expect(a.id).not.toBe(b.id);
    expect(listBookings()).toHaveLength(2);
  });

  it('si no se puede guardar, igual confirma la reserva', async () => {
    const espia = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('lleno');
    });
    const promesa = createBooking({ providerId: 'lucia-caminos', category: 'hospedaje', date: '2026-12-24' });
    await vi.advanceTimersByTimeAsync(450);
    await expect(promesa).resolves.toMatchObject({ category: 'hospedaje' });
    espia.mockRestore();
  });
});

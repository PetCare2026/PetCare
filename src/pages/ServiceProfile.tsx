import { useState, type FormEvent } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import photo from '../assets/images/service-photo.png';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
import { DateField } from '../components/DateField';
import { NavBar } from '../components/NavBar';
import { Rating } from '../components/Rating';
import { SelectField } from '../components/SelectField';
import { ServiceBadge } from '../components/ServiceBadge';
import { getCategory, isCategory } from '../data/categories';

import { OFFERS, getProvider } from '../data/providers';
import { formatCOP } from '../lib/format';
import { createBooking } from '../services/bookings';
import './pages.css';

type Errors = { service?: string; date?: string; terms?: string; form?: string };

function toISODate(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mm}-${dd}`;
}

export default function ServiceProfile() {
  const { providerId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const provider = getProvider(providerId);

  const preselected = params.get('servicio');
  const [service, setService] = useState(() =>
    provider && isCategory(preselected) && provider.categories.includes(preselected) ? preselected : '',
  );
  const [date, setDate] = useState<Date | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  if (!provider) {
    return (
      <div className="screen">
        <NavBar />
        <main className="page profile profile--empty">
          <div className="empty-state-card">
            <h1 className="t-h2">No encontramos este servicio</h1>
            <Button variant="ghost" to="/dashboard">
              ← Volver al inicio
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const options = provider.categories.map((id) => ({ value: id, label: getCategory(id).optionLabel }));
  const selectedOffer = isCategory(service)
    ? OFFERS.find((offer) => offer.providerId === provider.id && offer.category === service)
    : undefined;
  const firstName = provider.name.replace(/^(Dra?\.)\s+/, '').split(' ')[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!provider) return;

    const next: Errors = {};
    if (!service) next.service = 'Selecciona un servicio.';
    if (!date) next.date = 'Selecciona una fecha disponible.';
    if (!accepted) next.terms = 'Debes aceptar las condiciones y términos de uso.';
    setErrors(next);
    if (next.service || next.date || next.terms || !date || !isCategory(service)) return;

    setSubmitting(true);
    try {
      await createBooking({ providerId: provider.id, category: service, date: toISODate(date) });
      const titlePrefix = provider.name.startsWith('Dra.')
        ? 'la Dra. '
        : provider.name.startsWith('Dr.')
          ? 'el Dr. '
          : '';
      navigate('/dashboard', {
        replace: true,
        state: {
          bookingAlert: {
            title: 'Reserva creada correctamente',
            message: `Tu cita con ${titlePrefix}${firstName} está confirmada.`,
          },
        },
      });
    } catch {
      setErrors({ form: 'No pudimos confirmar tu reserva. Inténtalo de nuevo.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="screen">
      <NavBar />
      <main className="page profile">
        <div className="profile__header">
          <h1 className="t-h2 profile__page-title">Reserva de servicio</h1>
          <div className="profile__back">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              ← Volver atrás
            </Button>
          </div>
        </div>

        <div className="profile__layout">
          <section className="profile__overview" aria-labelledby="provider-name">
            <img className="profile__photo" src={photo} alt={`Foto de ${provider.name}`} />

            <div className="profile__summary">
              <div className="profile__identity">
                <h2 id="provider-name" className="t-h2">
                  {provider.name}
                </h2>
                <p className="t-body profile__specialty">{provider.specialty}</p>
              </div>
              <div className="profile__rating">
                <Rating rating={provider.rating} reviews={provider.reviews} />
              </div>
              <ul className="profile__badges" aria-label="Servicios que ofrece">
                {provider.categories.map((id) => (
                  <li key={id}>
                    <ServiceBadge category={id} size="md" />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="profile__booking-card" aria-labelledby="booking-form-title">
            <h2 id="booking-form-title" className="t-h3 profile__booking-title">
              Detalles de tu reserva
            </h2>

            <form className="profile__form" onSubmit={handleSubmit} noValidate>
              <SelectField
                label="Tipo de servicio"
                options={options}
                value={service}
                onChange={setService}
                help="Elige el cuidado que necesita."
                error={errors.service}
              />
              <DateField
                label="Fecha de la reserva"
                value={date}
                onChange={setDate}
                minDate={new Date()}
                help="Selecciona una fecha disponible."
                error={errors.date}
              />

              {selectedOffer && (
                <div className="profile__price-summary" aria-live="polite">
                  <span className="t-label profile__price-label">Tarifa por servicio</span>
                  <strong className="profile__price-value">
                    {formatCOP(selectedOffer.pricePerHour)} <span>/ hora</span>
                  </strong>
                </div>
              )}

              <Checkbox checked={accepted} onChange={(e) => setAccepted(e.target.checked)} error={errors.terms}>
                Acepto las condiciones y términos de uso
              </Checkbox>

              {errors.form && (
                <p className="form-error" role="alert">
                  {errors.form}
                </p>
              )}

              <div className="profile__submit">
                <Button type="submit" fullWidth disabled={submitting}>
                  {submitting ? 'Reservando…' : 'Reservar'}
                </Button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

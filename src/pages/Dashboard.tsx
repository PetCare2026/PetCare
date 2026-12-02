import { useEffect, useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import iconSearch from '../assets/icons/search.svg';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { NavBar } from '../components/NavBar';
import { NearbyServiceCard } from '../components/NearbyServiceCard';
import { CATEGORIES } from '../data/categories';
import { PROVIDERS } from '../data/providers';
import './pages.css';

type BookingAlert = {
  title: string;
  message: string;
};

type DashboardLocationState = {
  bookingAlert?: BookingAlert;
};

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [bookingAlert, setBookingAlert] = useState<BookingAlert | null>(
    () => (location.state as DashboardLocationState | null)?.bookingAlert ?? null,
  );

  useEffect(() => {
    const stateAlert = (location.state as DashboardLocationState | null)?.bookingAlert;
    if (!stateAlert) return;

    setBookingAlert(stateAlert);
    // Limpiar el state de la ruta evita que la alerta vuelva a mostrarse al recargar.
    navigate(`${location.pathname}${location.search}`, { replace: true, state: null });
  }, [location.pathname, location.search, location.state, navigate]);

  useEffect(() => {
    if (!bookingAlert) return;
    const timeoutId = window.setTimeout(() => setBookingAlert(null), 6000);
    return () => window.clearTimeout(timeoutId);
  }, [bookingAlert]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/resultados?q=${encodeURIComponent(q)}` : '/resultados');
  }

  return (
    <div className="screen">
      <NavBar />
      {bookingAlert && (
        <div className="floating-alert">
          <Alert title={bookingAlert.title} onDismiss={() => setBookingAlert(null)}>
            {bookingAlert.message}
          </Alert>
        </div>
      )}
      <main className="page dashboard">
        <form className="dashboard__search" role="search" onSubmit={handleSearch}>
          <Field
            label="Buscar servicio"
            name="q"
            type="search"
            icon={iconSearch}
            placeholder="Servicio o profesional"
            help="Busca por especialidad o ubicación."
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="dashboard__content">
          <section className="dashboard__services" aria-labelledby="services-title">
            <h2 id="services-title" className="t-h3 dashboard__services-title">
              Principales servicios
            </h2>

            <nav className="dashboard__categories" aria-label="Categorías de servicio">
              {CATEGORIES.map((category) => (
                <Button key={category.id} variant="secondary" to={`/resultados?categoria=${category.id}`}>
                  {category.label}
                </Button>
              ))}
            </nav>

            <Button size="lg" fullWidth className="dashboard__urgent-btn" to="/resultados?urgencia=1">
              Buscar atención de urgencia
            </Button>
          </section>

          <section className="dashboard__nearby" aria-labelledby="nearby-title">
            <h2 id="nearby-title" className="t-h3">
              Cerca de ti
            </h2>
            <ul className="card-list">
              {PROVIDERS.map((provider) => (
                <li key={provider.id}>
                  <NearbyServiceCard provider={provider} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}

import { useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { NavBar } from '../components/NavBar';
import { ServiceResultCard } from '../components/ServiceResultCard';
import { CATEGORIES, getCategory, isCategory } from '../data/categories';
import { OFFERS, getProvider } from '../data/providers';
import { normalize } from '../lib/format';
import './pages.css';

export default function Results() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const categoryParam = params.get('categoria');
  const category = isCategory(categoryParam) ? categoryParam : null;
  const urgent = params.get('urgencia') === '1';
  const rawQuery = (params.get('q') ?? '').trim();
  const q = normalize(rawQuery);

  const offers = useMemo(
    () =>
      OFFERS.filter((offer) => {
        if (category && offer.category !== category) return false;
        // Urgencia: solo atención veterinaria
        if (urgent && offer.category !== 'veterinaria') return false;
        if (q) {
          const haystack = normalize(
            [offer.name, getCategory(offer.category).label, getProvider(offer.providerId)?.name ?? ''].join(' '),
          );
          if (!haystack.includes(q)) return false;
        }
        return true;
      }),
    [category, urgent, q],
  );

  const hasFilters = Boolean(category || urgent || rawQuery);
  const activeLabels = [
    urgent ? 'Atención de urgencia' : null,
    category ? getCategory(category).label : null,
    rawQuery ? `Búsqueda: «${rawQuery}»` : null,
  ].filter(Boolean);
  const countLabel = `${offers.length} ${offers.length === 1 ? 'servicio disponible' : 'servicios disponibles'}`;

  return (
    <div className="screen">
      <NavBar />
      <main className="page results">
        <div className="results__top">
          <div className="results__header">
            <div className="results__title-group">
              <h1 className="t-h2">Resultados</h1>
              <p className="t-label results__subtitle" role="status">
                {activeLabels.length > 0 ? `${activeLabels.join(' · ')} · ${countLabel}` : countLabel}
              </p>
            </div>
            <Button variant="ghost" onClick={() => navigate(-1)}>
              ← Volver atrás
            </Button>
          </div>

          <nav className="results__filters" aria-label="Filtrar por categoría">
            <Link
              to="/resultados"
              className={`results__filter-chip${!hasFilters ? ' is-active' : ''}`}
              aria-current={!hasFilters ? 'page' : undefined}
            >
              Todos
            </Link>
            {CATEGORIES.map((item) => {
              const isActive = category === item.id && !urgent && !rawQuery;
              return (
                <Link
                  key={item.id}
                  to={`/resultados?categoria=${item.id}`}
                  className={`results__filter-chip${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/resultados?urgencia=1"
              className={`results__filter-chip${urgent && !category && !rawQuery ? ' is-active' : ''}`}
              aria-current={urgent && !category && !rawQuery ? 'page' : undefined}
            >
              Urgencia
            </Link>
          </nav>
        </div>

        {offers.length > 0 ? (
          <ul className="card-list card-list--results" aria-label="Servicios encontrados">
            {offers.map((offer) => (
              <li key={offer.id}>
                <ServiceResultCard offer={offer} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state-card" role="status">
            <p className="empty-state">
              No encontramos servicios con esos criterios. Prueba con otra búsqueda.
            </p>
            {hasFilters && (
              <Button variant="secondary" to="/resultados">
                Ver todos los servicios
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

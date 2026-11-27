import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { NavBar } from '../components/NavBar';
import { ServiceResultCard } from '../components/ServiceResultCard';
import { getCategory, isCategory } from '../data/categories';
import { OFFERS, getProvider } from '../data/providers';
import { normalize } from '../lib/format';
import './pages.css';

export default function Results() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const categoryParam = params.get('categoria');
  const category = isCategory(categoryParam) ? categoryParam : null;
  const urgent = params.get('urgencia') === '1';
  const q = normalize(params.get('q') ?? '').trim();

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

  return (
    <div className="screen">
      <NavBar />
      <main className="page results">
        <div className="results__header">
          <h1 className="t-h2">Resultados</h1>
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Volver atrás
          </Button>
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
          <p className="empty-state" role="status">
            No encontramos servicios con esos criterios. Prueba con otra búsqueda.
          </p>
        )}
      </main>
    </div>
  );
}

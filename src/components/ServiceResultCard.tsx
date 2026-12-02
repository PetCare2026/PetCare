import photo from '../assets/images/service-photo.png';
import { getProvider, type ServiceOffer } from '../data/providers';
import { formatCOP } from '../lib/format';
import { Button } from './Button';
import { Rating } from './Rating';
import { ServiceBadge } from './ServiceBadge';
import './ServiceResultCard.css';

/** Tarjeta de la pantalla Resultados: foto, categoría, nombre, proveedor, reseñas, precio y "Reservar". */
export function ServiceResultCard({ offer }: { offer: ServiceOffer }) {
  const provider = getProvider(offer.providerId);

  return (
    <article className="pc-result">
      <img className="pc-result__photo" src={photo} alt="" />
      <div className="pc-result__body">
        <div className="pc-result__top">
          <ServiceBadge category={offer.category} size="sm" />
          <div className="pc-result__heading">
            <h3 className="pc-result__name">{offer.name}</h3>
            {provider && <p className="pc-result__provider">{provider.name}</p>}
          </div>
          <Rating rating={offer.rating} reviews={offer.reviews} />
        </div>
        <div className="pc-result__bottom">
          <p className="pc-result__price">
            {formatCOP(offer.pricePerHour)} <span>/ hora</span>
          </p>
          <Button
            size="sm"
            to={`/servicios/${offer.providerId}?servicio=${offer.category}`}
            aria-label={`Reservar ${offer.name}`}
          >
            Reservar
          </Button>
        </div>
      </div>
    </article>
  );
}

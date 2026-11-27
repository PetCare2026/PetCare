import { Link } from 'react-router-dom';
import photo from '../assets/images/service-photo.png';
import type { Provider } from '../data/providers';
import { Rating } from './Rating';
import './NearbyServiceCard.css';

/**
 * PetCare/NearbyServiceCard: resumen horizontal para "Cerca de ti".
 * Sin precio ni botón; la tarjeta completa es un único enlace al detalle.
 */
export function NearbyServiceCard({ provider }: { provider: Provider }) {
  return (
    <Link className="pc-nearby" to={`/servicios/${provider.id}`}>
      <img className="pc-nearby__photo" src={photo} alt="" />
      <div className="pc-nearby__summary">
        <h3 className="pc-nearby__name">{provider.name}</h3>
        <p className="pc-nearby__specialty">{provider.specialty}</p>
        <Rating rating={provider.rating} reviews={provider.reviews} />
      </div>
    </Link>
  );
}

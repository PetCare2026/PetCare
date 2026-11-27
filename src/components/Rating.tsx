import iconStar from '../assets/icons/star.svg';
import './Rating.css';

type RatingProps = { rating: string; reviews: string };

/** Estrella + nota + número de reseñas (Rating & reviews). */
export function Rating({ rating, reviews }: RatingProps) {
  return (
    <div className="pc-rating">
      <img src={iconStar} alt="" width={20} height={20} />
      <span className="pc-rating__score">{rating}</span>
      <span className="pc-rating__count">{reviews}</span>
    </div>
  );
}

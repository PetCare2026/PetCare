import { getCategory, type ServiceCategory } from '../data/categories';
import './ServiceBadge.css';

type ServiceBadgeProps = {
  category: ServiceCategory;
  /** `sm` (22px) en tarjetas de resultados, `md` (31px) en el perfil. */
  size?: 'sm' | 'md';
};

/** PetCare/ServiceBadge: informativo, no interactivo. Icono decorativo + nombre visible. */
export function ServiceBadge({ category, size = 'md' }: ServiceBadgeProps) {
  const { label, icon } = getCategory(category);
  return (
    <span className={`pc-badge pc-badge--${category} pc-badge--${size}`}>
      <img src={icon} alt="" width={18} height={18} />
      {label}
    </span>
  );
}

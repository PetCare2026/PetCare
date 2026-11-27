import iconVeterinaria from '../assets/icons/veterinaria.svg';
import iconPeluqueria from '../assets/icons/peluqueria.svg';
import iconPaseo from '../assets/icons/paseo.svg';
import iconHospedaje from '../assets/icons/hospedaje.svg';

export type ServiceCategory = 'veterinaria' | 'peluqueria' | 'paseo' | 'hospedaje';

export type CategoryInfo = {
  id: ServiceCategory;
  /** Texto en badges y en los botones del dashboard. */
  label: string;
  /** Texto en el menú de selección de "Tipo de servicio". */
  optionLabel: string;
  icon: string;
};

// En Figma la categoría de alojamiento se llama "Cuidado" en badges/dashboard
// y "Hospedaje" en el menú de selección; se conservan ambos textos.
export const CATEGORIES: CategoryInfo[] = [
  { id: 'veterinaria', label: 'Veterinaria', optionLabel: 'Veterinaria', icon: iconVeterinaria },
  { id: 'peluqueria', label: 'Peluquería', optionLabel: 'Peluquería', icon: iconPeluqueria },
  { id: 'paseo', label: 'Paseo', optionLabel: 'Paseo', icon: iconPaseo },
  { id: 'hospedaje', label: 'Cuidado', optionLabel: 'Hospedaje', icon: iconHospedaje },
];

export function getCategory(id: ServiceCategory): CategoryInfo {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) throw new Error(`Categoría desconocida: ${id}`);
  return category;
}

export function isCategory(value: string | null): value is ServiceCategory {
  return CATEGORIES.some((c) => c.id === value);
}

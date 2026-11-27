import type { ServiceCategory } from './categories';

/**
 * Datos de ejemplo tomados del diseño de Figma.
 * Reemplazar por llamadas a la API cuando el backend esté disponible.
 */
export type Provider = {
  id: string;
  name: string;
  specialty: string;
  categories: ServiceCategory[];
  rating: string;
  reviews: string;
};

export type ServiceOffer = {
  id: string;
  providerId: string;
  name: string;
  category: ServiceCategory;
  rating: string;
  reviews: string;
  pricePerHour: number;
};

export const PROVIDERS: Provider[] = [
  {
    id: 'lucia-martinez',
    name: 'Dra. Lucía Martínez',
    specialty: 'Veterinaria',
    categories: ['veterinaria', 'peluqueria'],
    rating: '4,9',
    reviews: '(128 reseñas)',
  },
  {
    id: 'andres-rojas',
    name: 'Dr. Andrés Rojas',
    specialty: 'Veterinaria',
    categories: ['veterinaria'],
    rating: '4,8',
    reviews: '(64 reseñas)',
  },
];

export const OFFERS: ServiceOffer[] = [
  {
    id: 'consulta-domicilio',
    providerId: 'lucia-martinez',
    name: 'Consulta veterinaria a domicilio',
    category: 'veterinaria',
    rating: '4,9',
    reviews: '(128 reseñas)',
    pricePerHour: 60000,
  },
  {
    id: 'corte-de-pelo',
    providerId: 'lucia-martinez',
    name: 'Corte de pelo',
    category: 'peluqueria',
    rating: '4,9',
    reviews: '(14 reseñas)',
    pricePerHour: 40000,
  },
  {
    id: 'paseo-caninos',
    providerId: 'lucia-martinez',
    name: 'Paseo a caninos',
    category: 'paseo',
    rating: '4,9',
    reviews: '(+200 reseñas)',
    pricePerHour: 20000,
  },
  {
    id: 'cuidado-temporal',
    providerId: 'lucia-martinez',
    name: 'Cuidado temporal',
    category: 'hospedaje',
    rating: '4,9',
    reviews: '(128 reseñas)',
    pricePerHour: 60000,
  },
];

export function getProvider(id: string | undefined): Provider | undefined {
  return PROVIDERS.find((p) => p.id === id);
}

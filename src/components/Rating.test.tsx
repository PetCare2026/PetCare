import { render, screen } from '@testing-library/react';
import { Rating } from './Rating';

describe('Rating', () => {
  it('muestra la nota y el número de reseñas', () => {
    render(<Rating rating="4,9" reviews="(128 reseñas)" />);
    expect(screen.getByText('4,9')).toBeInTheDocument();
    expect(screen.getByText('(128 reseñas)')).toBeInTheDocument();
  });
});

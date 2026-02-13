import { describe, it, expect } from 'vitest';
import { render, screen } from '../../__tests__/test-utils';
import NotFound from '../NotFound';

describe('NotFound', () => {
  it('should render with correct layout structure', () => {
    const { container } = render(<NotFound />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should display the not found message', () => {
    render(<NotFound />);
    const heading = screen.getByRole('heading', { name: 'Page Not Found' });
    expect(heading).toBeInTheDocument();
  });
});

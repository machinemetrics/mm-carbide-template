import { describe, it, expect } from 'vitest';
import { render, screen } from '../../__tests__/test-utils';
import Home from '../Home';

describe('Home', () => {
  it('should render with correct layout structure', () => {
    const { container } = render(<Home />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should display the welcome heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { name: 'Happy Coding' });
    expect(heading).toBeInTheDocument();
  });
});

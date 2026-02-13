import { describe, it, expect } from 'vitest';
import { render, screen } from '../../__tests__/test-utils';
import Nav from '../Nav';

describe('Nav', () => {
  it('should render with correct layout structure', () => {
    const { container } = render(<Nav />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should display the project name as heading', () => {
    render(<Nav />);
    const heading = screen.getByRole('heading', { name: 'mm-carbide-app' });
    expect(heading).toBeInTheDocument();
  });
});

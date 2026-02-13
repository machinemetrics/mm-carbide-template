import { describe, it, expect } from 'vitest';
import { render } from '../../__tests__/test-utils';
import Palette from '../palette';

const ColorModeTestComponent = () => (
  <div
    className="bg-[var(--background)] text-[var(--foreground)] p-4"
    style={{
      backgroundColor: Palette.Grey100,
      color: Palette.Grey700,
    }}
  >
    Theme colors applied
  </div>
);

describe('Color Mode Integration', () => {
  it('should render component with theme-responsive colors', () => {
    const { container } = render(<ColorModeTestComponent />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should use different colors for light and dark modes', () => {
    const colorDifferences = {
      backgroundsDifferent: Palette.Grey100 !== Palette.Grey900,
      textColorsDifferent: Palette.Grey700 !== Palette.White,
      lightBg: Palette.Grey100,
      darkBg: Palette.Grey900,
    };
    expect(colorDifferences).toMatchSnapshot();
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from './test-utils';
import { useMMAppParams } from '@machinemetrics/mm-react-tools';
import App from '../App';

const setTheme = vi.fn();

vi.mock('next-themes', () => ({
  useTheme: vi.fn(() => ({
    setTheme,
    theme: 'light',
    resolvedTheme: 'light', // Simulate next-themes being mounted
  })),
}));

vi.mock('@machinemetrics/mm-react-tools', () => ({
  useMMAppParams: vi.fn(() => ({ colorMode: 'test-color-mode' })),
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render with correct layout structure', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should display navigation and home page content', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'mm-carbide-app' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Happy Coding' }),
    ).toBeInTheDocument();
  });

  describe('color mode switching', () => {
    it('should set color mode to light when no color mode provided', () => {
      vi.mocked(useMMAppParams).mockReturnValue({ colorMode: undefined });
      render(<App />);
      expect(setTheme).toHaveBeenCalledWith('light');
    });

    it('should set color mode when color mode is provided', () => {
      vi.mocked(useMMAppParams).mockReturnValue({ colorMode: 'dark' });
      render(<App />);
      expect(setTheme).toHaveBeenCalledWith('dark');
    });

    it('should handle light mode parameter correctly', () => {
      vi.mocked(useMMAppParams).mockReturnValue({ colorMode: 'light' });
      render(<App />);
      expect(setTheme).toHaveBeenCalledWith('light');
    });

    it('should handle dark mode parameter correctly', () => {
      vi.mocked(useMMAppParams).mockReturnValue({ colorMode: 'dark' });
      render(<App />);
      expect(setTheme).toHaveBeenCalledWith('dark');
    });

    it('should call setTheme exactly once per render', () => {
      vi.mocked(useMMAppParams).mockReturnValue({ colorMode: 'dark' });
      render(<App />);
      expect(setTheme).toHaveBeenCalledTimes(1);
    });
  });
});

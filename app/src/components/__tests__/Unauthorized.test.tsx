import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '../../__tests__/test-utils';
import Unauthorized from '../Unauthorized';

// Mock react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }: { children: React.ReactNode }) => children,
  useNavigate: () => mockNavigate,
}));

// Mock mm-react-tools
const mockLogout = vi.fn();
vi.mock('@machinemetrics/mm-react-tools', () => ({
  useMMAuth: () => ({ logout: mockLogout }),
}));

describe('Unauthorized', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<Unauthorized />);
    expect(screen.getByText('Unauthorized')).toBeInTheDocument();
  });

  it('displays unauthorized message and login button', () => {
    render(<Unauthorized />);
    expect(screen.getByText('Unauthorized')).toBeInTheDocument();
    expect(screen.getByText('Log In')).toBeInTheDocument();
  });

  it('calls logout and navigate when login button is clicked', () => {
    render(<Unauthorized />);
    fireEvent.click(screen.getByText('Log In'));
    expect(mockLogout).toHaveBeenCalledOnce();
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});

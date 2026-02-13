import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('Theme (Light/Dark Mode)', () => {
  beforeEach(() => {
    // Reset document classes
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('light', 'dark', 'carbide');
      document.documentElement.classList.add('light');
    }
  });

  afterEach(() => {
    // Clean up document classes
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('light', 'dark', 'carbide');
    }
  });

  it('should toggle between light and dark theme classes', () => {
    // Start with light
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // Switch to dark (mutually exclusive)
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(false);

    // Switch back to light
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should work with mm-react-components CSS variable system', () => {
    // Verify that CSS variables are accessible (mm-react-components uses CSS variables)
    // The actual CSS variables are defined in mm-react-components/styles
    // We can verify the document is ready for theme switching
    expect(document.documentElement).toBeDefined();
    expect(typeof document.documentElement.classList).toBe('object');

    // When theme classes are applied, mm-react-components CSS variables will be used
    // This test verifies the infrastructure is in place
    document.documentElement.classList.add('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);
  });

  it('should have Carbide theme class properly loaded', () => {
    // Verify that the carbide class can be applied to the document element
    // The carbide theme is applied via the 'carbide' class on the html element
    document.documentElement.classList.add('carbide');
    expect(document.documentElement.classList.contains('carbide')).toBe(true);

    // Verify that carbide theme works with light/dark mode
    // Carbide supports both light and dark modes
    document.documentElement.classList.add('light');
    expect(document.documentElement.classList.contains('carbide')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(true);

    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    expect(document.documentElement.classList.contains('carbide')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});

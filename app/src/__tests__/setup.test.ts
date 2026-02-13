import { describe, it, expect } from 'vitest';

describe('Test Setup', () => {
  it('should be able to run basic tests', () => {
    expect(true).toBe(true);
  });

  it('should have globals available', () => {
    expect(describe).toBeDefined();
    expect(it).toBeDefined();
    expect(expect).toBeDefined();
  });

  it('should support basic assertions', () => {
    expect(1 + 1).toBe(2);
    expect('hello').toContain('ell');
    expect([1, 2, 3]).toHaveLength(3);
  });
});

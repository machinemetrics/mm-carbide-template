import { describe, it, expect } from 'vitest';
import Palette from '../palette';

describe('Palette', () => {
  it('should match snapshot', () => {
    expect(Palette).toMatchSnapshot();
  });
});

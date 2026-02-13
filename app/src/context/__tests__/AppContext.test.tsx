import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import React from 'react';
import { AppContext, AppContextValue } from '../AppContext';

describe('AppContext', () => {
  it('should provide undefined by default', () => {
    const { result } = renderHook(() => React.useContext(AppContext));
    expect(result.current).toBeUndefined();
  });

  it('should provide custom context value when provided', () => {
    const contextValue: AppContextValue = {
      company: 'Test Company',
      timeZone: 'America/New_York',
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
    );

    const { result } = renderHook(() => React.useContext(AppContext), {
      wrapper,
    });
    expect(result.current).toEqual(contextValue);
  });
});

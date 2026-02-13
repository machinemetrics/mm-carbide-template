import React from 'react';
import { vi } from 'vitest';

export interface MMProviderProps {
  children: React.ReactNode;
  clientId: string;
  clientSecret: string;
  scope: string;
  releaseStage: string;
  urls: {
    [key: string]: string;
  };
}

export interface MMAuthResult {
  logout: () => void;
}

export interface MMAppParamsResult {
  colorMode?: string;
}

export const MMProvider: React.FC<MMProviderProps> = ({ children }) =>
  children as React.ReactElement;

export const PrivateLayout: React.FC = () =>
  React.createElement(
    'div',
    { 'data-testid': 'private-layout' },
    'Private Layout',
  );

export const useMMAuth = (): MMAuthResult => ({
  logout: vi.fn(),
});

export const useMMAppParams = (): MMAppParamsResult => ({
  colorMode: 'light',
});

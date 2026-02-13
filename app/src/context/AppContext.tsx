import React from 'react';

export interface AppContextValue {
  company?: string;
  timeZone?: string;
}

export const AppContext = React.createContext<AppContextValue | undefined>(
  undefined,
);

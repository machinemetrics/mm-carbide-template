import React, { useMemo, ReactNode } from 'react';
import { gql, useQuery } from '@apollo/client';
import { AppContext } from './AppContext';

interface Company {
  name: string;
  timeZone: string;
}

interface CompaniesQueryResult {
  companies: Company[];
}

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const { data } = useQuery<CompaniesQueryResult>(gql`
    query {
      companies {
        name
        timeZone
      }
    }
  `);

  const context = useMemo(
    () => ({
      company: data?.companies[0]?.name,
      timeZone: data?.companies[0]?.timeZone,
    }),
    [data],
  );

  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
};

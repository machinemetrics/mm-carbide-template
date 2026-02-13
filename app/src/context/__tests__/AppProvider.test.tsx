import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../__tests__/test-utils';
import { OperationVariables, QueryResult, useQuery } from '@apollo/client';
import React from 'react';
import { AppProvider } from '../AppProvider';
import { AppContext } from '../AppContext';

// Mock Apollo Client
vi.mock('@apollo/client', () => ({
  gql: vi.fn(),
  useQuery: vi.fn(),
}));

describe('AppProvider', () => {
  const TestConsumer = () => {
    const context = React.useContext(AppContext);
    return (
      <div>
        <span data-testid="company">{context?.company || 'No Company'}</span>
        <span data-testid="timezone">{context?.timeZone || 'No Timezone'}</span>
      </div>
    );
  };

  it('provides context value from GraphQL data', () => {
    vi.mocked(useQuery).mockReturnValue({
      data: {
        companies: [{ name: 'Test Company', timeZone: 'America/New_York' }],
      },
      loading: false,
      error: null,
    } as unknown as QueryResult<unknown, OperationVariables>);

    render(
      <AppProvider>
        <TestConsumer />
      </AppProvider>,
    );

    expect(screen.getByTestId('company')).toHaveTextContent('Test Company');
    expect(screen.getByTestId('timezone')).toHaveTextContent(
      'America/New_York',
    );
  });

  it('handles empty data gracefully', () => {
    vi.mocked(useQuery).mockReturnValue({
      data: null,
      loading: false,
      error: null,
    } as unknown as QueryResult<unknown, OperationVariables>);

    render(
      <AppProvider>
        <TestConsumer />
      </AppProvider>,
    );

    expect(screen.getByTestId('company')).toHaveTextContent('No Company');
    expect(screen.getByTestId('timezone')).toHaveTextContent('No Timezone');
  });

  it('handles missing companies array', () => {
    vi.mocked(useQuery).mockReturnValue({
      data: { companies: [] },
      loading: false,
      error: null,
    } as unknown as QueryResult<unknown, OperationVariables>);

    render(
      <AppProvider>
        <TestConsumer />
      </AppProvider>,
    );

    expect(screen.getByTestId('company')).toHaveTextContent('No Company');
    expect(screen.getByTestId('timezone')).toHaveTextContent('No Timezone');
  });
});

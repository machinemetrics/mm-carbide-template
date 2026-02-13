import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MMProvider, PrivateLayout } from '@machinemetrics/mm-react-tools';
import ErrorBoundary from './components/ErrorBoundary';
import { Route, Routes } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import './index.css';
import App from './App';
import Unauthorized from './components/Unauthorized';
import { AppProvider } from './context/AppProvider';

interface Config {
  clientId: string;
  clientSecret: string;
  releaseStage: string;
  urls: {
    [key: string]: string;
  };
}

const Main: React.FC = () => {
  const [config, setConfig] = useState<Config | undefined>();

  useEffect(() => {
    (async () => {
      const res = await fetch('/default.json');
      const data: Config = await res.json();
      setConfig(data);
    })();
  }, []);

  if (!config) {
    return null;
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      // @ts-expect-error - storageKey is not typed correctly in next-themes to disable theme storage
      storageKey={null}
    >
      <ErrorBoundary>
        <MMProvider
          clientId={config.clientId}
          clientSecret={config.clientSecret}
          scope={'reporting'}
          releaseStage={config.releaseStage}
          urls={config.urls}
        >
          <Routes>
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route element={<PrivateLayout />}>
              <Route
                path="*"
                element={
                  <AppProvider>
                    <App />
                  </AppProvider>
                }
              />
            </Route>
          </Routes>
        </MMProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const root = createRoot(rootElement);
root.render(<Main />);

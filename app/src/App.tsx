import React, { useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { useMMAppParams } from '@machinemetrics/mm-react-tools';
import Nav from './components/Nav';
import NotFound from './components/NotFound';
import Home from './components/Home';

const App: React.FC = () => {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const { colorMode } = useMMAppParams();
  const lastColorModeRef = useRef<string | undefined>(undefined);
  const hasInitializedRef = useRef(false);

  useEffect(() => {
    // Wait for next-themes to be mounted, then sync with parent's colorMode
    if (resolvedTheme === undefined) {
      return;
    }

    const targetTheme = colorMode || 'light';
    const shouldUpdate =
      !hasInitializedRef.current ||
      lastColorModeRef.current !== colorMode ||
      theme !== targetTheme;

    if (shouldUpdate) {
      hasInitializedRef.current = true;
      lastColorModeRef.current = colorMode;
      setTheme(targetTheme);
    }
  }, [colorMode, setTheme, theme, resolvedTheme]);

  return (
    <div className="flex flex-col h-screen">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;

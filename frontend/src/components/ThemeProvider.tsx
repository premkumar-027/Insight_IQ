'use client';

import { useEffect } from 'react';
import { useDataStore } from '../store/useDataStore';

export default function ThemeProvider({ children }: { children?: React.ReactNode }) {
  const { themeMode } = useDataStore();

  useEffect(() => {
    const root = window.document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [themeMode]);

  return <>{children}</>;
}

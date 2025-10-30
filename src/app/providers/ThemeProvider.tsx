import type { PropsWithChildren } from 'react';
import { useMemo } from 'react';

import { ThemeContext, type ThemeContextValue, type ThemeMode } from '@config/theme';

const defaultTheme: ThemeMode = 'light';

const ThemeProvider = ({ children }: PropsWithChildren): JSX.Element => {
  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: defaultTheme
    }),
    []
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;

import { createContext } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface ThemeContextValue {
  theme: ThemeMode;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light'
});

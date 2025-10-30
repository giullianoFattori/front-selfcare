import type { PropsWithChildren } from 'react';
import ThemeProvider from './ThemeProvider';

const AppProvider = ({ children }: PropsWithChildren): JSX.Element => {
  return (
    <ThemeProvider>{children}</ThemeProvider>
  );
};

export default AppProvider;

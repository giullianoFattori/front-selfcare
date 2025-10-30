import React from 'react';
import ReactDOM from 'react-dom/client';

import AppProvider from './app/providers/AppProvider';
import AppRouter from './app/routes';
import '@styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Elemento root não encontrado.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AppProvider>
      <AppRouter />
    </AppProvider>
  </React.StrictMode>,
);

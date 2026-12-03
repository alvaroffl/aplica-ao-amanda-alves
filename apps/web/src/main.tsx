import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';
import { router } from './app/router';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import './i18n';
import './index.css';
import { queryClient } from './lib/query';
import { ThemeProvider, useTheme } from './providers/theme';

// O site não é mais um app instalável (PWA): remove o service worker e o
// cache que versões anteriores possam ter deixado no navegador da cliente.
if ('serviceWorker' in navigator) {
  void navigator.serviceWorker
    .getRegistrations()
    .then((regs) => regs.forEach((r) => void r.unregister()));
  if ('caches' in window)
    void caches.keys().then((keys) => keys.forEach((k) => void caches.delete(k)));
}

function ThemedToaster() {
  const { resolved } = useTheme();
  return <Toaster theme={resolved} position="top-center" richColors closeButton />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <ThemedToaster />
        </QueryClientProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
);

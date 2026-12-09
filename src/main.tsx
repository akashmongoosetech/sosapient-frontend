import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './utils/queryClient';

// react-helmet-async defers every <head> commit to requestAnimationFrame by
// default. Chrome throttles (or never fires) rAF for pages that are not the
// focused tab, which made batched prerendering capture pages before their
// title/meta/canonical/JSON-LD were written. Committing synchronously during
// the React update keeps the runtime behaviour identical for users and makes
// the head tags deterministic for scripts/prerender.mjs.
Helmet.defaultProps.defer = false;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </QueryClientProvider>
  </StrictMode>
);

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Serve cached data instantly on revisit; refetch in the background
      // only once data is older than this (React Query keeps showing the
      // cached copy while the refresh runs — no loading flash).
      staleTime: 5 * 60 * 1000,
      // Keep cached section data alive for 30 minutes so navigating
      // Dashboard -> Blogs -> Careers -> Blogs renders instantly from cache.
      gcTime: 30 * 60 * 1000,
      // Retry failed requests once with backoff
      retry: 1,
      // Don't refetch on window focus by default (reduces duplicate requests)
      refetchOnWindowFocus: false,
      // Refetch on reconnect to handle expired sessions gracefully
      refetchOnReconnect: true,
      // On revisit: show cached data immediately and refresh in background
      // (never block a warm cache with a loading state).
      refetchOnMount: 'stale-first',
    },
    mutations: {
      retry: 0,
    },
  },
});

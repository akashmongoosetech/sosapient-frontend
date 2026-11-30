import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache data for 5 minutes before considering it stale
      staleTime: 5 * 60 * 1000,
      // Keep unused cache entries for 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests once with backoff
      retry: 1,
      // Don't refetch on window focus by default (reduces duplicate requests)
      refetchOnWindowFocus: false,
      // Refetch on reconnect to handle expired sessions gracefully
      refetchOnReconnect: true,
    },
  },
});

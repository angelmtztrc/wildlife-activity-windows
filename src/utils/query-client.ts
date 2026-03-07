import {
  defaultShouldDehydrateQuery,
  isServer,
  QueryClient
} from '@tanstack/react-query';

const buildQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000 // 1 minute
      },
      dehydrate: {
        shouldDehydrateQuery: query =>
          defaultShouldDehydrateQuery(query) && query.state.status === 'pending'
      }
    }
  });

let queryClient: QueryClient | undefined = undefined;

export const getQueryClient = () => {
  if (isServer) {
    return buildQueryClient();
  } else {
    if (!queryClient) queryClient = buildQueryClient();
    return queryClient;
  }
};

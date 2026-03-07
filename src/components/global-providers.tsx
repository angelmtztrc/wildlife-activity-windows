'use client';
import { getQueryClient } from '@/utils/query-client';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';

type GlobalProvidersProps = {
  children: React.ReactNode;
};

const GlobalProviders = ({ children }: GlobalProvidersProps) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster
        theme="dark"
        position="bottom-right"
        richColors
        toastOptions={{
          classNames: {
            toast: '!rounded-none !font-mono !text-xs !uppercase'
          }
        }}
      />
      {children}
    </QueryClientProvider>
  );
};

export default GlobalProviders;

'use client';

import { Button } from '@/components';
import Input from '@/components/input';
import { useSystemAccessForm } from '@/hooks';
import { useRouter } from 'next/navigation';

const HomePage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit: onSubmit,
    formState: { errors }
  } = useSystemAccessForm();

  const handleSubmit = onSubmit(data => {
    router.push('/dashboard?username=' + encodeURIComponent(data.username));
  });

  return (
    <div className="flex items-center justify-center flex-col h-screen max-h-screen">
      <div>
        <div className="text-center space-y-2">
          <figure className="inline-flex items-center justify-center w-16 h-16 bg-card border border-border mb-4">
            <div className="w-8 h-8 border border-border relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-primary animate-pulse" />
              </div>
            </div>
          </figure>
          <h1 className="uppercase font-bold tracking-tight text-3xl">
            Wildlife Insights
          </h1>
          <p className="text-muted-foreground uppercase text-sm tracking-wider">
            Wildlife Insights using INaturalist database
          </p>
        </div>
        <hr className="bg-border w-full h-px my-6" />
        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border p-6"
        >
          <Input
            id="observer-id"
            label="> Observer ID"
            placeholder="Enter an username"
            error={errors.username?.message as string}
            {...register('username')}
          />

          <Button className="mt-6" type="submit">
            Access System
          </Button>
          <hr className="bg-border w-full h-px my-6" />
          <div className="flex gap-2 items-baseline">
            <figure className="w-2 h-2 bg-primary animate-pulse" />
            <p className="text-muted-foreground uppercase text-xs">
              Status: Online
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HomePage;

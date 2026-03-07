'use client';
import { SpeciesCard } from '@/components';
import { getObservedSpecies } from '@/services/inaturalist';

import { useQuery } from '@tanstack/react-query';

import { notFound, useParams } from 'next/navigation';
import { useMemo } from 'react';

const DashboardPage = () => {
  const params = useParams<{ username: string }>();

  const username = useMemo(() => params.username, [params]);

  if (!username) notFound();

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['observed_species', username],
    queryFn: async () => getObservedSpecies(username),
    enabled: !!username,
    select: data => data.data
  });

  if (isError)
    throw new Error('An error occurred while fetching observed species.');

  if (isLoading || !isSuccess) return <div>Loading species...</div>;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8 ">
      <section className="grid grid-cols-3 gap-4">
        <div className="border border-border p-6 bg-card">
          <p className="uppercase text-muted-foreground text-sm">
            Total species
          </p>
          <p className="text-primary font-bold text-3xl mt-2">
            {data.total_results}
          </p>
          <p className="text-xs text-muted-foreground uppercase">Observed</p>
        </div>
        <div className="border border-border p-6 bg-card">
          <p className="uppercase text-muted-foreground text-sm">
            Total observations
          </p>
          <p className="text-primary font-bold text-3xl mt-2">231</p>
          <p className="text-xs text-muted-foreground uppercase">Submitted</p>
        </div>
        <div className="border border-border p-6 bg-card">
          <p className="uppercase text-muted-foreground text-sm">
            Latest observation
          </p>
          <p className="text-primary font-bold text-3xl mt-2">10 March, 2025</p>
          <p className="text-xs text-muted-foreground uppercase">
            Submitted date
          </p>
        </div>
      </section>
      <section className="">
        <div className="border-b border-border pb-4 flex items-center justify-between">
          <h2 className="uppercase text-foreground font-bold text-xl">
            Species overview
          </h2>
          <div className="py-1 px-2 border border-border bg-card uppercase text-xs text-primary">
            {data.results.length} recorded species
          </div>
        </div>
        <ul className="grid grid-cols-3 gap-4 mt-6">
          {data.results.map(specie => (
            <SpeciesCard key={specie.taxon.id} data={specie} />
          ))}
        </ul>
      </section>
    </div>
  );
};

export default DashboardPage;

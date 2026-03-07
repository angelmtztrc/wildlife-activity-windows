'use client';

import { getObservedSpecies, getSpeciesDetails } from '@/services/inaturalist';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const SpeciesDashboardPage = () => {
  const params = useParams<{ username: string; speciesId: string }>();

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['species', params.speciesId],
    queryFn: async () => getSpeciesDetails(Number(params.speciesId)),
    enabled: !!params.speciesId,
    select: data => data.data.results[0]
  });

  if (isError) throw new Error('Failed to load species data');
  if (isLoading || !isSuccess) return <div>Loading species...</div>;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <section className="grid grid-cols-12 gap-6">
        <div className="col-span-8 border border-border bg-card ">
          <div className="relative overflow-hidden aspect-12/5">
            <Image
              fill
              src={data.default_photo.medium_url}
              alt={data.default_photo.attribution}
              className="object-cover object-center"
            />
          </div>
          <div className="p-6">
            <h2 className="text-foreground font-bold uppercase text-xl">
              {data.name}
            </h2>
            <p className="text-muted-foreground uppercase text-sm italic">
              {data.preferred_common_name}
            </p>
          </div>
        </div>
        <div className="col-span-4">
          <div className="border border-border bg-card">hello world!</div>
        </div>
      </section>
    </div>
  );
};

export default SpeciesDashboardPage;

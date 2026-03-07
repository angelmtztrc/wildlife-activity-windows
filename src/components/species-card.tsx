'use client';

import { ISpecies } from '@/types';
import { EyeIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type SpeciesCardProps = {
  data: ISpecies;
};

const SpeciesCard = ({ data }: SpeciesCardProps) => {
  const pathname = usePathname();

  return (
    <li className="border border-border group hover:border-primary transition-colors duration-200 ease-in bg-card">
      <Link href={`${pathname}/${data.taxon.id}`}>
        <div className="relative aspect-video overflow-hidden">
          <Image
            fill
            src={data.taxon.default_photo.medium_url}
            alt={data.taxon.default_photo.attribution}
            className="object-cover group-hover:scale-110 transition-transform duration-200 ease-in"
          />
        </div>

        <div className="p-4 space-y-3">
          <div>
            <p className="text-foreground font-bold uppercase text-lg">
              {data.taxon.preferred_common_name}
            </p>
            <p className="text-muted-foreground uppercase text-xs italic">
              {data.taxon.name}
            </p>
          </div>
          <div className="flex items-center gap-2 pt-3 border-t border-border">
            <EyeIcon className="w-4 h-4 text-primary" />
            <p className="uppercase">
              <span className="font-bold">{data.count} </span>
              <span className="text-xs text-muted-foreground">
                observations
              </span>
            </p>
          </div>
        </div>
      </Link>
    </li>
  );
};

export default SpeciesCard;

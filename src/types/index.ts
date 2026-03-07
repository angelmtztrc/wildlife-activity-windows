export interface IResponse<T> {
  total_results: number;
  page: number;
  per_page: number;
  results: T;
}

export interface ISpecies {
  count: number;
  taxon: ITaxon;
}

export interface ITaxon {
  id: number;
  name: string;
  preferred_common_name: string;
  default_photo: {
    url: string;
    medium_url: string;
    attribution: string;
  };
}

export type IGetSpeciesResponse = IResponse<ISpecies[]>;

export type IGetSpeciesDetailsResponse = IResponse<ITaxon[]>;

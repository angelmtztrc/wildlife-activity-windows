import { IGetSpeciesDetailsResponse, IGetSpeciesResponse } from '@/types';
import axios from 'axios';

export const INATURALIST_BASE_URL = 'https://api.inaturalist.org/v1';

axios.defaults.baseURL = INATURALIST_BASE_URL;

export const getUserInformation = async (username: string) => {
  return axios.get(`/users/${encodeURIComponent(username)}`);
};

export const getObservedSpecies = async (username: string) => {
  return axios.get<IGetSpeciesResponse>(
    `/observations/species_counts?user_id=${encodeURIComponent(
      username
    )}&include_ancestors=false`
  );
};

export const getSpeciesDetails = async (id: number) => {
  return axios.get<IGetSpeciesDetailsResponse>(`/taxa?id=${id}&rank=species`);
};

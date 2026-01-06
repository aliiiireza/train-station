import type { TrainStation } from '../types';

const API_URL = 'https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw/train-stations.json';

export const fetchTrainStations = async (): Promise<TrainStation[]> => {
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch train stations: ${response.statusText}`);
  }
  
  const data = await response.json();
  return data;
};


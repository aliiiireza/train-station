import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchTrainStations } from '../api';
import type { TrainStation } from '../../types';

// Mock fetch globally
(globalThis as any).fetch = vi.fn();

describe('fetchTrainStations', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (globalThis as any).fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch and return train stations successfully', async () => {
    const mockStations: TrainStation[] = [
      {
        id: '1',
        name: 'Berlin Hauptbahnhof',
        city: 'Berlin',
        lat: 52.525,
        lng: 13.369,
      },
      {
        id: '2',
        name: 'Munich Hauptbahnhof',
        city: 'Munich',
        lat: 48.140,
        lng: 11.558,
      },
    ];

    ((globalThis as any).fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockStations,
    });

    const result = await fetchTrainStations();

    expect(result).toEqual(mockStations);
    expect((globalThis as any).fetch).toHaveBeenCalledWith(
      'https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw/train-stations.json'
    );
  });

  it('should throw an error when fetch fails', async () => {
    ((globalThis as any).fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      statusText: 'Not Found',
    });

    await expect(fetchTrainStations()).rejects.toThrow(
      'Failed to fetch train stations: Not Found'
    );
  });

  it('should throw an error when network request fails', async () => {
    ((globalThis as any).fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error('Network error')
    );

    await expect(fetchTrainStations()).rejects.toThrow('Network error');
  });
});


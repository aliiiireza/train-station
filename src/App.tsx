import { useState, useEffect } from 'react';
import { fetchTrainStations } from './services/api';
import type { TrainStation } from './types';
import Map from './components/Map';
import StationsList from './components/StationsList';
import CityFilter from './components/CityFilter';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [stations, setStations] = useState<TrainStation[]>([]);
  const [filteredStations, setFilteredStations] = useState<TrainStation[]>([]);
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStation, setSelectedStation] = useState<TrainStation | null>(null);

  useEffect(() => {
    const loadStations = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchTrainStations();
        setStations(data);
        setFilteredStations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load train stations');
      } finally {
        setLoading(false);
      }
    };

    loadStations();
  }, []);

  useEffect(() => {
    if (selectedCity === '') {
      setFilteredStations(stations);
    } else {
      const filtered = stations.filter(station =>
        station.city.toLowerCase().includes(selectedCity.toLowerCase())
      );
      setFilteredStations(filtered);
    }
    setSelectedStation(null);
  }, [selectedCity, stations]);

  const handleStationClick = (station: TrainStation) => {
    setSelectedStation(station);
  };

  const handleClearFilter = () => {
    setSelectedCity('');
  };

  const uniqueCities = Array.from(new Set(stations.map(s => s.city))).sort();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <ErrorMessage message={error} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            German Train Stations Map
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Explore train stations across Germany
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <CityFilter
            cities={uniqueCities}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            onClear={handleClearFilter}
            stationCount={filteredStations.length}
            totalCount={stations.length}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <Map
                stations={filteredStations}
                selectedStation={selectedStation}
                onStationClick={handleStationClick}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Stations ({filteredStations.length})
                </h2>
              </div>
              <StationsList
                stations={filteredStations}
                selectedStation={selectedStation}
                onStationClick={handleStationClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;


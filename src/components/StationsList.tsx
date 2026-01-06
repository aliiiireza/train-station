import type { TrainStation } from '../types';

interface StationsListProps {
  stations: TrainStation[];
  selectedStation: TrainStation | null;
  onStationClick: (station: TrainStation) => void;
}

function StationsList({ stations, selectedStation, onStationClick }: StationsListProps) {
  if (stations.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-gray-500 text-sm">No stations found</p>
          <p className="text-gray-400 text-xs mt-1">Try adjusting your filter</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <ul className="divide-y divide-gray-200">
        {stations.map((station) => (
          <li
            key={station.id}
            onClick={() => onStationClick(station)}
            className={`
              px-4 py-3 cursor-pointer transition-colors
              hover:bg-blue-50 active:bg-blue-100
              ${selectedStation?.id === station.id ? 'bg-blue-100 border-l-4 border-blue-500' : ''}
            `}
          >
            <div className="flex flex-col">
              <span className="font-medium text-gray-900 text-sm">
                {station.name}
              </span>
              <span className="text-xs text-gray-500 mt-0.5">
                {station.city}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StationsList;


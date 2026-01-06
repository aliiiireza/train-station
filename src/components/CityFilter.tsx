interface CityFilterProps {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
  onClear: () => void;
  stationCount: number;
  totalCount: number;
}

function CityFilter({
  cities,
  selectedCity,
  onCityChange,
  onClear,
  stationCount,
  totalCount,
}: CityFilterProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <label htmlFor="city-filter" className="block text-sm font-medium text-gray-700 mb-2">
        Filter by City
      </label>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex-1 w-full sm:w-auto flex gap-2 items-center">
          <input
            id="city-filter"
            type="text"
            list="cities-list"
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            placeholder="Type or select a city..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <datalist id="cities-list">
            {cities.map((city) => (
              <option key={city} value={city} />
            ))}
          </datalist>
          {selectedCity && (
            <button
              onClick={onClear}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              Clear
            </button>
          )}
        </div>
        <div className="text-sm text-gray-600 whitespace-nowrap">
          Showing <span className="font-semibold text-gray-900">{stationCount}</span> of{' '}
          <span className="font-semibold text-gray-900">{totalCount}</span> stations
        </div>
      </div>
    </div>
  );
}

export default CityFilter;


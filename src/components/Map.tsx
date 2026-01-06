import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { TrainStation } from '../types';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to handle map updates when selected station changes
function MapController({ 
  selectedStation, 
  stations 
}: { 
  selectedStation: TrainStation | null;
  stations: TrainStation[];
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedStation) {
      map.setView([selectedStation.lat, selectedStation.lng], 13, {
        animate: true,
        duration: 0.5,
      });
    } else if (stations.length > 0) {
      // Center on Germany if no station selected
      const bounds = L.latLngBounds(
        stations.map(s => [s.lat, s.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [selectedStation, stations, map]);

  return null;
}

interface MapProps {
  stations: TrainStation[];
  selectedStation: TrainStation | null;
  onStationClick: (station: TrainStation) => void;
}

function Map({ stations, selectedStation, onStationClick }: MapProps) {
  const mapRef = useRef<L.Map | null>(null);

  // Default center: Germany
  const defaultCenter: [number, number] = [51.1657, 10.4515];
  const defaultZoom = 6;

  return (
    <div className="w-full h-[600px] relative">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController selectedStation={selectedStation} stations={stations} />
        {stations.map((station) => (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            eventHandlers={{
              click: () => onStationClick(station),
            }}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-semibold">{station.name}</div>
                <div className="text-gray-600">{station.city}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default Map;


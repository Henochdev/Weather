import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './RainMap.css';

interface RainMapProps {
  latitude: number;
  longitude: number;
}

export function RainMap({ latitude, longitude }: RainMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current).setView([latitude, longitude], 10);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '',
        maxZoom: 19,
      }).addTo(mapInstance.current);
      
      L.tileLayer('https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=1d4bc3c60aebd210f3a2708ca9ea8ef8', {
        attribution: '',
        opacity: 0.5,
        maxZoom: 19,
      }).addTo(mapInstance.current);
    } else {
      mapInstance.current.setView([latitude, longitude], 10);
    }

    L.marker([latitude, longitude])
      .addTo(mapInstance.current)
      .bindPopup('Ваше местоположение')
      .openPopup();
    
    const attribution = mapRef.current?.querySelector('.leaflet-control-attribution');
    if (attribution) (attribution as HTMLElement).style.display = 'none';
  }, [latitude, longitude]);

  return <div ref={mapRef} className="rain-map" />;
}
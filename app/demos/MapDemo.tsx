import { MapView } from '../../src';

const mapKey = import.meta.env.VITE_2GIS_MAPGL_KEY?.trim();

export function MapDemo() {
  return (
    <>
      <p className="map-city">Новосибирск</p>
      <MapView apiKey={mapKey} initialCenter={[82.9204, 55.0302]} initialZoom={12} label="Карта Новосибирска" />
    </>
  );
}

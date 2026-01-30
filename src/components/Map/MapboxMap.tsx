import Map, { NavigationControl, ScaleControl } from 'react-map-gl/mapbox';
import { MapMouseEvent } from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import BaseMapSwitcher, { MAP_STYLES } from '../UI/BaseMapSwitcher';
import WMSLayer from './WMSLayer';
import OpacitySlider from '../UI/OpacitySlider';
import CoordinateDisplay from '../UI/CoordinateDisplay';
import { useState, useCallback } from 'react';

const MAPBOX_TOKEN = process.env.MAPBOX_ACCESS_TOKEN;

if (!MAPBOX_TOKEN) {
  throw Error(
    'Mapbox token is missing. Please set MAPBOX_ACCESS_TOKEN in .env.local',
  );
}

export default function MapboxMap() {
  const [mapStyle, setMapStyle] = useState(MAP_STYLES.SATELLITE);
  const [wmsOpacity, setWmsOpacity] = useState(0.6);
  const [cursor, setCursor] = useState<
    { lng: number; lat: number } | undefined
  >(undefined);

  const onMouseMove = useCallback((event: MapMouseEvent) => {
    setCursor(event.lngLat);
  }, []);

  return (
    <div className="w-full h-screen relative">
      <BaseMapSwitcher currentStyle={mapStyle} onStyleChange={setMapStyle} />
      <OpacitySlider value={wmsOpacity} onChange={setWmsOpacity} />
      <CoordinateDisplay longitude={cursor?.lng} latitude={cursor?.lat} />
      <Map
        initialViewState={{
          longitude: -79.957141,
          latitude: -2.024311,
          zoom: 16,
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle={mapStyle}
        mapboxAccessToken={MAPBOX_TOKEN}
        onMouseMove={onMouseMove}
      >
        <WMSLayer opacity={wmsOpacity} />
        <NavigationControl position="top-right" />
        <ScaleControl position="bottom-right" />
      </Map>
    </div>
  );
}

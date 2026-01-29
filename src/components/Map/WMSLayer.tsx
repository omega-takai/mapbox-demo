import { Source, Layer } from 'react-map-gl/mapbox';

interface WMSLayerProps {
  opacity: number;
}

export default function WMSLayer({ opacity }: WMSLayerProps) {
  const wmsUrl = 'https://ies-ows.jrc.ec.europa.eu/iforce/gft2020/wms.py?' +
    'bbox={bbox-epsg-3857}&' +
    'format=image/png&' +
    'service=WMS&' +
    'version=1.3.0&' +
    'request=GetMap&' +
    'crs=EPSG:3857&' +
    'transparent=true&' +
    'width=256&' +
    'height=256&' +
    'styles=&' +
    'layers=gft2020_v1';

  return (
    <Source
      id="wms-source"
      type="raster"
      tiles={[wmsUrl]}
      tileSize={256}
    >
      <Layer
        id="wms-layer"
        type="raster"
        paint={{
          'raster-opacity': opacity
        }}
      />
    </Source>
  );
}

import { Source, Layer } from 'react-map-gl/mapbox';
import { withQuery } from 'ufo';

interface WMSLayerProps {
  /** レイヤーの不透明度 (0.0 〜 1.0) */
  opacity: number;

  /** サービスの種類 ('WMS' 固定) */
  service?: 'WMS';

  /** WMSプロトコルのバージョン ('1.3.0' 推奨) */
  version?: '1.3.0' | '1.1.1';

  /** リクエストの種類 ('GetMap' 固定) */
  request?: 'GetMap';

  /**
   * 表示するレイヤー名。
   * - 'gft2020_v1': 2020年版 森林タイプ分類マップ (v1)
   * - 'gft2020_v0': 2020年版 森林タイプ分類マップ (v0)
   * @default 'gft2020_v1'
   */
  layers?: 'gft2020_v1' | 'gft2020_v0';

  /** スタイル指定 (空文字固定) */
  styles?: '';

  /** 画像フォーマット ('image/png' 推奨) */
  format?: 'image/png' | 'image/jpeg' | 'image/tiff';

  /** 背景を透過するかどうか */
  transparent?: boolean;

  /** タイル画像の幅 (px) */
  width?: number;

  /** タイル画像の高さ (px) */
  height?: number;

  /** 座標参照系 ('EPSG:3857' 推奨) */
  crs?: 'EPSG:3857' | 'EPSG:4326';

  /** バウンディングボックス (Mapbox GL JS用プレースホルダー) */
  bbox?: string;
}

const DEFAULT = {
  OPACITY: 0.5,
  SERVICE: 'WMS',
  VERSION: '1.3.0',
  REQUEST: 'GetMap',
  LAYERS: 'gft2020_v1',
  STYLES: '',
  FORMAT: 'image/png',
  TRANSPARENT: true,
  TILE_SIZE: 256,
  CRS: 'EPSG:3857',
  BBOX: '{bbox-epsg-3857}',
  BASE_URL: 'https://ies-ows.jrc.ec.europa.eu/iforce/gft2020/wms.py',
} as const;

export default function WMSLayer({
  opacity = DEFAULT.OPACITY,
  service = DEFAULT.SERVICE,
  version = DEFAULT.VERSION,
  request = DEFAULT.REQUEST,
  layers = DEFAULT.LAYERS,
  styles = DEFAULT.STYLES,
  format = DEFAULT.FORMAT,
  transparent = DEFAULT.TRANSPARENT,
  width = DEFAULT.TILE_SIZE,
  height = DEFAULT.TILE_SIZE,
  crs = DEFAULT.CRS,
  bbox = DEFAULT.BBOX,
}: WMSLayerProps) {
  // Mapbox GL JSのURLテンプレートでは、バウンディングボックスのプレースホルダー（例: {bbox-epsg-3857}）を
  // エンコードせずに波括弧 {} のままにしておく必要があります。
  // ufo.withQuery はすべてのパラメータをエンコードするため、ここで波括弧のみデコードして戻しています。
  const wmsUrl = withQuery(DEFAULT.BASE_URL, {
    bbox,
    format,
    service,
    version,
    request,
    crs,
    transparent: transparent.toString(),
    width: width.toString(),
    height: height.toString(),
    styles,
    layers,
  })
    .replace(/%7B/g, '{')
    .replace(/%7D/g, '}');

  return (
    <Source id="wms-source" type="raster" tiles={[wmsUrl]} tileSize={width}>
      <Layer
        id="wms-layer"
        type="raster"
        paint={{
          'raster-opacity': opacity,
        }}
      />
    </Source>
  );
}

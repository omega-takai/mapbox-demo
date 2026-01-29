# EU Forest Observatory Web Mapping Service (WMS)  仕様書

このドキュメントは、`GetCapabilities` リクエストから取得したサーバー定義に基づいています。

## 基本情報
- **サービスタイトル**: Public JRC API
- **バージョン (VERSION)**: 1.3.0
- **ベースURL**: `https://ies-ows.jrc.ec.europa.eu/iforce/gft2020/wms.py?`

## 利用可能なレイヤー (LAYERS)

| レイヤー名 (Name) | タイトル (Title) | 概要 (Abstract) |
| :--- | :--- | :--- |
| **`gft2020_v1`** | Global map of forest types 2020 (v1) | 2020年版 森林タイプ分類マップ (バージョン1) |
| `gft2020_v0` | Global map of forest types 2020 (v0) | 2020年版 森林タイプ分類マップ (バージョン0) |

## サポートされるパラメータ設定

### 座標参照系 (CRS)
Webマップで一般的に使用される形式をサポートしています。
- **`EPSG:3857`**: Web Mercator (Google Maps, OpenStreetMap, Mapbox等で標準使用)
- `EPSG:4326`: WGS 84 (緯度経度)

### 画像フォーマット (FORMAT)
オーバーレイ表示には透過情報を含む `image/png` が推奨されます。
- **`image/png`**
- `image/jpeg`
- `image/tiff`
- `application/json` (メタデータ取得用) など

### 透過設定 (TRANSPARENT)
- **`true`**: 背景を透過します（`image/png` と併用）
- `false`: 背景を塗りつぶします

## バウンディングボックス (有効範囲)
データが存在する座標範囲です（EPSG:3857 の場合）。

**レイヤー: `gft2020_v1`**
- **最小 (Min)**: X: -20,037,500, Y: -8,399,740
- **最大 (Max)**: X: +20,037,500, Y: +15,538,700
  - ※ 緯度換算で約 -60度 〜 +80度 の範囲をカバーしています。

## リクエストURL例 (Mapbox GL JS用)
```javascript
"https://ies-ows.jrc.ec.europa.eu/iforce/gft2020/wms.py?" +
"SERVICE=WMS&" +
"VERSION=1.3.0&" +
"REQUEST=GetMap&" +
"LAYERS=gft2020_v1&" +
"STYLES=&" +
"FORMAT=image/png&" +
"TRANSPARENT=true&" +
"WIDTH=256&" +
"HEIGHT=256&" +
"CRS=EPSG:3857&" +
"BBOX={bbox-epsg-3857}"
```

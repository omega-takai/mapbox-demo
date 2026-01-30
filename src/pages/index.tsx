import Head from 'next/head';
import MapboxMap from '@/components/Map/MapboxMap';

export default function Home() {
  return (
    <>
      <Head>
        <title>Mapbox Demo with Next.js</title>
        <meta name="description" content="Mapbox Demo with Next.js and WMS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="w-full h-screen">
        <MapboxMap />
      </main>
    </>
  );
}

import { tv } from 'tailwind-variants';

const displayStyles = tv({
  base: 'absolute bottom-8 left-4 bg-white/90 dark:bg-black/90 px-3 py-1 rounded-full shadow-md backdrop-blur-sm z-10 text-xs font-mono text-zinc-600 dark:text-zinc-400',
});

interface CoordinateDisplayProps {
  longitude?: number;
  latitude?: number;
}

export default function CoordinateDisplay({
  longitude,
  latitude,
}: CoordinateDisplayProps) {
  if (longitude === undefined || latitude === undefined) return null;

  return (
    <div className={displayStyles()}>
      Lng: {longitude.toFixed(4)}, Lat: {latitude.toFixed(4)}
    </div>
  );
}

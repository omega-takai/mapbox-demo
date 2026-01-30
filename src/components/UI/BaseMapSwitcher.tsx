import { tv } from 'tailwind-variants';
import { Map, Satellite } from 'lucide-react';

const switcherStyles = tv({
  base: 'absolute top-4 left-4 flex flex-col gap-2 bg-white/90 dark:bg-black/90 p-2 rounded-lg shadow-lg backdrop-blur-sm z-10',
});

const buttonStyles = tv({
  base: 'flex items-center gap-2 px-3 py-2 rounded-md transition-colors text-sm font-medium',
  variants: {
    active: {
      true: 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black',
      false:
        'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400',
    },
  },
});

export const MAP_STYLES = {
  SATELLITE: 'mapbox://styles/mapbox/satellite-v9',
  STREETS: 'mapbox://styles/mapbox/streets-v12',
  DARK: 'mapbox://styles/mapbox/dark-v11',
};

interface BaseMapSwitcherProps {
  currentStyle: string;
  onStyleChange: (style: string) => void;
}

export default function BaseMapSwitcher({
  currentStyle,
  onStyleChange,
}: BaseMapSwitcherProps) {
  return (
    <div className={switcherStyles()}>
      <button
        className={buttonStyles({
          active: currentStyle === MAP_STYLES.SATELLITE,
        })}
        onClick={() => onStyleChange(MAP_STYLES.SATELLITE)}
      >
        <Satellite size={16} />
        <span>Satellite</span>
      </button>
      <button
        className={buttonStyles({
          active: currentStyle === MAP_STYLES.STREETS,
        })}
        onClick={() => onStyleChange(MAP_STYLES.STREETS)}
      >
        <Map size={16} />
        <span>Streets</span>
      </button>
      <button
        className={buttonStyles({ active: currentStyle === MAP_STYLES.DARK })}
        onClick={() => onStyleChange(MAP_STYLES.DARK)}
      >
        <Map size={16} />
        <span>Dark</span>
      </button>
    </div>
  );
}

import { tv } from 'tailwind-variants';

const containerStyles = tv({
  base: 'absolute top-4 right-14 bg-white/90 dark:bg-black/90 p-3 rounded-lg shadow-lg backdrop-blur-sm z-10 w-64',
});

const labelStyles = tv({
  base: 'block text-sm font-medium mb-1 text-zinc-900 dark:text-zinc-100',
});

interface OpacitySliderProps {
  value: number;
  onChange: (value: number) => void;
}

export default function OpacitySlider({ value, onChange }: OpacitySliderProps) {
  return (
    <div className={containerStyles()}>
      <label className={labelStyles()}>
        Map Opacity: {Math.round(value * 100)}%
      </label>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer dark:bg-zinc-700 accent-zinc-900 dark:accent-white"
      />
    </div>
  );
}

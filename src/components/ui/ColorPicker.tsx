import { useGameStore } from '../../store/useGameStore';
import clsx from 'clsx';

const COLORS = [
  '#ef4444', // Red
  '#3b82f6', // Blue
  '#22c55e', // Green
  '#eab308', // Yellow
  '#f97316', // Orange
  '#a855f7', // Purple
  '#ec4899', // Pink
  '#ffffff', // White
  '#94a3b8', // Gray
  '#0f172a', // Black / Dark Blue
  '#78350f', // Brown
  '#facc15', // Bright Yellow
];

export const ColorPicker = () => {
  const { selectedColor, setColor } = useGameStore();

  return (
    <div className="grid grid-cols-6 gap-2 rounded-lg border border-white/10 bg-black/50 p-2 backdrop-blur-md">
      {COLORS.map((color) => (
        <button
          key={color}
          onClick={() => setColor(color)}
          className={clsx(
            'h-6 w-6 rounded-full border border-white/20 shadow-sm transition-transform hover:scale-110',
            selectedColor === color && 'scale-110 ring-2 ring-white'
          )}
          style={{ backgroundColor: color }}
          title={color}
        />
      ))}
    </div>
  );
};

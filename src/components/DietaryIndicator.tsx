import type { DietaryType } from '../types/restaurant';

interface DietaryIndicatorProps {
  type: DietaryType;
  showLabel?: boolean;
}

export function DietaryIndicator({
  type,
  showLabel = false,
}: DietaryIndicatorProps) {
  const isVeg = type === 'veg';
  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-[3px] border bg-[#141210]/85 ${
          isVeg ? 'border-emerald-500' : 'border-red-500'
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-2 w-2 rounded-full ${
            isVeg ? 'bg-emerald-500' : 'bg-red-500'
          }`}
        />
      </span>
      {showLabel && (
        <span
          className={`text-[11px] font-semibold uppercase tracking-wide ${
            isVeg ? 'text-emerald-400' : 'text-red-400'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}

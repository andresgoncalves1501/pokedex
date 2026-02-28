import * as SliderPrimitive from "@radix-ui/react-slider";
import { classNames } from "#/helpers";

interface SliderProps {
  ariaLabel?: string;
  className?: string;
  max?: number;
  min?: number;
  minStepsBetweenThumbs?: number;
  onChange?: (value: number[]) => void;
  step?: number;
  value: number[];
}

export const Slider = ({
  ariaLabel,
  className,
  max = 100,
  min = 0,
  minStepsBetweenThumbs,
  onChange,
  step = 1,
  value,
}: SliderProps) => (
  <div className="flex flex-col gap-2 py-2">
    <SliderPrimitive.Root
      aria-label={ariaLabel}
      className={classNames(
        "relative flex w-full touch-none select-none items-center",
        className
      )}
      max={max}
      min={min}
      minStepsBetweenThumbs={minStepsBetweenThumbs}
      onValueChange={onChange}
      step={step}
      value={value}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-gray-200">
        <SliderPrimitive.Range className="absolute h-full bg-blue-500 transition-colors" />
      </SliderPrimitive.Track>
      {value.map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          className="block h-4 w-4 rounded-full border border-gray-300 bg-white shadow-sm transition-colors hover:border-gray-400 focus-visible:outline focus-visible:outline-1 focus-visible:outline-blue-500 disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
    <div className="flex flex-row justify-between">
      <span className="text-sm text-gray-500">{min}</span>
      <span className="text-sm text-gray-500">{max}</span>
    </div>
  </div>
);

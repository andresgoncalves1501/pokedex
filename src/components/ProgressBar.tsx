import * as Progress from "@radix-ui/react-progress";
import { classNames } from "#/helpers";

interface ProgressBarProps {
  ariaLabel?: string;
  className?: string;
  max?: number;
  min?: number;
  value: number;
}

export const ProgressBar = ({
  ariaLabel = "Progress",
  className,
  max = 100,
  min = 0,
  value,
}: ProgressBarProps) => (
  <Progress.Root
    aria-label={ariaLabel}
    aria-valuemax={max}
    aria-valuemin={min}
    aria-valuenow={value}
    className={classNames(
      "relative h-2 w-full overflow-hidden rounded-full bg-gray-200",
      className
    )}
    value={value}
  >
    <Progress.Indicator
      className="h-full bg-blue-500 transition-all duration-300"
      style={{ transform: `translateX(-${100 - value}%)` }}
    />
  </Progress.Root>
);

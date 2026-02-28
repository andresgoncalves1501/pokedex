import type { ReactNode } from "react";
import { classNames } from "#/helpers";
import { Button } from "./Button";

interface ToggleOption<T extends string> {
  value: T;
  label: string;
  icon: ReactNode;
  ariaLabel: string;
}

interface ToggleButtonProps<T extends string> {
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}

export const ToggleButton = <T extends string>({
  options,
  value,
  onChange,
  disabled = false,
}: ToggleButtonProps<T>) => {
  return (
    <div className="flex">
      {options.map((option, index) => {
        const isFirst = index === 0;
        const isLast = index === options.length - 1;
        const isSelected = value === option.value;

        return (
          <Button
            key={option.value}
            aria-label={option.ariaLabel}
            aria-pressed={isSelected}
            className={classNames("h-8 w-8 p-0 justify-center", {
              "rounded-l rounded-r-none": isFirst,
              "rounded-r rounded-l-none": isLast,
              "rounded-none": !isFirst && !isLast,
              "-ml-px": !isFirst,
            })}
            disabled={disabled || isSelected}
            onClick={() => onChange(option.value)}
            title={option.label}
            variant="secondary"
          >
            {option.icon}
          </Button>
        );
      })}
    </div>
  );
};

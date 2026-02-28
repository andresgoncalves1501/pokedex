import type { RefObject } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { classNames } from "#/helpers";

interface CheckboxProps {
  checked?: boolean;
  className?: string;
  disabled?: boolean;
  id?: string;
  name?: string;
  onCheckedChange?: (checked: boolean) => void;
  ref?: RefObject<HTMLButtonElement>;
}

export const Checkbox = ({
  checked,
  className,
  disabled,
  id,
  name,
  onCheckedChange,
  ref,
}: CheckboxProps) => (
  <CheckboxPrimitive.Root
    checked={checked}
    className={classNames(
      "peer h-5 w-5 shrink-0 rounded border border-gray-300 bg-white shadow-sm hover:border-gray-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
      { "bg-blue-600 border-blue-600 text-white": checked },
      className
    )}
    disabled={disabled}
    id={id}
    name={name}
    onCheckedChange={onCheckedChange}
    ref={ref}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
      <CheckIcon className="h-3 w-3" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
);

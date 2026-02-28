import type { PropsWithChildren } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { classNames } from "#/helpers";

interface SelectProps extends PropsWithChildren {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
}

export const Option = ({
  children,
  className,
  value,
}: PropsWithChildren<{ value: string; className?: string }>) => {
  return (
    <SelectPrimitive.Item
      value={value}
      className={classNames(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-2 text-sm outline-none w-full focus:bg-gray-100 data-[highlighted]:bg-gray-100 data-[state=checked]:bg-blue-50 data-[state=checked]:text-blue-700",
        className
      )}
    >
      <SelectPrimitive.ItemText asChild>
        <span className="w-full">{children}</span>
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
};

export const Root = ({
  children,
  value,
  onChange,
  placeholder = "Select…",
  id,
}: SelectProps) => {
  return (
    <SelectPrimitive.Root value={value} onValueChange={onChange}>
      <SelectPrimitive.Trigger
        id={id}
        className="inline-flex min-w-[8rem] items-center justify-between gap-2 rounded border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 hover:border-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 data-[placeholder]:text-gray-500 data-[state=open]:border-blue-500 data-[state=open]:ring-1 data-[state=open]:ring-blue-500"
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="h-4 w-4 shrink-0 opacity-60" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className="relative z-50 max-h-60 w-[var(--radix-select-trigger-width)] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded border border-gray-200 bg-white shadow-lg transition-opacity duration-100"
          position="popper"
          sideOffset={4}
        >
          <SelectPrimitive.Viewport className="p-1">
            {children}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
};

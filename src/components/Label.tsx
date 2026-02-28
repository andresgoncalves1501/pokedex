import { classNames } from "#/helpers/classNames";
import type { LabelHTMLAttributes } from "react";

export const Label = ({
  children,
  className = "",
  htmlFor,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) => (
  <label
    htmlFor={htmlFor}
    className={classNames(
      "text-sm font-medium text-gray-700 select-none",
      className
    )}
    {...props}
  >
    {children}
  </label>
);

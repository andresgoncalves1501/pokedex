import { classNames } from "#/helpers/classNames";
import type { InputHTMLAttributes } from "react";

export const Input = ({
  className = "",
  id,
  type = "text",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    id={id}
    type={type}
    className={classNames(
      "rounded border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 hover:border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500",
      className
    )}
    {...props}
  />
);

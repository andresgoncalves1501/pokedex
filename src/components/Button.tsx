import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { classNames } from "#/helpers";

interface ButtonProps extends PropsWithChildren, ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  variant?: "primary" | "secondary" | "error";
}

export const Button = ({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonProps) => (
  <button
    className={classNames(
      "p-2 flex items-center gap-2 border rounded cursor-pointer focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed",
      {
        "bg-blue-500 border-blue-300 text-white hover:bg-blue-300 focus:ring-blue-500":
          variant === "primary",
        "bg-white border-gray-300 text-gray-900 hover:bg-gray-100 disabled:hover:bg-white focus:ring-blue-500":
          variant === "secondary",
        "bg-red-500 border-red-300 text-white hover:bg-red-300 focus:ring-red-500":
          variant === "error",
      },
      className
    )}
    type="button"
    {...props}
  >
    {children}
  </button>
);

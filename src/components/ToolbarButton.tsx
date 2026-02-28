import type { PropsWithChildren } from "react";
import { classNames } from "#/helpers";
import { Button } from "./Button";

interface ToolbarButtonProps extends PropsWithChildren {
  isActive: boolean;
  onClick: () => void;
  title: string;
}

export const ToolbarButton = ({
  children,
  isActive,
  onClick,
  title,
}: ToolbarButtonProps) => (
  <Button
    className={classNames("min-w-[2rem] p-1.5 justify-center", {
      "bg-gray-300 text-gray-900 hover:bg-gray-300": isActive,
    })}
    onClick={onClick}
    title={title}
    variant="secondary"
  >
    {children}
  </Button>
);

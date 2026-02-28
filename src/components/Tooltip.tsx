import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import type { PropsWithChildren, ReactNode } from "react";

interface TooltipProps extends PropsWithChildren {
  content: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
}

export const Tooltip = ({ children, content, side = "top" }: TooltipProps) => (
  <TooltipPrimitive.Provider>
    <TooltipPrimitive.Root delayDuration={250}>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          className="bg-gray-800 text-white px-2 py-1 rounded-md text-sm"
        >
          <TooltipPrimitive.Arrow className="fill-gray-800" />
          {content}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  </TooltipPrimitive.Provider>
);

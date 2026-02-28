import type { KeyboardEvent } from "react";

export const isEnterOrSpaceKey = (e: KeyboardEvent<HTMLElement>) =>
  ["Enter", "Space"].includes(e.code);

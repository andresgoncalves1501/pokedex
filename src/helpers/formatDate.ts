import { format } from "date-fns";

export const formatDate = (date: string): string =>
  format(new Date(date), "MMM d, yyyy h:mm a");

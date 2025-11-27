import { formatDistance } from "date-fns";

export const timeAgo = (date: string | Date) => {
  const now = new Date();
  const target = new Date(date);

  const raw = formatDistance(target, now, { addSuffix: true });

  // Remove "about "
  const cleaned = raw.replace("about ", "");

  // Improve special cases
  if (cleaned.includes("less than a minute")) return "just now";
  if (cleaned.includes("minute ago") && cleaned.startsWith("1"))
    return "1 minute ago";
  if (cleaned.includes("hour ago") && cleaned.startsWith("1"))
    return "1 hour ago";
  if (cleaned.includes("day ago") && cleaned.startsWith("1"))
    return "1 day ago";

  return cleaned;
};

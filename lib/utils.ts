import clsx from "clsx";
import { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes intelligently.
 *
 * Why this exists:
 * - clsx: Combines class names conditionally (handles arrays, objects, etc.)
 * - twMerge: Resolves Tailwind class conflicts (e.g., "px-2 px-4" → "px-4")
 *
 * Example usage:
 * cn("px-2 py-1", isActive && "bg-blue-500", "hover:bg-blue-600")
 * cn({ "text-red-500": hasError, "text-green-500": !hasError })
 *
 * @param inputs - Class values to merge
 * @returns Merged and deduplicated class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a Date object into a human-readable relative time string.
 *
 * Examples:
 *   - "just now"
 *   - "2 minutes ago"
 *   - "1 hour ago"
 *   - "3 days ago"
 *
 * @param date - The date to compare to the current time.
 * @returns A string representing the relative time difference.
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor(now.getTime() - date.getTime());

  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  }
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }
  const days = Math.floor(diffInSeconds / 86400);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}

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
    return twMerge(clsx(inputs))
}


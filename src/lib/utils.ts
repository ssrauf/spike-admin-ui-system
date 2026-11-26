/**
 * shadcn registry compatibility helper.
 * `cn` is the source's className combiner (clsx + tailwind-merge). This app uses MUI rather than
 * Tailwind for layout, but imported animated icon wrappers accept className and do not require Tailwind.
 */
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

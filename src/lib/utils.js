import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Joins class names and lets later Tailwind classes win (same helper EasyUI uses).
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

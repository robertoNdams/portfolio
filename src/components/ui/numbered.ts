/** Two-digit number for a list position: 0 → "01". */
export const ordinal = (position: number) => String(position + 1).padStart(2, '0')

/** Label prefixed with its position in a list: (0, "BUILD") → "01 / BUILD". */
export const numbered = (position: number, label: string) => `${ordinal(position)} / ${label}`

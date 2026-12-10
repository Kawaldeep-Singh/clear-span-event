/** Empty cells left in the last row of a grid. */
export const emptyCells = (count: number, cols: number) => (cols - (count % cols)) % cols;

// Literal class names so Tailwind keeps them. Index = number of empty cells at that breakpoint.
const SM = ["sm:hidden", "sm:flex sm:col-span-1"];
const LG = ["lg:hidden", "lg:flex lg:col-span-1", "lg:flex lg:col-span-2"];
const XL = ["xl:hidden", "xl:flex xl:col-span-1", "xl:flex xl:col-span-2", "xl:flex xl:col-span-3"];

/**
 * Classes that make a filler card span exactly the empty cells of the last row at each breakpoint,
 * and hide it where the row is already full (and on one-column mobile).
 */
export function fillerClasses(empty: { sm?: number; lg?: number; xl?: number }) {
  return ["hidden", empty.sm !== undefined && SM[empty.sm], empty.lg !== undefined && LG[empty.lg], empty.xl !== undefined && XL[empty.xl]].filter(Boolean).join(" ");
}

/**
 * Slugs that have example images in /public/examples/.
 * Add a slug when you add {slug}-before.png and {slug}-after.png.
 */
export const EXAMPLE_SLUGS: ReadonlySet<string> = new Set([
  // e.g. "remove-background-from-product-photo"
]);

export function hasExamples(slug: string): boolean {
  return EXAMPLE_SLUGS.has(slug);
}

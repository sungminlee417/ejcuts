import { placeholderContent, type SiteContent } from "./content";

/**
 * Jan 1, 2027: EJ moved to Mary's Hair Studio and approved new site
 * content in code. Return that content directly so older Sanity fields
 * (home-visit wording, old menu/prices/discounts) cannot override it.
 * Re-enable Sanity merging only after its document is updated to match.
 */
export async function getContent(): Promise<SiteContent> {
  return placeholderContent;
}

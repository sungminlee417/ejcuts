import { placeholderContent, type SiteContent } from "./content";
import { client } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { siteContentQuery } from "@/sanity/queries";

/**
 * Returns Sanity content when a project is configured and a Site Content
 * document exists. Otherwise returns clearly marked placeholder content,
 * so the site builds and previews before Sanity setup is finished.
 *
 * Sanity returns null for fields that exist in the schema but have not
 * been filled in yet. Those nulls must not override the placeholder
 * values, or list fields like services/hours/faqs become null and
 * .map() crashes the build ("Cannot read properties of null").
 */
export async function getContent(): Promise<SiteContent> {
  if (!isSanityConfigured) return placeholderContent;

  try {
    const data = await client.fetch<Partial<SiteContent> | null>(
      siteContentQuery,
      {},
      // Timed fallback; the Sanity webhook at /api/revalidate refreshes
      // this tag immediately on publish.
      { next: { revalidate: 60, tags: ["siteContent"] } },
    );
    if (!data) return placeholderContent;
    const filled = Object.fromEntries(
      Object.entries(data).filter(([, value]) => {
        if (value == null) return false;
        // Ignore test text like "123123123" typed into Sanity fields.
        if (typeof value === "string" && /^[\d\s]+$/.test(value)) return false;
        return true;
      }),
    ) as Partial<SiteContent>;
    return { ...placeholderContent, ...filled };
  } catch {
    return placeholderContent;
  }
}

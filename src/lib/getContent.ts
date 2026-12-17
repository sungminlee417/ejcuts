import { placeholderContent, type SiteContent } from "./content";
import { client } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { siteContentQuery } from "@/sanity/queries";

/**
 * Returns Sanity content when a project is configured and a Site Content
 * document exists. Otherwise returns clearly marked placeholder content,
 * so the site builds and previews before Sanity setup is finished.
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
    return { ...placeholderContent, ...data };
  } catch {
    return placeholderContent;
  }
}

import type { StructureResolver } from "sanity/structure";

// Single editable "Site Content" document, so EJ only ever edits one page.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("EJ Cuts")
    .items([
      S.listItem()
        .title("Site Content")
        .id("siteContent")
        .child(
          S.document()
            .schemaType("siteContent")
            .documentId("siteContent")
            .title("Site Content"),
        ),
    ]);

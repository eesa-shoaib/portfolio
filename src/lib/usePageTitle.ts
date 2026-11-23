import { useEffect } from "react";

const SITE = "Eesa Shoaib";

/** Set the document title for a route. Omit `title` for the site default. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} — Portfolio`;
  }, [title]);
}

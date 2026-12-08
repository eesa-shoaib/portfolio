import { useEffect } from "react";
import { useLocation } from "react-router";

import { routeMeta, SITE_URL } from "./seo";

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
}

/** Keeps title and description in sync on client-side navigation. */
export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = routeMeta(pathname);
    const url = `${SITE_URL}${meta.canonical ?? meta.path}`;

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", url);
    upsertCanonical(url);
  }, [pathname]);
}

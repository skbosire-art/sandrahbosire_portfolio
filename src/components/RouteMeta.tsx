import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageMeta } from "@/lib/pageMeta";

const setMeta = (attr: "name" | "property", key: string, value: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
};

/** Sets the tab title, description and share tags for the current route. */
const RouteMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description } = getPageMeta(pathname);
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
  }, [pathname]);
  return null;
};

export default RouteMeta;

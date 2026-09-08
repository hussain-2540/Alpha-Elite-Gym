import { createFileRoute } from "@tanstack/react-router";
import { serveSiteFile } from "@/lib/site-files";

// The site is hand-written static HTML in /site. "/" serves site/index.html.
export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: async () => serveSiteFile("index.html")!,
    },
  },
});

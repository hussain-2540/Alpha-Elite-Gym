import { createFileRoute } from "@tanstack/react-router";
import { serveSiteFile } from "@/lib/site-files";

export const Route = createFileRoute("/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const name = (params as { _splat?: string })._splat ?? "";
        const res = serveSiteFile(name);
        if (res) return res;
        return new Response("Not found", { status: 404 });
      },
    },
  },
});

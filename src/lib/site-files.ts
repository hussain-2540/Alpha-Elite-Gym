// Static hand-written site files (site/*), served verbatim.
import indexHtml from "../../site/index.html?raw";
import teamHtml from "../../site/team.html?raw";
import membershipHtml from "../../site/membership.html?raw";
import contactHtml from "../../site/contact.html?raw";
import stylesCss from "../../site/styles.css?raw";
import mainJs from "../../site/main.js?raw";

const files: Record<string, { body: string; type: string }> = {
  "index.html": { body: indexHtml, type: "text/html; charset=utf-8" },
  "team.html": { body: teamHtml, type: "text/html; charset=utf-8" },
  "membership.html": { body: membershipHtml, type: "text/html; charset=utf-8" },
  "contact.html": { body: contactHtml, type: "text/html; charset=utf-8" },
  "styles.css": { body: stylesCss, type: "text/css; charset=utf-8" },
  "main.js": { body: mainJs, type: "text/javascript; charset=utf-8" },
};

export function serveSiteFile(name: string): Response | null {
  const file = files[name.replace(/^\/+/, "")];
  if (!file) return null;
  return new Response(file.body, {
    headers: { "content-type": file.type, "cache-control": "no-cache" },
  });
}

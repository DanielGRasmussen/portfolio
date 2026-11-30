// Regenerates src/sitemap.xml from the routes and the projects in content.json.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://danielgrasmussen.com";
const content = JSON.parse(readFileSync(new URL("../src/assets/content.json", import.meta.url), "utf8"));

const paths = ["/home", "/projects", ...content.projects.items.map(project => `/projects/${project.id}`)];
const xml =
	'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
	paths.map(path => `  <url><loc>${SITE}${path}</loc></url>`).join("\n") +
	"\n</urlset>\n";

writeFileSync(new URL("../src/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml: ${paths.length} URLs`);

// Prerender de la landing: un HTML estático por idioma, con el texto de la
// página, título, descripción, canonical, hreflang y datos estructurados.
// Sin esto Google recibe un <div id="root"> vacío. En el navegador React vuelve
// a dibujar todo (createRoot), así que no hay hidratación que pueda fallar.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import react from "@vitejs/plugin-react";
import { createServer, type Plugin } from "vite";

type Entry = typeof import("../src/entry-server");

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function setMeta(html: string, attr: "name" | "property", key: string, value: string): string {
  const tag = `<meta ${attr}="${key}" content="${escape(value)}" />`;
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"[^>]*?/?>`, "s");
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

function page(template: string, entry: Entry, code: string, path: string): string {
  const { LOCALES, SITE_URL, INSTALLER_INFO, localePath, resolveCopy, render } = entry;
  const locale = LOCALES.find((item) => item.code === code)!;
  const copy = resolveCopy(locale.code);
  const url = SITE_URL + path;
  const canonical = SITE_URL + localePath(locale);
  const image = `${SITE_URL}/og-image.png`;
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${locale.htmlLang}">`)
    .replace(/<title>.*?<\/title>/s, `<title>${escape(copy.meta.title)}</title>`);
  html = setMeta(html, "name", "description", copy.meta.description);
  html = setMeta(html, "property", "og:title", copy.meta.ogTitle);
  html = setMeta(html, "property", "og:description", copy.meta.ogDescription);
  html = setMeta(html, "property", "og:locale", locale.ogLocale);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image", image);
  html = setMeta(html, "property", "og:site_name", "Ludivo");
  html = setMeta(html, "name", "twitter:title", copy.meta.ogTitle);
  html = setMeta(html, "name", "twitter:description", copy.meta.ogDescription);
  html = setMeta(html, "name", "twitter:image", image);
  const links = [
    `<link rel="canonical" href="${canonical}" />`,
    ...LOCALES.map((item) => `<link rel="alternate" hreflang="${item.htmlLang}" href="${SITE_URL}${localePath(item)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
  ];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Ludivo",
        url: `${SITE_URL}/`,
        inLanguage: LOCALES.map((item) => item.htmlLang),
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "Ludivo",
        url: canonical,
        description: copy.meta.description,
        applicationCategory: "GameApplication",
        operatingSystem: "Windows 10, Windows 11, Linux",
        softwareVersion: INSTALLER_INFO.version.replace(/^v/, ""),
        downloadUrl: `${SITE_URL}/download`,
        image,
        screenshot: `${SITE_URL}/screenshots/desk-library-${locale.slug}-1600.webp`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        sameAs: [INSTALLER_INFO.githubRepoUrl],
      },
    ],
  };
  html = html.replace(
    "</head>",
    `    ${links.join("\n    ")}\n    <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>\n  </head>`,
  );
  return html.replace('<div id="root"></div>', `<div id="root" data-lang="${locale.code}">${render(locale.code)}</div>`);
}

export function prerender(): Plugin {
  let outDir = "dist";
  let root = process.cwd();
  return {
    name: "ludivo-prerender",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
      root = config.root;
    },
    async closeBundle() {
      const server = await createServer({
        root,
        configFile: false,
        logLevel: "error",
        plugins: [react()],
        server: { middlewareMode: true, hmr: false },
        appType: "custom",
      });
      try {
        const entry = (await server.ssrLoadModule("/src/entry-server.tsx")) as Entry;
        const dist = join(root, outDir);
        const template = await readFile(join(dist, "index.html"), "utf8");
        // La raíz es el español; /es/ queda como copia con canonical a la raíz.
        const pages: [string, string][] = [["/", "es"], ...entry.LOCALES.map((l) => [`/${l.slug}/`, l.code] as [string, string])];
        for (const [path, code] of pages) {
          const file = join(dist, path, "index.html");
          await mkdir(join(dist, path), { recursive: true });
          await writeFile(file, page(template, entry, code, path));
        }
        const urls = entry.LOCALES.map((locale) => {
          const alternates = entry.LOCALES.map(
            (item) => `    <xhtml:link rel="alternate" hreflang="${item.htmlLang}" href="${entry.SITE_URL}${entry.localePath(item)}"/>`,
          ).join("\n");
          return `  <url>\n    <loc>${entry.SITE_URL}${entry.localePath(locale)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${entry.SITE_URL}/"/>\n  </url>`;
        });
        await writeFile(
          join(dist, "sitemap.xml"),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
        );
        this.info?.(`prerender: ${pages.length} páginas y sitemap.xml`);
      } finally {
        await server.close();
      }
    },
  };
}

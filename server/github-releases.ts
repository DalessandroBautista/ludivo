// Cliente de servidor compartido; se mantiene fuera de las rutas públicas de Vercel.
export interface ReleaseAsset {
  name: string;
  download_count: number;
  /** Descarga directa; sólo se aceptan enlaces de GitHub. */
  url?: string;
  size?: number;
}

export interface Release {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  assets: ReleaseAsset[];
  body?: string;
  html_url?: string;
}

/** Sólo enlaces https de GitHub: lo que llega del API no se publica a ciegas. */
function githubUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "github.com" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const RELEASES_URL =
  "https://api.github.com/repos/DalessandroBautista/ludivo/releases?per_page=100";
const RELEASES_ORIGIN = new URL(RELEASES_URL).origin;
// El encabezado Link usa la ruta canónica por ID aunque la primera consulta use el nombre.
const RELEASES_PATHS = new Set([new URL(RELEASES_URL).pathname, "/repositories/1494286786/releases"]);
const MAX_RELEASE_PAGES = 100;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseRelease(value: unknown): Release {
  if (
    !isRecord(value) ||
    typeof value.tag_name !== "string" ||
    typeof value.draft !== "boolean" ||
    typeof value.prerelease !== "boolean" ||
    !(typeof value.published_at === "string" || value.published_at === null) ||
    !Array.isArray(value.assets)
  ) {
    throw new Error("GitHub devolvió un release inválido");
  }

  const assets = value.assets.map((asset): ReleaseAsset => {
    if (
      !isRecord(asset) ||
      typeof asset.name !== "string" ||
      typeof asset.download_count !== "number" ||
      !Number.isSafeInteger(asset.download_count) ||
      asset.download_count < 0
    ) {
      throw new Error("GitHub devolvió un asset inválido");
    }

    const url = githubUrl(asset.browser_download_url);
    const size = typeof asset.size === "number" && Number.isSafeInteger(asset.size) && asset.size >= 0 ? asset.size : undefined;
    return {
      name: asset.name,
      download_count: asset.download_count,
      ...(url ? { url } : {}),
      ...(size !== undefined ? { size } : {}),
    };
  });
  const htmlUrl = githubUrl(value.html_url);

  return {
    tag_name: value.tag_name,
    draft: value.draft,
    prerelease: value.prerelease,
    published_at: value.published_at,
    assets,
    ...(typeof value.body === "string" ? { body: value.body } : {}),
    ...(htmlUrl ? { html_url: htmlUrl } : {}),
  };
}

function nextPageUrl(linkHeader: string | null, currentUrl: string): string | null {
  if (!linkHeader) return null;

  for (const part of linkHeader.split(",")) {
    const match = part.match(/^\s*<([^>]+)>\s*;(.*)$/);
    if (!match) continue;

    const relation = match[2].match(/(?:^|;)\s*rel\s*=\s*"?([^";]+)"?/i)?.[1];
    if (!relation?.split(/\s+/).includes("next")) continue;

    const nextUrl = new URL(match[1], currentUrl);
    if (nextUrl.origin !== RELEASES_ORIGIN || !RELEASES_PATHS.has(nextUrl.pathname)) {
      throw new Error("GitHub devolvió un enlace de paginación inesperado");
    }
    return nextUrl.href;
  }

  return null;
}

export async function fetchReleases(fetchImpl: typeof fetch = fetch): Promise<Release[]> {
  const releases: Release[] = [];
  const visited = new Set<string>();
  let url: string | null = RELEASES_URL;

  while (url) {
    const requestUrl = new URL(url).href;
    if (visited.has(requestUrl)) throw new Error("GitHub repitió una página de releases");
    if (visited.size >= MAX_RELEASE_PAGES) {
      throw new Error("GitHub excedió el límite de páginas de releases");
    }
    visited.add(requestUrl);

    const response = await fetchImpl(requestUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "ludivo-web",
      },
    });
    if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) throw new Error("GitHub devolvió un payload inválido");
    releases.push(...payload.map(parseRelease));
    url = nextPageUrl(response.headers.get("Link"), requestUrl);
  }

  return releases;
}

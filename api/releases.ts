// GET /api/releases: versiones publicadas con sus instaladores y notas, para
// que cada persona pueda volver a una anterior.
import { fetchReleases, type Release } from "../server/github-releases.ts";

const OK_CACHE = "public, s-maxage=900, stale-while-revalidate=3600";
const ERROR_CACHE = "public, s-maxage=60";

type Kind = "exe" | "msi" | "appimage";

export interface PublicRelease {
  version: string;
  date: string | null;
  latest: boolean;
  url: string | null;
  notes: { es: string[]; en: string[] };
  files: { kind: Kind; name: string; url: string; size: number | null }[];
}

function kindOf(name: string): Kind | null {
  const lower = name.toLowerCase();
  // Los alias de nombre fijo (Ludivo-setup.exe) repiten el archivo versionado.
  if (!/\d+\.\d+\.\d+/.test(lower)) return null;
  if (lower.endsWith("-setup.exe")) return "exe";
  if (lower.endsWith(".msi")) return "msi";
  if (lower.endsWith(".appimage")) return "appimage";
  return null;
}

/** Las notas traen un bloque en español y otro en inglés, cada uno con su título. */
export function splitNotes(body: string): { es: string[]; en: string[] } {
  const blocks = body
    .replace(/\r\n/g, "\n")
    .split(/^Ludivo\s+v?\d[^\n]*$/m)
    .map((block) =>
      block
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => /^[-*]\s+/.test(line))
        .map((line) => line.replace(/^[-*]\s+/, "").replace(/\*\*/g, ""))
    )
    .filter((lines) => lines.length);
  const es = blocks[0] ?? [];
  return { es, en: blocks[1] ?? es };
}

export function toPublic(releases: Release[]): PublicRelease[] {
  const published = releases
    .filter((release) => !release.draft && !release.prerelease)
    .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
  return published.map((release, index) => ({
    version: release.tag_name.replace(/^v/, ""),
    date: release.published_at,
    latest: index === 0,
    url: release.html_url ?? null,
    notes: splitNotes(release.body ?? ""),
    files: release.assets
      .flatMap((asset) => {
        const kind = kindOf(asset.name);
        return kind && asset.url ? [{ kind, name: asset.name, url: asset.url, size: asset.size ?? null }] : [];
      })
      .sort((a, b) => ["exe", "msi", "appimage"].indexOf(a.kind) - ["exe", "msi", "appimage"].indexOf(b.kind)),
  }));
}

function json(body: unknown, status: number, cacheControl: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": cacheControl },
  });
}

export async function GET(): Promise<Response> {
  try {
    return json({ releases: toPublic(await fetchReleases()) }, 200, OK_CACHE);
  } catch {
    return json({ releases: null }, 502, ERROR_CACHE);
  }
}

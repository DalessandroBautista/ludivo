// Métricas de descarga y uso a partir de los contadores públicos de GitHub.
// - "web": archivos de nombre fijo (Ludivo-setup.exe, ...), los que bajan los botones de la web.
// - "github": archivos con versión, que baja el actualizador de la app o alguien desde GitHub.
// - "opens": consultas a latest.json; la app la pide cada vez que se abre.
interface ReleaseAsset {
  name: string;
  download_count: number;
}

interface Release {
  tag_name: string;
  draft: boolean;
  published_at: string | null;
  assets: ReleaseAsset[];
}

type Os = "windows" | "msi" | "linux";

interface Counts {
  windows: number;
  msi: number;
  linux: number;
  total: number;
}

interface VersionRow {
  version: string;
  publishedAt: string | null;
  web: Counts;
  github: Counts;
  opens: number;
}

const RELEASES_URL =
  "https://api.github.com/repos/DalessandroBautista/ludivo/releases?per_page=100";

const STABLE_NAMES = new Set(["ludivo-setup.exe", "ludivo-setup.msi", "ludivo.appimage"]);

// Descargas hechas al verificar cada publicación (curl a /download): no son de usuarios.
const TEST_DOWNLOADS: Record<string, Partial<Record<Os, number>>> = {
  "v0.4.3": { windows: 1 },
  "v0.4.4": { windows: 1 },
  "v0.4.5": { windows: 1, msi: 1, linux: 1 }
};

const empty = (): Counts => ({ windows: 0, msi: 0, linux: 0, total: 0 });

function osOf(name: string): Os | null {
  if (name.endsWith(".exe")) return "windows";
  if (name.endsWith(".msi")) return "msi";
  if (name.endsWith(".appimage")) return "linux";
  return null;
}

function add(counts: Counts, os: Os, n: number): void {
  counts[os] += n;
  counts.total += n;
}

function json(body: unknown, status: number, cacheControl: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cacheControl,
      "X-Robots-Tag": "noindex"
    }
  });
}

export async function GET(): Promise<Response> {
  try {
    const res = await fetch(RELEASES_URL, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "ludivo-web" }
    });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    const data: unknown = await res.json();
    if (!Array.isArray(data)) throw new Error("Unexpected GitHub payload");

    const versions: VersionRow[] = [];
    const web = empty();
    const github = empty();
    let opens = 0;
    let testExcluded = 0;

    for (const release of data as Release[]) {
      if (!release || release.draft) continue;
      const row: VersionRow = {
        version: release.tag_name,
        publishedAt: release.published_at,
        web: empty(),
        github: empty(),
        opens: 0
      };
      for (const asset of release.assets ?? []) {
        const name = (asset.name ?? "").toLowerCase();
        const n = asset.download_count ?? 0;
        if (name === "latest.json") {
          row.opens += n;
          continue;
        }
        const os = osOf(name);
        if (!os) continue;
        add(STABLE_NAMES.has(name) ? row.web : row.github, os, n);
      }
      const tests = TEST_DOWNLOADS[release.tag_name] ?? {};
      for (const os of ["windows", "msi", "linux"] as const) {
        const skip = Math.min(tests[os] ?? 0, row.web[os]);
        row.web[os] -= skip;
        row.web.total -= skip;
        testExcluded += skip;
      }
      for (const os of ["windows", "msi", "linux"] as const) {
        add(web, os, row.web[os]);
        add(github, os, row.github[os]);
      }
      opens += row.opens;
      versions.push(row);
    }

    return json(
      { web, github, opens, testExcluded, versions, updatedAt: new Date().toISOString() },
      200,
      "public, s-maxage=300, stale-while-revalidate=900"
    );
  } catch {
    return json({ error: "GitHub no respondió" }, 502, "public, s-maxage=60");
  }
}

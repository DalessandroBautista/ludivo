interface ReleaseAsset {
  name: string;
  download_count: number;
}

interface Release {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  assets: ReleaseAsset[];
}

const RELEASES_URL =
  "https://api.github.com/repos/DalessandroBautista/ludivo/releases?per_page=100";

const OK_CACHE = "public, s-maxage=900, stale-while-revalidate=3600";
const ERROR_CACHE = "public, s-maxage=60";

function json(body: unknown, status: number, cacheControl: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cacheControl
    }
  });
}

export async function GET(): Promise<Response> {
  try {
    const res = await fetch(RELEASES_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "ludivo-web"
      }
    });

    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);

    const data: unknown = await res.json();
    if (!Array.isArray(data)) throw new Error("Unexpected GitHub payload");

    const releases = data as Release[];

    let downloads = 0;
    for (const release of releases) {
      if (!release || release.draft) continue;
      for (const asset of release.assets ?? []) {
        const name = (asset.name ?? "").toLowerCase();
        if (name.endsWith(".exe") || name.endsWith(".msi")) {
          downloads += asset.download_count ?? 0;
        }
      }
    }

    const latest = releases.find((release) => release && !release.draft && !release.prerelease);

    return json(
      {
        downloads,
        version: latest?.tag_name ?? null,
        updatedAt: new Date().toISOString()
      },
      200,
      OK_CACHE
    );
  } catch {
    return json({ downloads: null, version: null }, 502, ERROR_CACHE);
  }
}

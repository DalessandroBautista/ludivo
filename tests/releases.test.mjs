import assert from "node:assert/strict";
import test from "node:test";
import { GET as getMetrics } from "../api/metrics.ts";
import { GET as getStats } from "../api/stats.ts";

const release = (tag, assets = [], options = {}) => ({
  tag_name: tag,
  draft: options.draft ?? false,
  prerelease: options.prerelease ?? false,
  published_at: options.published_at ?? "2026-01-01T00:00:00Z",
  assets,
});

const asset = (name, download_count) => ({ name, download_count });

function pageResponse(releases, nextUrl) {
  const headers = new Headers();
  if (nextUrl) headers.set("Link", `<${nextUrl}>; rel="next"`);
  return new Response(JSON.stringify(releases), { status: 200, headers });
}

async function withFetch(fetchImpl, callback) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = fetchImpl;
  try {
    return await callback();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function pageUrl(page) {
  return `https://api.github.com/repos/DalessandroBautista/ludivo/releases?per_page=100&page=${page}`;
}

test("stats sigue la paginación y conserva contrato y métricas de una respuesta válida", async () => {
  const calls = [];
  const result = await withFetch(async (input) => {
    const url = String(input);
    calls.push(url);
    if (url === "https://api.github.com/repos/DalessandroBautista/ludivo/releases?per_page=100") {
      return pageResponse(
        [
          release("v2.0.0", [
            asset("Ludivo-setup.exe", 7),
            asset("Ludivo-setup.msi", 3),
            asset("Ludivo.AppImage", 11),
            asset("latest.json", 100),
          ]),
          release("v2.1.0-rc.1", [asset("preview.exe", 2)], { prerelease: true }),
          release("v1.0.0-draft", [asset("draft.exe", 50)], { draft: true }),
        ],
        pageUrl(2),
      );
    }
    assert.equal(url, pageUrl(2));
    return pageResponse([
      release("v1.0.0", [asset("old.msi", 5), asset("old.exe", 13)]),
    ]);
  }, () => getStats());

  assert.equal(result.status, 200);
  assert.equal(result.headers.get("Content-Type"), "application/json");
  assert.equal(
    result.headers.get("Cache-Control"),
    "public, s-maxage=900, stale-while-revalidate=3600",
  );
  const { updatedAt, ...body } = await result.json();
  assert.equal(typeof updatedAt, "string");
  assert.deepEqual(body, { downloads: 30, version: "v2.0.0" });
  assert.deepEqual(calls, [
    "https://api.github.com/repos/DalessandroBautista/ludivo/releases?per_page=100",
    pageUrl(2),
  ]);
});

test("metrics agrega 101 versiones de ambas páginas sin mezclar su contrato", async () => {
  const firstPage = Array.from({ length: 100 }, (_, index) =>
    release(`v1.${index}.0`, [
      asset("Ludivo-setup.exe", 2),
      asset("Ludivo-setup.msi", 1),
      asset("Ludivo.AppImage", 3),
      asset("latest.json", 4),
    ]),
  );
  const secondPage = [
    release("v2.0.0", [
      asset("Ludivo-setup.exe", 5),
      asset("Ludivo-setup.msi", 6),
      asset("Ludivo.AppImage", 7),
      asset("latest.json", 8),
    ]),
  ];

  const result = await withFetch(async (input) =>
    String(input).includes("page=2")
      ? pageResponse(secondPage)
      : pageResponse(firstPage, pageUrl(2)),
  () => getMetrics());

  assert.equal(result.status, 200);
  assert.equal(result.headers.get("X-Robots-Tag"), "noindex");
  assert.match(result.headers.get("Cache-Control"), /s-maxage=300/);
  const body = await result.json();
  assert.equal(body.versions.length, 101);
  assert.deepEqual(body.web, { windows: 205, msi: 106, linux: 307, total: 618 });
  assert.deepEqual(body.github, { windows: 0, msi: 0, linux: 0, total: 0 });
  assert.equal(body.opens, 408);
});

test("metrics agrega exactamente 100 versiones de una sola página", async () => {
  const releases = Array.from({ length: 100 }, (_, index) =>
    release(`v1.${index}.0`, [asset("Ludivo-setup.exe", 1)]),
  );
  let requests = 0;
  const result = await withFetch(async () => {
    requests += 1;
    return pageResponse(releases);
  }, () => getMetrics());

  assert.equal(result.status, 200);
  assert.equal(requests, 1);
  const body = await result.json();
  assert.equal(body.versions.length, 100);
  assert.equal(body.web.windows, 100);
});

test("metrics conserva su contrato con estables, prereleases, borradores y assets por plataforma", async () => {
  const result = await withFetch(
    async () =>
      pageResponse([
        release(
          "v0.4.3",
          [
            asset("Ludivo-setup.exe", 2),
            asset("Ludivo-setup.msi", 3),
            asset("Ludivo.AppImage", 4),
            asset("Ludivo-v0.4.3.exe", 6),
            asset("latest.json", 5),
          ],
        ),
        release(
          "v0.5.0-rc.1",
          [asset("preview.exe", 7), asset("Ludivo.AppImage", 8), asset("latest.json", 9)],
          { prerelease: true },
        ),
        release(
          "v0.3.0-draft",
          [asset("Ludivo-setup.exe", 100), asset("latest.json", 200)],
          { draft: true },
        ),
      ]),
    () => getMetrics(),
  );

  assert.equal(result.status, 200);
  assert.equal(result.headers.get("Content-Type"), "application/json");
  assert.equal(
    result.headers.get("Cache-Control"),
    "public, s-maxage=300, stale-while-revalidate=900",
  );
  assert.equal(result.headers.get("X-Robots-Tag"), "noindex");
  const { updatedAt, ...body } = await result.json();
  assert.equal(typeof updatedAt, "string");
  assert.deepEqual(body, {
    web: { windows: 1, msi: 3, linux: 12, total: 16 },
    github: { windows: 13, msi: 0, linux: 0, total: 13 },
    opens: 14,
    testExcluded: 1,
    versions: [
      {
        version: "v0.4.3",
        publishedAt: "2026-01-01T00:00:00Z",
        web: { windows: 1, msi: 3, linux: 4, total: 8 },
        github: { windows: 6, msi: 0, linux: 0, total: 6 },
        opens: 5,
      },
      {
        version: "v0.5.0-rc.1",
        publishedAt: "2026-01-01T00:00:00Z",
        web: { windows: 0, msi: 0, linux: 8, total: 8 },
        github: { windows: 7, msi: 0, linux: 0, total: 7 },
        opens: 9,
      },
    ],
  });
});

test("ambos endpoints aceptan cero versiones y responden con sus agregados vacíos", async () => {
  await withFetch(async () => pageResponse([]), async () => {
    const stats = await getStats();
    assert.equal(stats.status, 200);
    assert.deepEqual(await stats.json().then(({ downloads, version }) => ({ downloads, version })), {
      downloads: 0,
      version: null,
    });

    const metrics = await getMetrics();
    assert.equal(metrics.status, 200);
    const body = await metrics.json();
    assert.deepEqual(body.web, { windows: 0, msi: 0, linux: 0, total: 0 });
    assert.deepEqual(body.github, { windows: 0, msi: 0, linux: 0, total: 0 });
    assert.equal(body.opens, 0);
    assert.deepEqual(body.versions, []);
  });
});

test("metrics no descuenta pruebas por debajo de cero cuando el contador del release es cero", async () => {
  const result = await withFetch(
    async () => pageResponse([release("v0.4.3", [asset("Ludivo-setup.exe", 0)])]),
    () => getMetrics(),
  );

  assert.equal(result.status, 200);
  const body = await result.json();
  assert.equal(body.versions[0].web.windows, 0);
  assert.equal(body.versions[0].web.total, 0);
  assert.equal(body.testExcluded, 0);
});

test("ambos endpoints fallan sin devolver agregados parciales si falla la página siguiente", async () => {
  const fetchSecondPageFails = async (input) =>
    String(input).includes("page=2")
      ? new Response("fallo", { status: 503 })
      : pageResponse([release("v1.0.0", [asset("setup.exe", 9)])], pageUrl(2));

  await withFetch(fetchSecondPageFails, async () => {
    const stats = await getStats();
    assert.equal(stats.status, 502);
    assert.deepEqual(await stats.json(), { downloads: null, version: null });
    assert.match(stats.headers.get("Cache-Control"), /s-maxage=60/);

    const metrics = await getMetrics();
    assert.equal(metrics.status, 502);
    assert.deepEqual(await metrics.json(), { error: "GitHub no respondió" });
    assert.match(metrics.headers.get("Cache-Control"), /s-maxage=60/);
  });
});

test("ambos endpoints rechazan payloads inválidos", async () => {
  await withFetch(async () => new Response(JSON.stringify({ items: [] })), async () => {
    assert.equal((await getStats()).status, 502);
    assert.equal((await getMetrics()).status, 502);
  });
});

test("ambos endpoints rechazan releases mal formados y contadores negativos", async () => {
  await withFetch(async () => pageResponse([{}]), async () => {
    assert.equal((await getStats()).status, 502);
    assert.equal((await getMetrics()).status, 502);
  });

  await withFetch(
    async () => pageResponse([release("v1.0.0", [asset("setup.exe", -1)])]),
    async () => {
      assert.equal((await getStats()).status, 502);
      assert.equal((await getMetrics()).status, 502);
    },
  );
});

test("el cliente corta la paginación cuando GitHub repite una página", async () => {
  await withFetch(
    async () => pageResponse([release("v1.0.0")], pageUrl(2)),
    async () => {
      const stats = await getStats();
      assert.equal(stats.status, 502);
      assert.deepEqual(await stats.json(), { downloads: null, version: null });
    },
  );
});

test("sigue el enlace canónico que GitHub devuelve por ID de repositorio", async () => {
  const next = "https://api.github.com/repositories/1494286786/releases?per_page=100&page=2";
  await withFetch(async url => url === next
    ? pageResponse([release("v1", [asset("old.exe", 3)])])
    : pageResponse([release("v2", [asset("new.exe", 5)])], next),
    async () => {
      const response = await getStats();
      assert.equal(response.status, 200);
      assert.equal((await response.json()).downloads, 8);
    });
});

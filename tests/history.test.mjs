import assert from "node:assert/strict";
import test from "node:test";
import { splitNotes, toPublic } from "../api/releases.ts";

test("separa las notas en español e inglés", () => {
  const body = "Ludivo 0.8.3\n\n- El inicio **alinea** las filas.\n\nLudivo 0.8.3\n\n- Home lines up every row.\n";
  assert.deepEqual(splitNotes(body), { es: ["El inicio alinea las filas."], en: ["Home lines up every row."] });
  assert.deepEqual(splitNotes("- Solo esto"), { es: ["Solo esto"], en: ["Solo esto"] });
  assert.deepEqual(splitNotes(""), { es: [], en: [] });
});

test("lista sólo versiones publicadas con sus instaladores versionados", () => {
  const asset = (name, url = `https://github.com/o/r/releases/download/x/${name}`) => ({ name, download_count: 1, url, size: 10 });
  const releases = toPublic([
    { tag_name: "v0.8.2", draft: false, prerelease: false, published_at: "2026-12-23T01:00:00Z", assets: [asset("Ludivo_0.8.2_x64-setup.exe")], body: "" },
    { tag_name: "v0.8.3", draft: false, prerelease: false, published_at: "2026-12-23T05:00:00Z", html_url: "https://github.com/o/r/releases/tag/v0.8.3",
      assets: [asset("Ludivo-setup.exe"), asset("Ludivo_0.8.3_amd64.AppImage"), asset("Ludivo_0.8.3_x64-setup.exe"), asset("Ludivo_0.8.3_x64-setup.exe.sig"), asset("Ludivo_0.8.3_x64_en-US.msi"), { name: "Ludivo_0.8.3_x64_en-US.msi", download_count: 0 }] },
    { tag_name: "v0.9.0", draft: true, prerelease: false, published_at: null, assets: [] },
  ]);
  assert.equal(releases.length, 2);
  assert.equal(releases[0].version, "0.8.3");
  assert.equal(releases[0].latest, true);
  assert.equal(releases[1].latest, false);
  assert.deepEqual(releases[0].files.map((f) => f.kind), ["exe", "msi", "appimage"]);
});

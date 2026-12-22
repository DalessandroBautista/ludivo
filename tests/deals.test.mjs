import assert from "node:assert/strict";
import test from "node:test";
import { GET, affiliateDeal } from "../api/deals.ts";

// URL real con la forma que devuelve IsThereAnyDeal: redirección propia de ITAD.
const ITAD_URL = "https://itad.link/018d9386-d141-7169-a0af-3349dedb00d2/";
const KNOWN_SHOPS = ["GOG", "Humble Store", "Green Man Gaming"];
const FULL_ENV = {
  GOG_AFFILIATE: "ludivo",
  HUMBLE_PARTNER: "ludivo",
  GMG_AFFILIATE: "ludivo",
};

test("no_env_means_untouched_url", () => {
  for (const shop of KNOWN_SHOPS) {
    const result = affiliateDeal(shop, ITAD_URL, {});
    assert.equal(result.url, ITAD_URL);
    assert.equal(result.affiliate, false);
  }
});

test("affiliate_flag_only_when_param_added", () => {
  // El flag sólo puede ser true si la URL cambió respecto de la que dio ITAD.
  // Los términos de ITAD prohíben modificar los datos provistos, así que la
  // URL nunca cambia y el flag nunca es true, incluso con variables configuradas.
  for (const shop of KNOWN_SHOPS) {
    const result = affiliateDeal(shop, ITAD_URL, FULL_ENV);
    assert.equal(result.affiliate, result.url !== ITAD_URL);
    assert.equal(result.url, ITAD_URL);
    assert.equal(result.affiliate, false);
  }
});

test("unknown_shop_is_untouched", () => {
  for (const shop of ["Steam", "Fanatical", ""]) {
    const result = affiliateDeal(shop, ITAD_URL, FULL_ENV);
    assert.equal(result.url, ITAD_URL);
    assert.equal(result.affiliate, false);
  }
});

test("las variables de entorno de afiliado no modifican la URL de ITAD (términos de ITAD)", () => {
  // "You MUST NOT change provided data in any way. This means that you can't
  // remove affiliate tags from the URLs, change prices and so on."
  const result = affiliateDeal("GOG", ITAD_URL, { GOG_AFFILIATE: "12345" });
  assert.deepEqual(result, { url: ITAD_URL, affiliate: false });
});

// Respuestas con la forma documentada de la API de ITAD (docs.isthereanydeal.com).
const LOOKUP_RESPONSE = { "app/221100": "018d937e-f835-710c-b95b-928e277b187e" };
const PRICES_RESPONSE = [
  {
    id: "018d937e-f835-710c-b95b-928e277b187e",
    deals: [
      {
        shop: { id: 35, name: "GOG" },
        price: { amount: 6.99, amountInt: 699, currency: "USD" },
        regular: { amount: 13.99, amountInt: 1399, currency: "USD" },
        cut: 50,
        voucher: null,
        storeLow: { amount: 6.99, amountInt: 699, currency: "USD" },
        flag: null,
        drm: [{ id: 1000, name: "Drm Free" }],
        platforms: [{ id: 1, name: "Windows" }],
        timestamp: "2026-12-01T01:20:50+01:00",
        expiry: null,
        url: ITAD_URL,
      },
    ],
  },
];

async function withEnv(env, callback) {
  const saved = {};
  for (const [name, value] of Object.entries(env)) {
    saved[name] = process.env[name];
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  try {
    return await callback();
  } finally {
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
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

test("GET conserva la URL de ITAD y agrega affiliate:false aunque haya variables de afiliado", async () => {
  const calls = [];
  const response = await withEnv(
    { ITAD_API_KEY: "clave-de-prueba", ...FULL_ENV },
    () => withFetch(async (input, init) => {
      const url = new URL(String(input));
      calls.push(url.pathname);
      assert.equal(url.searchParams.get("key"), "clave-de-prueba");
      if (url.pathname === "/lookup/id/shop/61/v1") {
        assert.deepEqual(JSON.parse(init.body), ["app/221100"]);
        return new Response(JSON.stringify(LOOKUP_RESPONSE));
      }
      assert.equal(url.pathname, "/games/prices/v3");
      assert.equal(url.searchParams.get("country"), "AR");
      assert.equal(url.searchParams.get("deals"), "true");
      assert.deepEqual(JSON.parse(init.body), ["018d937e-f835-710c-b95b-928e277b187e"]);
      return new Response(JSON.stringify(PRICES_RESPONSE));
    }, () => GET(new Request("https://ludivo.example/api/deals?country=AR&steam=221100"))),
  );

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["/lookup/id/shop/61/v1", "/games/prices/v3"]);
  const body = await response.json();
  assert.deepEqual(body, {
    deals: {
      "221100": {
        price: 6.99,
        regular: 13.99,
        cut: 50,
        currency: "USD",
        shop: "GOG",
        url: ITAD_URL,
        affiliate: false,
      },
    },
  });
});

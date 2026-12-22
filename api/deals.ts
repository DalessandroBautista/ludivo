// Mejores ofertas actuales de juegos de Steam, según IsThereAnyDeal.
// La clave vive en la variable ITAD_API_KEY de Vercel, no en la app.
//
// GET /api/deals?country=AR&steam=221100,532790
// -> { deals: { "221100": { price, regular, cut, currency, shop, url, affiliate } } }

const ITAD = "https://api.isthereanydeal.com";
const STEAM_SHOP = 61;
const MAX_IDS = 100;

interface Money {
  amount: number;
  currency: string;
}

interface ItadDeal {
  shop: { id: number; name: string };
  price: Money;
  regular: Money;
  cut: number;
  url: string;
}

interface ItadPrices {
  id: string;
  deals: ItadDeal[];
}

function json(body: unknown, status: number, maxAge: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge}`,
      "X-Robots-Tag": "noindex"
    }
  });
}

async function post<T>(path: string, key: string, body: unknown, extra: Record<string, string> = {}): Promise<T> {
  const url = new URL(path, ITAD);
  url.searchParams.set("key", key);
  for (const [name, value] of Object.entries(extra)) url.searchParams.set(name, value);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`itad ${path} ${res.status}`);
  return (await res.json()) as T;
}

// Decisión sobre enlaces de afiliado (2026-12-21): los términos de la API de
// IsThereAnyDeal (https://docs.isthereanydeal.com/, sección Terms of Service)
// dicen: "You MUST NOT change provided data in any way. This means that you
// can't remove affiliate tags from the URLs, change prices and so on. You MAY
// use only part of data provided and enrich them from your own sources."
// El `url` que devuelve ITAD es un enlace de redirección propio con sus
// etiquetas de afiliado: reemplazarlo o envolverlo con afiliados nuestros
// modificaría el dato provisto. Por eso NO se toca la URL y `affiliate` es
// siempre false. La infraestructura (campo en la respuesta + aviso en la app)
// queda lista por si ITAD autoriza explícitamente afiliados propios; las
// variables previstas por tienda serían GOG_AFFILIATE ("GOG"), HUMBLE_PARTNER
// ("Humble Store") y GMG_AFFILIATE ("Green Man Gaming").
export function affiliateDeal(
  _shop: string,
  url: string,
  _env: Record<string, string | undefined> = process.env
): { url: string; affiliate: boolean } {
  return { url, affiliate: false };
}

export async function GET(request: Request): Promise<Response> {
  const key = process.env.ITAD_API_KEY;
  if (!key) return json({ error: "deals_not_configured" }, 503, 300);

  const params = new URL(request.url).searchParams;
  const country = /^[A-Z]{2}$/.test(params.get("country") ?? "") ? (params.get("country") as string) : "US";
  const appids = [...new Set((params.get("steam") ?? "").split(",").filter((id) => /^\d{1,10}$/.test(id)))].slice(0, MAX_IDS);
  if (appids.length === 0) return json({ deals: {} }, 200, 3600);

  try {
    // appid de Steam -> id de IsThereAnyDeal.
    const lookup = await post<Record<string, string | null>>(
      `/lookup/id/shop/${STEAM_SHOP}/v1`,
      key,
      appids.map((id) => `app/${id}`)
    );
    const byItad = new Map<string, string>();
    for (const [shopId, itadId] of Object.entries(lookup)) {
      if (itadId) byItad.set(itadId, shopId.replace(/^app\//, ""));
    }
    if (byItad.size === 0) return json({ deals: {} }, 200, 6 * 3600);

    const prices = await post<ItadPrices[]>("/games/prices/v3", key, [...byItad.keys()], {
      country,
      deals: "true"
    });
    const deals: Record<string, unknown> = {};
    for (const game of prices) {
      const appid = byItad.get(game.id);
      const best = game.deals
        .filter((deal) => deal.cut > 0)
        .sort((a, b) => a.price.amount - b.price.amount)[0];
      if (!appid || !best) continue;
      const linked = affiliateDeal(best.shop.name, best.url);
      deals[appid] = {
        price: best.price.amount,
        regular: best.regular.amount,
        cut: best.cut,
        currency: best.price.currency,
        shop: best.shop.name,
        url: linked.url,
        affiliate: linked.affiliate
      };
    }
    return json({ deals }, 200, 6 * 3600);
  } catch {
    return json({ error: "deals_unavailable" }, 502, 120);
  }
}

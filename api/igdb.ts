// Puntuaciones y duración de un juego según IGDB (Twitch).
// La app de Ludivo no lleva las claves: las guarda este proxy en las variables
// TWITCH_CLIENT_ID y TWITCH_CLIENT_SECRET de Vercel.
//
// GET /api/igdb?title=Hades&steam=1145360
// -> { found: true, game: { name, url, critic, critic_count, users, users_count,
//      hours_main, hours_extra, hours_complete, steam_appid } }

const IGDB = "https://api.igdb.com/v4";
const STEAM_SOURCE = 1;
const WEEK = 7 * 24 * 3600;

interface ExternalGame {
  uid?: string;
  category?: number;
  external_game_source?: number;
}

interface IgdbGame {
  id: number;
  name: string;
  url?: string;
  aggregated_rating?: number;
  aggregated_rating_count?: number;
  rating?: number;
  rating_count?: number;
  external_games?: ExternalGame[];
}

interface TimeToBeat {
  hastily?: number;
  normally?: number;
  completely?: number;
}

let token: { value: string; expires: number } | null = null;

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

async function accessToken(clientId: string, secret: string): Promise<string> {
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const url = new URL("https://id.twitch.tv/oauth2/token");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("client_secret", secret);
  url.searchParams.set("grant_type", "client_credentials");
  const res = await fetch(url, { method: "POST" });
  if (!res.ok) throw new Error(`twitch ${res.status}`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return token.value;
}

async function query<T>(clientId: string, bearer: string, endpoint: string, body: string): Promise<T[]> {
  const res = await fetch(`${IGDB}/${endpoint}`, {
    method: "POST",
    headers: { "Client-ID": clientId, Authorization: `Bearer ${bearer}`, Accept: "application/json" },
    body
  });
  if (!res.ok) throw new Error(`igdb ${endpoint} ${res.status}`);
  return (await res.json()) as T[];
}

/** Igual que `normalize_title` de la app, en lo esencial. */
function normalize(title: string): string {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[™®©]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const GAME_FIELDS =
  "fields name,url,aggregated_rating,aggregated_rating_count,rating,rating_count," +
  "external_games.uid,external_games.category,external_games.external_game_source;";

function steamOf(game: IgdbGame): number | null {
  const steam = game.external_games?.find(
    (ext) => (ext.external_game_source ?? ext.category) === STEAM_SOURCE && ext.uid && /^\d+$/.test(ext.uid)
  );
  return steam ? Number(steam.uid) : null;
}

async function findBySteam(clientId: string, bearer: string, appid: number): Promise<IgdbGame | null> {
  // `external_game_source` reemplazó a `category`; se prueban los dos.
  for (const field of ["external_game_source", "category"]) {
    try {
      const rows = await query<{ game?: number }>(
        clientId,
        bearer,
        "external_games",
        `fields game; where uid = "${appid}" & ${field} = ${STEAM_SOURCE}; limit 1;`
      );
      const id = rows[0]?.game;
      if (id) {
        const games = await query<IgdbGame>(clientId, bearer, "games", `${GAME_FIELDS} where id = ${id};`);
        if (games[0]) return games[0];
      }
    } catch {
      // Campo no soportado: se prueba el otro.
    }
  }
  return null;
}

async function findByTitle(clientId: string, bearer: string, title: string): Promise<IgdbGame | null> {
  const safe = title.replace(/["\\]/g, " ").trim();
  const games = await query<IgdbGame>(clientId, bearer, "games", `search "${safe}"; ${GAME_FIELDS} limit 10;`);
  const wanted = normalize(title);
  // Solo coincidencias exactas de nombre: mejor sin nota que con la de otro juego.
  const exact = games.filter((game) => normalize(game.name) === wanted);
  exact.sort((a, b) => (b.rating_count ?? 0) + (b.aggregated_rating_count ?? 0) - (a.rating_count ?? 0) - (a.aggregated_rating_count ?? 0));
  return exact[0] ?? null;
}

const round = (value?: number) => (typeof value === "number" ? Math.round(value * 10) / 10 : null);
const hours = (secs?: number) => (secs ? Math.round((secs / 3600) * 10) / 10 : null);

/** Juegos sin final (Fortnite...) traen duraciones sin sentido: mejor no mostrarlas. */
function plausible(ttb?: TimeToBeat): TimeToBeat | undefined {
  if (!ttb) return undefined;
  const values = [ttb.hastily, ttb.normally, ttb.completely].filter((v): v is number => typeof v === "number" && v > 0);
  const ordered = values.every((v, i) => i === 0 || v >= values[i - 1]);
  return ordered && values.every((v) => v <= 500 * 3600) ? ttb : undefined;
}

export async function GET(request: Request): Promise<Response> {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const secret = process.env.TWITCH_CLIENT_SECRET;
  if (!clientId || !secret) return json({ error: "igdb_not_configured" }, 503, 300);

  const params = new URL(request.url).searchParams;
  const title = (params.get("title") ?? "").slice(0, 120);
  const steamParam = params.get("steam");
  const steam = steamParam && /^\d{1,10}$/.test(steamParam) ? Number(steamParam) : null;
  if (!title.trim() && steam === null) return json({ error: "title_required" }, 400, 3600);

  try {
    const bearer = await accessToken(clientId, secret);
    const game =
      (steam !== null ? await findBySteam(clientId, bearer, steam) : null) ??
      (title.trim() ? await findByTitle(clientId, bearer, title) : null);
    if (!game) return json({ found: false }, 200, 24 * 3600);

    const [rawTtb] = await query<TimeToBeat>(
      clientId,
      bearer,
      "game_time_to_beats",
      `fields hastily,normally,completely; where game_id = ${game.id}; limit 1;`
    ).catch(() => [] as TimeToBeat[]);
    const ttb = plausible(rawTtb);

    return json(
      {
        found: true,
        game: {
          name: game.name,
          url: game.url ?? null,
          critic: round(game.aggregated_rating),
          critic_count: game.aggregated_rating_count ?? null,
          users: round(game.rating),
          users_count: game.rating_count ?? null,
          hours_main: hours(ttb?.hastily),
          hours_extra: hours(ttb?.normally),
          hours_complete: hours(ttb?.completely),
          steam_appid: steam ?? steamOf(game)
        }
      },
      200,
      WEEK
    );
  } catch {
    return json({ error: "igdb_unavailable" }, 502, 120);
  }
}

// Sondagem do TMDB (passo 3). Só lê e imprime; não grava dados do TMDB.
// Uso: npm run tmdb:validar (lê TMDB_API_TOKEN de .env.local)
export {}; // torna o arquivo um módulo (await no topo)

const BASE = "https://api.themoviedb.org/3";
const token = process.env.TMDB_API_TOKEN;
if (!token) {
  console.error("Defina TMDB_API_TOKEN em .env.local (token de leitura da API).");
  process.exit(1);
}

// Resposta crua: o tipo real nasce no passo 4.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>;

async function chamar(caminho: string, params: Record<string, string> = {}) {
  const url = new URL(BASE + caminho);
  const query = { language: "pt-BR", ...params };
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
  });
  return { status: res.status, retryAfter: res.headers.get("retry-after"), corpo: (await res.json()) as Json };
}

async function obter(caminho: string, params?: Record<string, string>) {
  const r = await chamar(caminho, params);
  if (r.status !== 200) throw new Error(`${caminho} -> ${r.status} ${JSON.stringify(r.corpo)}`);
  return r.corpo;
}

function titulo(texto: string) {
  console.log(`\n=== ${texto} ===`);
}

async function generos() {
  titulo("Gêneros (pt-BR)");
  const { genres } = await obter("/genre/movie/list");
  console.log(genres.length, "gêneros:", genres.map((g: Json) => `${g.id}=${g.name}`).join(", "));
}

async function descobrir() {
  titulo("discover/movie (RN13, RN19)");
  const params = { include_adult: "false", "vote_count.gte": "100", sort_by: "vote_count.desc" };
  const p1 = await obter("/discover/movie", { ...params, page: "1" });
  console.log("total_results:", p1.total_results, "total_pages:", p1.total_pages);
  console.log("campos de um item:", Object.keys(p1.results[0]).join(", "));
  console.log("exemplo:", JSON.stringify({ ...p1.results[0], overview: "…" }));
  const limite = await chamar("/discover/movie", { ...params, page: "501" });
  console.log("página 501:", limite.status, JSON.stringify(limite.corpo).slice(0, 150));
}

const AMOSTRA = [603, 550, 496243, 598, 19, 3782]; // Matrix, Clube da Luta, Parasita, Cidade de Deus, Metrópolis, Viver (1952, sem data BR)

async function detalhes() {
  titulo("movie/{id} com credits, keywords e release_dates");
  for (const id of AMOSTRA) {
    const append = "credits,keywords,release_dates";
    const f = await obter(`/movie/${id}`, { append_to_response: append });
    const br = f.release_dates?.results?.find((r: Json) => r.iso_3166_1 === "BR");
    const diretores = f.credits.crew.filter((c: Json) => c.job === "Director").map((c: Json) => c.name);
    const ptEmBranco = !f.overview;
    let enSinopse: string | null = null;
    if (ptEmBranco) enSinopse = (await obter(`/movie/${id}`, { language: "en-US" })).overview || "(vazia também)";
    console.log(`\n[${id}] ${f.title} (orig.: ${f.original_title}) | adult=${f.adult}`);
    console.log("  release_date:", f.release_date, "| BR:", br ? JSON.stringify(br.release_dates.map((d: Json) => [d.type, d.release_date.slice(0, 10)])) : "sem data BR");
    console.log("  runtime:", f.runtime, "| nota:", f.vote_average, "| votos:", f.vote_count);
    console.log("  poster_path:", f.poster_path, "| sinopse pt-BR:", ptEmBranco ? `VAZIA (en: ${enSinopse})` : "ok");
    console.log("  direção:", diretores.join(", ") || "ausente", "| elenco (3):", f.credits.cast.slice(0, 3).map((c: Json) => c.name).join(", ") || "ausente");
    console.log("  gêneros:", f.genres.map((g: Json) => g.name).join(", "), "| palavras-chave:", f.keywords.keywords.length, f.keywords.keywords.slice(0, 5).map((k: Json) => k.name).join(", "));
  }
}

async function emCartaz() {
  titulo("now_playing no Brasil (RN16)");
  const r = await obter("/movie/now_playing", { region: "BR" });
  console.log("dates:", JSON.stringify(r.dates), "| total_results:", r.total_results, "| páginas:", r.total_pages);
  console.log("primeiros:", r.results.slice(0, 5).map((m: Json) => `${m.id} ${m.title} (${m.release_date})`).join(" | "));
}

async function ritmo() {
  titulo("Ritmo (rajada de 40 chamadas em paralelo)");
  const inicio = performance.now();
  const rs = await Promise.all(Array.from({ length: 40 }, () => chamar("/movie/603")));
  const ms = Math.round(performance.now() - inicio);
  const contagem: Record<number, number> = {};
  for (const r of rs) contagem[r.status] = (contagem[r.status] ?? 0) + 1;
  const com429 = rs.find((r) => r.status === 429);
  console.log(`${rs.length} chamadas em ${ms} ms (~${Math.round((rs.length / ms) * 1000)}/s). Status:`, JSON.stringify(contagem));
  if (com429) console.log("429 recebido. Retry-After:", com429.retryAfter);
}

for (const passo of [generos, descobrir, detalhes, emCartaz, ritmo]) await passo();

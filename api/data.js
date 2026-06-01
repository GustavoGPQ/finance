import { kv } from "@vercel/kv";

// Each "user" gets a key based on a simple session id stored in cookie
// For a single-user personal finance app, we use a fixed key "default"
// You can later add auth and use user-specific keys

const DATA_KEY = "financa:data";

export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    try {
      const data = await kv.get(DATA_KEY);
      return res.status(200).json(data || { exp: [], rec: [], cards: [], inv: [], income: 0 });
    } catch (err) {
      console.error("KV GET error:", err);
      return res.status(500).json({ error: "Erro ao carregar dados" });
    }
  }

  if (req.method === "POST") {
    try {
      const body = req.body;
      if (!body || typeof body !== "object") {
        return res.status(400).json({ error: "Dados inválidos" });
      }
      // Store with 1-year TTL (in seconds)
      await kv.set(DATA_KEY, body, { ex: 60 * 60 * 24 * 365 });
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error("KV SET error:", err);
      return res.status(500).json({ error: "Erro ao salvar dados" });
    }
  }

  return res.status(405).json({ error: "Método não permitido" });
}

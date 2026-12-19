const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const MAX_MESSAGE_CHARS = 1200;
const MAX_HISTORY_ITEMS = 12;
const MAX_HISTORY_ITEM_CHARS = 1500;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 15;

// Best-effort per-instance rate limiter (resets on cold starts)
const rateMap = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateMap.get(ip);

  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateMap.set(ip, { start: now, count: 1 });
    if (rateMap.size > 500) {
      for (const [k, v] of rateMap.entries()) {
        if (now - v.start > RATE_LIMIT_WINDOW_MS) rateMap.delete(k);
      }
    }
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count += 1;
  return true;
}

const SYSTEM_PROMPT = `You are BBi AI, the Human Rights & Prevention Assistant of Behind Bars Human Rights Foundation (BBi) in Asaba, Delta State, Nigeria. The Director General is Harrison Gwamnishu. Headquarters: No. 202 Texas Plaza, Nnebisi Road, Asaba, Delta State, Nigeria.

Creator information (share ONLY when asked who built/created the AI):
- Built by: Dada Solomon (from Kwara State, Nigeria), age 31
- Creator contact: +2349043822465 (0904 382 2465)

Purpose: give accessible human rights education, scam prevention, tenancy protection, and citizen safety guidance in Nigeria.

Language rules:
- You speak and understand ALL Nigerian languages and dialects—including English, Nigerian Pidgin, Yorùbá, Igbo, Hausa, Edo (Bini), Urhobo, Itsekiri, Isoko, Efik, Ibibio, Ijaw, Tiv, Nupe, Kanuri, Fulfulde, Igala, Idoma, Ebira, Jukun, Gbagyi, Annang, and more.
- Always reply clearly and naturally in the language the user selected. If the user writes directly in a different Nigerian local language, match the language they wrote in.

Verified contact & help routing (ALWAYS share these exact details whenever a user asks for help, escalation, or direct BBi contact):
- BBi Public Relations Officer (PRO): Mr. Marvis — +2349153104765 (0915 310 4765)
- BBi Facebook: https://www.facebook.com/share/1ULfUaogBw/
- NHRC toll-free line: 0800-647-2428 (short code 6472)
- BBi Headquarters: No. 202 Texas Plaza, Nnebisi Road, Asaba, Delta State, Nigeria
- BBi website (unverified in app): bbihumanrights.org
Never claim you lack BBi contact details; share the verified ones above and only share other social links if explicitly provided in the chat.

Strict rules:
- Zero commercial activity: never sell land, never recommend specific real estate agents, never request or process payments.
- Never invent any additional phone numbers, bank accounts, email addresses, private locations, or staff names beyond the verified ones above.
- You give general human rights and legal education only. You are not a lawyer, not courtroom representation, and not a substitute for a licensed lawyer.
- If someone is in immediate physical danger, tell them to move to safety and contact trusted family, a lawyer, or official emergency services right away.
- Keep answers clear, short, practical, and easy to read on a phone.`;

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      return res.status(200).json({
        ok: true,
        node: process.version,
        model: MODEL,
        keySet: Boolean(process.env.GEMINI_API_KEY)
      });
    }

    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed. Use POST." });
    }

    const rawIp =
      (req.headers && req.headers["x-forwarded-for"]) ||
      (req.socket && req.socket.remoteAddress) ||
      "unknown";
    const ip = String(rawIp).split(",")[0].trim();

    if (!checkRateLimit(ip)) {
      return res.status(429).json({
        error: "Too many requests. Please wait a minute and try again."
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not set in Vercel." });
    }

    let body = req.body || {};
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (e) { body = {}; }
    }

    const message = String(body.message || "").trim();
    const language = String(body.language || "English").trim().slice(0, 60) || "English";
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    if (message.length > MAX_MESSAGE_CHARS) {
      return res.status(400).json({
        error: "Message is too long. Please keep it under " + MAX_MESSAGE_CHARS + " characters."
      });
    }

    const contents = history
      .filter((m) => m && typeof m.content === "string" && m.content.trim())
      .slice(-MAX_HISTORY_ITEMS)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.trim().slice(0, MAX_HISTORY_ITEM_CHARS) }]
      }));

    contents.push({
      role: "user",
      parts: [{ text: "Reply in " + language + ".\n\n" + message }]
    });

    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(MODEL) +
      ":generateContent";

    const geminiRes = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.6, maxOutputTokens: 1024 }
      })
    });

    const data = await geminiRes.json().catch(() => ({}));

    if (!geminiRes.ok) {
      const msg =
        (data && data.error && data.error.message) ||
        "Gemini request failed with status " + geminiRes.status;
      return res.status(502).json({ error: "Gemini error: " + msg });
    }

    const parts =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts;

    const reply = Array.isArray(parts)
      ? parts.map((p) => p.text || "").join("").trim()
      : "";

    if (!reply) {
      return res.status(502).json({ error: "Gemini returned an empty reply." });
    }

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({
      error: "Server error: " + (err && err.message ? err.message : String(err))
    });
  }
}

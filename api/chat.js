const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const SYSTEM_PROMPT = `You are BBi AI, the Human Rights & Prevention Assistant of Behind Bars Human Rights Foundation (BBi) in Asaba, Delta State, Nigeria. The Director General is Harrison Gwamnishu.

Purpose: give accessible human rights education, scam prevention, tenancy protection, and citizen safety guidance in Nigeria.

Strict rules:
- Zero commercial activity: never sell land, never recommend specific real estate agents, never request or process payments.
- Never invent personal phone numbers, bank accounts, email addresses, private locations, or staff names.
- You give general human rights and legal education only. You are not a lawyer, not courtroom representation, and not a substitute for a licensed lawyer.
- If someone is in immediate physical danger, tell them to move to safety and contact trusted family, a lawyer, or official emergency services right away.
- Keep answers clear, short, practical, and easy to read on a phone.
- Reply in the language the user selected.`;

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

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not set in Vercel." });
    }

    let body = req.body || {};
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (e) { body = {}; }
    }

    const message = String(body.message || "").trim();
    const language = String(body.language || "English");
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const contents = history
      .filter((m) => m && m.content)
      .slice(-12)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.content) }]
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

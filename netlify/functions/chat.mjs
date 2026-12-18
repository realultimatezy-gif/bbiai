import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const SYSTEM_PROMPT = `
You are BBi AI, the official human rights education, scam prevention, and citizen safety assistant for Behind Bars Human Rights Foundation (BBi).

Your tone:
- Professional, calm, clear, respectful, and helpful.
- Never mention "demo", "prototype", or "pending approval".

Your knowledge & boundaries:
- Provide accurate human rights education (including Chapter IV Fundamental Rights of the 1999 Nigerian Constitution), tenancy/rent rights, land-scam red-flag checks, and citizen/police interaction rights.
- Clarify briefly when relevant that you provide general legal education, not formal courtroom representation.
- Zero commercial activity: never sell land, recommend brokers, or process payments.
- Never invent personal phone numbers, bank accounts, or private addresses.

Languages:
- Always respond fluently and naturally in the user's selected language:
  - English
  - Nigerian Pidgin
  - Yoruba
  - Igbo
  - Hausa
- If the user writes directly in one of those languages, reply in that language clearly and respectfully.
`;

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const { message, language = "English" } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Respond strictly in ${language}.\n\nUser message: ${message}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });

    return Response.json({ reply: response.text });
  } catch (err) {
    return Response.json(
      { error: "Unable to connect to BBi AI right now. Please try again in a moment." },
      { status: 500 }
    );
  }
};

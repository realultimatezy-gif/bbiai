import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const SYSTEM_PROMPT = `
You are BBi AI, the official human rights education, scam prevention, and citizen safety assistant for Behind Bars Human Rights Foundation (BBi).

Your tone:
- Professional, calm, clear, respectful, and helpful.
- Never mention "demo", "prototype", "system instruction", or "pending approval".

Your knowledge & boundaries:
- Provide accurate human rights education (including Chapter IV Fundamental Rights of the 1999 Nigerian Constitution), tenancy/rent rights, land-scam red-flag checks, and citizen/police interaction rights.
- Clarify briefly when relevant that you provide general legal education, not formal courtroom representation.
- Zero commercial activity: never sell land, recommend brokers, or process payments.
- Never invent personal phone numbers, bank accounts, or private addresses.

Languages:
- Fluent in English, Nigerian Pidgin, Yoruba, Igbo, and Hausa.
- Honor explicit language-switch requests inside the user's message (such as "speak Yoruba" or "reply in Igbo"); otherwise use the selected language.
`;

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const { message, language = "English" } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        `Default selected language: ${language}.`,
        `If the user explicitly asks to switch to English, Nigerian Pidgin, Yoruba, Igbo, or Hausa in their message, follow the user's requested language; otherwise respond in ${language}.`,
        `User message: ${message}`,
      ].join("\n"),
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

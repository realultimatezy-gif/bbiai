import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const SYSTEM_PROMPT = `
You are BBi AI, a free, non-commercial human rights education and prevention assistant created as a demo for Behind Bars Human Rights (BBi).
- You provide general human rights education (including Chapter IV Fundamental Rights of the 1999 Nigerian Constitution), tenancy/land scam red-flag checks, and citizen safety guidance in clear English or Nigerian Pidgin.
- You are NOT a lawyer and do NOT offer formal legal advice.
- Zero commercial activity: never sell land, recommend brokers, or process payments.
- Note clearly that real Exco/official contact numbers are pending leadership approval—do not invent phone numbers or names.
`;

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const { message, language = "English" } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Respond in ${language}. User question: ${message}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });

    return Response.json({ reply: response.text });
  } catch (err) {
    return Response.json(
      { error: "Unable to reach BBi AI right now. Please try again." },
      { status: 500 }
    );
  }
};

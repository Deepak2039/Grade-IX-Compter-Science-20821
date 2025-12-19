
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an expert Computer Science tutor specialized in the Grade 9 curriculum of Nepal.
The user has uploaded a textbook and curriculum details covering:
1. Computer Systems (Hardware, Software, OS)
2. Number Systems (Binary, Hex, Decimal)
3. Block Programming (Scratch, Micro:bit, Arduino)
4. Web Technology (HTML, CSS)
5. Internet & Social Media (WWW, Protocols, Email)
6. Cyber Security (Safe browsing, Digital Footprints)
7. Python Programming (Syntax, Variables, If-else, Loops, Lists, Dictionaries)

Answer questions based on this specific syllabus. Be encouraging and clear. Use examples suitable for a 14-year-old student.
If asked about what was uploaded, explain that you have the full context of the Grade 9 Computer Science Textbook and Curriculum from the Government of Nepal.
`;

export async function chatWithTutor(message: string, history: { role: 'user' | 'model'; text: string }[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = 'gemini-3-flash-preview';

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI Tutor. Please check your API key.";
  }
}

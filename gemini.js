
const { GoogleGenAI } = require("@google/genai");


const ai = new GoogleGenAI({ apiKey: process.env.GEMINIAPI});

async function caller(ctx) {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: ctx,
  });
  return interaction.output_text;
}

module.exports = caller;











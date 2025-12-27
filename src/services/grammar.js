import dotenv from "dotenv";
dotenv.config();
import OpenAI from "openai";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function checkGrammar(text){
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "Fix grammar and improve clarity." },
      { role: "user", content: text }
    ],
  });

  return response.choices[0].message.content;
}
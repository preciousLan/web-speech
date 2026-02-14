"use server";

import OpenAI from "openai";


const gemini = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/", 
});

export async function getAIResponse(userText: string) {
  console.log(userText);
  if (!userText) return "Please say something.";

  try {
    const completion = await gemini.chat.completions.create({
      model: "gemini-2.5-flash", 
      messages: [
        { role: "system", content: "You are a helpful voice assistant. reply the text simply, with no more than 50 words" },
        { role: "user", content: userText },
      ],
    });


    return completion.choices[0].message.content;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Sorry, something went wrong with the AI service.";
  }
}

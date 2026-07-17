import { OpenAI } from "openai";
import { Anthropic } from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server.js";
import { GoogleGenAI } from "@google/genai";
import { anthropicResponseSchema } from "@/schema.ts";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod.js";
import { SYSTEM_PROMPT, COMPARE_PROMPT } from "@/constant.ts";

async function responseChat(prompt: string) {
  const openaiApiKey = process.env.OPENAI_API_KEY;
  const anthropicApiKey = process.env.ANTHROPIC_API_KEY;
  const geminiApiKey = process.env.GEMINI_API_KEY;

  if (!openaiApiKey && !anthropicApiKey && !geminiApiKey) {
    throw new Error(
      "Missing API keys. Please check that OPENAI_API_KEY, ANTHROPIC_API_KEY, and GEMINI_API_KEY are set in your .env file."
    );
  }

  const openAI = new OpenAI({ apiKey: openaiApiKey });
  const anthropic = new Anthropic({ apiKey: anthropicApiKey });
  const gemini = new GoogleGenAI({ apiKey: geminiApiKey });

  const [openaiResponse, anthropicResponse, geminiResponse] = await Promise.all([
    openAI.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      response_format: {
        type: "json_object",
      },
    }),
    anthropic.messages.create({
      model: "claude-opus-4-5",
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1024,
      output_config: {
        format: zodOutputFormat(anthropicResponseSchema),
      },
    }),
    gemini.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
      },
    }),
  ]);

  const openaiResult = JSON.parse(openaiResponse.choices[0].message.content || "{}");
  const anthropicResult = JSON.parse((anthropicResponse.content[0] as { text: string }).text || "{}");
  const geminiResult = JSON.parse(geminiResponse.text || "{}");
  const combineResponse = {
    openai: openaiResult.message,
    anthropic: anthropicResult.message,
    gemini: geminiResult.message,
  };

  const compareResponse = await anthropic.messages.create({
    model: "claude-opus-4-5",
    system: COMPARE_PROMPT,
    messages: [{ role: "user", content: JSON.stringify(combineResponse) }],
    max_tokens: 1024,
    output_config: {
      format: zodOutputFormat(anthropicResponseSchema),
    },
  });
  const finalResult = JSON.parse((compareResponse.content[0] as { text: string }).text || "{}");

  const Response = {
    openai: openaiResult.message,
    anthropic: anthropicResult.message,
    gemini: geminiResult.message,
    best: finalResult.message,
  };

  return Response;
}

export async function POST(req: NextRequest) {
  try {
    const res = await req.json();
    if (!res.prompt) {
      return NextResponse.json({ success: false, message: "Prompt is required." }, { status: 400 });
    }
    const result = await responseChat(res.prompt);
    return NextResponse.json({ success: true, result }, { status: 200 });
  } catch (err) {
    console.error("API Chat Route Error:", err);
    return NextResponse.json(
      {
        success: false,
        message: (err as Error).message || "An unexpected error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}

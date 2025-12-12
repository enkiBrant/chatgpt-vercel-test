import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Missing message" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing OpenAI API key" },
        { status: 500 }
      );
    }
    

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o", // adapte selon ton accès
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: message },

        ],
      }),
    });

    const data = await response.json();
    console.log("OpenAI returned:", data)
    const answer = data.choices?.[0]?.message?.content ?? "No response";

    return NextResponse.json({ answer });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Error calling OpenAI" },
      { status: 500 }
    );
  }
}

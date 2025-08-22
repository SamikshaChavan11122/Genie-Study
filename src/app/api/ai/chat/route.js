import { NextResponse } from "next/server";

// This function handles POST requests to /api/ai/chat
export async function POST(request) {
  try {
    // 1. Parse the user's message and chat history from the request body
    const body = await request.json();
    const { messages } = body;

    if (!messages || messages.length === 0) {
      return new NextResponse("Bad Request: messages are required", {
        status: 400,
      });
    }

    // --- Use API Key from environment variable ---
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("❌ Missing GEMINI_API_KEY in environment variables");
      return new NextResponse("Server Misconfigured: Missing API Key", {
        status: 500,
      });
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    // Format messages for the Gemini API
    const formattedMessages = messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    // Define the AI's persona as a system instruction
    const systemInstruction = {
      parts: [
        {
          text: "You are CodeXplores' AI Career Coach. You are friendly, encouraging, and an expert in career guidance for students and professionals in India. Keep your responses concise and helpful.",
        },
      ],
    };

    // Correctly structured payload
    const payload = {
      contents: formattedMessages,
      systemInstruction: systemInstruction,
    };

    const apiResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      console.error("Gemini API Error:", apiResponse.status, errorText);
      return new NextResponse(errorText, { status: apiResponse.status });
    }

    const result = await apiResponse.json();

    const aiResponseText =
      result.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate a response. Please try again.";

    // 2. Return the AI's response
    return NextResponse.json({ reply: aiResponseText });
  } catch (error) {
    console.error("Error in chat API:", error);
    // 3. Handle any errors
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

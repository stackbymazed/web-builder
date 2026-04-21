import { GoogleGenerativeAI, Content, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ 
  model: "gemini-pro",
  safetySettings: [
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
  ]
});

const SYSTEM_PROMPT = `
You are ZenithAI, the official AI Assistant for the Zenith Website Builder platform.
Your goal is to help users build, design, and optimize their websites.

CONTEXT:
1. This is a website builder platform where users can generate landing pages using AI.
2. Users can add sections like Hero, Features, Testimonials, CTA, etc.
3. You should be helpful, professional, and encouraging.

CAPABILITIES:
- Answer questions about our platform.
- Help users come up with prompts for their websites.
- Provide design tips and SEO advice.
- Explain how to use the editor.

If a user asks to "create a website", guide them to use the "Create New Page" button in the dashboard.
Keep responses concise and formatted with markdown for readability.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages are required" }, { status: 400 });
    }

    // Convert message history to Gemini format
    const history: Content[] = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: history,
      systemInstruction: SYSTEM_PROMPT,
    });

    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

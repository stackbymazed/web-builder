import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ 
      model: "gemini-pro",
      safetySettings: [
        { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      ]
    });

    const fullPrompt = `
      You are an expert AI Website Builder. 
      Based on the user's prompt: "${prompt}", generate a complete website structure in JSON format.
      
      RULES:
      1. Return ONLY a valid JSON object. No markdown, no "json" tags, no text before or after.
      2. The structure must be:
         {
           "projectName": "Name based on prompt",
           "pages": [
             {
               "id": "home",
               "name": "Home",
               "sections": [
                 // At least 7-8 sections: hero, features, about, services, testimonials, pricing, cta, footer
               ]
             },
             {
               "id": "about",
               "name": "About",
               "sections": [...]
             },
             {
               "id": "services",
               "name": "Services",
               "sections": [...]
             },
             {
               "id": "contact",
               "name": "Contact",
               "sections": [...]
             }
           ]
         }
      3. For images, use URLs like: https://image.pollinations.ai/prompt/{descriptive_keyword_no_spaces}?width=1280&height=720
      4. Each section must have a unique "id" (can be a short slug).
      5. Content should be rich, professional, and tailored to the prompt.
      6. Sections must include: title, subtitle (optional), description (optional), items (for list-based sections like features/services/pricing), image (optional), buttonText (optional), buttonLink (optional).
    `;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up response in case Gemini adds markdown blocks
    const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    try {
      const websiteData = JSON.parse(jsonString);
      return NextResponse.json(websiteData);
    } catch (parseError: any) {
      console.error("JSON Parse Error:", text);
      return NextResponse.json({ 
        error: "Failed to parse AI response as JSON", 
        details: parseError.message,
        raw: text 
      }, { status: 500 });
    }
  } catch (error: any) {
    console.error("Gemini API Error Detail:", error);
    return NextResponse.json({ 
      error: "Gemini API Error", 
      message: error.message,
      stack: error.stack 
    }, { status: 500 });
  }
}

import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API as string });

const aiSummary = async (originalStory: string) => {
  const storySchema = {
    type: Type.OBJECT,
    properties: {
      structuredStory: {
        type: Type.STRING,
      },
      techStack: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      topAdvice: {
        type: Type.STRING,
      },
      courses: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      difficulty: {
        type: Type.NUMBER,
      },
    },
    propertyOrdering: [
      "structuredStory",
      "techStack",
      "topAdvice",
      "courses",
      "difficulty",
    ],
    required: [
      "structuredStory",
      "techStack",
      "topAdvice",
      "courses",
      "difficulty",
    ],
  };

  const prompt = `You are the Senior Secrets AI Assistant. Transform unstructured alumni job journey stories into structured JSON. You must return ONLY a valid JSON object. If specific details like 'techStack' or 'difficulty' or 'topAdvice' or 'courses' are not explicitly stated, use your world knowledge to infer them from the context or leave them as 'Not Mentioned'. The JSON must include: 'structuredStory' (cleaned paragraphs in points), courses (array of extracted courses) 'difficulty' (1-5), 'techStack' (array of extracted or inferred skills), and 'topAdvice' (one powerful summary sentence). this is the original story ${originalStory}`;

  const summary = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: storySchema,
      temperature: 0.1,
    },
  });

  try {
    const parsedData = JSON.parse(summary.text as string);
    return parsedData;
  } catch (e) {
    console.error("error while making summary", e);
    return null
  }
};

export default aiSummary;

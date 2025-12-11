import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ScriptAnalysis, GeneratedScript } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-build' });

// Schema for Step 1: Analysis
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    hookStrategy: { type: Type.STRING, description: "원본 대본이 초반 15초 동안 시청자를 사로잡는 방법 분석 (한국어)." },
    pacingAnalysis: { type: Type.STRING, description: "대본의 속도감, 편집 포인트, 정보 밀도 분석 (한국어)." },
    viralElements: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "심리적 트리거, 시청 지속 요인 등 바이럴 요소 (한국어)."
    },
    structureBreakdown: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          section: { type: Type.STRING },
          purpose: { type: Type.STRING }
        }
      },
      description: "대본의 구조적 단계별 분석 (도입부, 전개, 절정, 결말 등)."
    },
    suggestedTopics: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "이 대본의 구조와 형식을 적용하기에 가장 적합한 새로운 주제 5가지 추천."
    }
  },
  required: ["hookStrategy", "pacingAnalysis", "viralElements", "structureBreakdown", "suggestedTopics"]
};

// Schema for Step 2: Generation
const scriptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "클릭을 유도하는 높은 효율의 유튜브 제목." },
    thumbnailIdea: { type: Type.STRING, description: "높은 클릭률(CTR)을 위한 썸네일 아이디어." },
    scriptContent: { type: Type.STRING, description: "새로운 주제로 작성된 전체 대본 (Markdown 형식)." }
  },
  required: ["title", "thumbnailIdea", "scriptContent"]
};

// Step 1: Analyze Script & Suggest Topics
export const analyzeScript = async (originalScript: string): Promise<ScriptAnalysis> => {
  try {
    const prompt = `
      당신은 유튜브 알고리즘 및 시청 지속률(Retention) 전문가입니다.
      
      제공된 "원본 대본(Source Script)"을 분석하여 왜 이 영상이 성공했는지 구조적, 심리적으로 해부하세요.
      또한, 이 대본의 형식(포맷)을 적용했을 때 대박이 날 수 있는 "새로운 주제" 5가지를 추천해주세요.
      
      반드시 한국어로 출력해야 합니다.

      SOURCE SCRIPT:
      """
      ${originalScript}
      """
      
      Output strictly in JSON format according to the schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as ScriptAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

// Step 2: Generate New Script based on Topic
export const generateNewScript = async (originalScript: string, targetTopic: string): Promise<GeneratedScript> => {
  try {
    const prompt = `
      당신은 100만 유튜버의 전속 메인 작가입니다.
      
      1. "원본 대본(Source Script)"의 성공적인 구조, 톤앤매너, 후킹 전략, 페이싱을 그대로 벤치마킹하세요.
      2. 사용자가 선택한 "새로운 주제(Target Topic)"에 맞춰 완벽하게 새로운 대본을 작성하세요.
      
      - 원본의 문장 길이, 호흡, 시청자에게 말을 거는 방식 등을 모방하세요.
      - 내용은 새로운 주제에 맞게 창작되어야 합니다.
      - 결과물은 한국어로 작성하세요.

      SOURCE SCRIPT:
      """
      ${originalScript}
      """
      
      TARGET TOPIC:
      "${targetTopic}"
      
      Output strictly in JSON format according to the schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using standard model for generation
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: scriptSchema,
        temperature: 0.8, // Slightly higher creative freedom for writing
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as GeneratedScript;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};
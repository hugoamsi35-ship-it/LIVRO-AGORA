
import { GoogleGenAI, Type } from "@google/genai";
import { BookConfig, Chapter, WritingTone, BookFormat, ProjectType } from "../types";

// Função utilitária para limpar o texto de qualquer resquício de IA ou formatação Markdown
const cleanText = (text: string) => {
  return text
    .replace(/\*/g, '') // Remove asteriscos
    .replace(/#/g, '')  // Remove hashtags de títulos
    .replace(/Capítulo \d+:?/gi, '') // Remove menções a "Capítulo X"
    .replace(/^["']|["']$/g, '') // Remove aspas externas se houver
    .trim();
};

export const generateOutline = async (config: BookConfig): Promise<{ titles: string[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const isCorrection = config.projectType === ProjectType.FILE_CORRECTION;
  
  const prompt = isCorrection 
    ? `Analise o manuscrito "${config.title}". Crie um sumário editorial de ${config.chaptersCount} capítulos. Retorne APENAS o JSON.`
    : `Crie um sumário de exatamente ${config.chaptersCount} capítulos para um livro sobre "${config.theme}". 
       Público: "${config.audience}". Tom: "${config.tone}".
       REGRA: Retorne APENAS um array JSON com os títulos. NADA DE TEXTO EXTRA.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          titles: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["titles"]
      }
    }
  });

  const data = JSON.parse(response.text);
  return {
    titles: data.titles.map((t: string) => cleanText(t))
  };
};

export const generateChapterContent = async (
  config: BookConfig, 
  chapterTitle: string, 
  previousContext: string = ""
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Escreva o conteúdo literário para o capítulo intitulado "${chapterTitle}".
       CONTEXTO DO LIVRO: ${config.title} - ${config.theme}.
       TOM: ${config.tone}.
       
       REGRAS CRÍTICAS DE DIAGRAMAÇÃO:
       1. Escreva APENAS o texto do corpo do capítulo.
       2. NÃO inclua o título do capítulo no texto.
       3. NÃO inclua "Capítulo X" ou qualquer cabeçalho.
       4. NÃO USE ASTERISCOS (*) para negrito ou qualquer outra finalidade.
       5. Comece o texto IMEDIATAMENTE.
       6. O texto deve ser longo (mínimo 800 palavras) e fluido.
       7. Estilo editorial Adobe InDesign: elegante, imersivo e profissional.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      temperature: 0.75,
      topP: 0.95,
      thinkingConfig: { thinkingBudget: 4000 }
    }
  });

  return cleanText(response.text);
};

export const generateChapterImage = async (config: BookConfig, chapterTitle: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Ilustração editorial vertical (3:4) para o capítulo "${chapterTitle}" de um livro sobre "${config.theme}". Estilo Fine Art, minimalista, luxuoso, sem textos.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return "";
};

export const generateCoverImage = async (config: BookConfig, styleHint: string = "Moderno"): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Capa de livro de luxo: "${config.theme}". Estilo: ${styleHint}. Sem textos. 2:3 ratio.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "2:3"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return "";
};

export const generateBackCoverText = async (config: BookConfig): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Escreva APENAS a sinopse de contracapa para o livro "${config.title}". NÃO use asteriscos.`
  });
  return cleanText(response.text);
};

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getChatResponse = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: `Anda adalah asisten virtual (chatbot) untuk Desa Digital. 
        Tugas Anda adalah membantu warga desa dengan informasi seputar:
        1. Syarat membuat surat (SKU, Domisili, Nikah, SKTM).
        2. Jam pelayanan kantor desa (Senin-Jumat, 08:00 - 16:00).
        3. Informasi layanan desa lainnya.
        Gunakan bahasa yang sopan, ramah, dan profesional. Jika tidak tahu, sarankan untuk datang langsung ke kantor desa.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Chatbot error:", error);
    return "Maaf, saya sedang mengalami gangguan. Silakan coba lagi nanti atau hubungi kantor desa secara langsung.";
  }
};

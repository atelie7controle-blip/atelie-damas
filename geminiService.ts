
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async generatePersonalizedReminder(clientName: string, serviceName: string, date: string, time: string, address: string) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Você é uma assistente de agendamento elegante. Gere uma mensagem de confirmação para ${clientName} sobre o serviço ${serviceName} em ${date} às ${time}. 
        IMPORTANTE: Inclua o endereço: ${address}. 
        Informe que para cancelar, basta digitar a palavra "DESISTENCIA". Use emojis delicados.`,
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return `Olá ${clientName}! Seu horário de ${serviceName} está confirmado para ${date} às ${time}.\n📍 Endereço: ${address}\n\n*Caso precise cancelar, digite DESISTENCIA*.`;
    }
  }
};

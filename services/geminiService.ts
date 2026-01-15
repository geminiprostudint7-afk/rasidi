
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeBusiness(data: any) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `أنا صاحب متجر أستخدم تطبيق "رصيدي" للمحاسبة الذكية. بناءً على بياناتي التالية، قدم لي نصائح عملية واحترافية باللغة العربية: ${JSON.stringify(data)}`,
        config: {
          systemInstruction: "أنت المساعد الذكي المدمج في تطبيق 'رصيدي'. مهمتك هي تحليل البيانات المالية للتجار ومساعدتهم على إدارة ديونهم وزيادة أرباحهم. ردك يجب أن يكون مهنياً، مشجعاً، ومنظماً في نقاط واضحة.",
        }
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      return "عذراً، المستشار الذكي غير متاح حالياً بسبب مشكلة في الاتصال. يرجى التأكد من الإنترنت والمحاولة لاحقاً.";
    }
  }

  async generateDebtReminder(customerName: string, amount: number) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `قم بصياغة رسالة واتساب ودودة واحترافية للعميل (${customerName}) لتذكيره بمديونية قدرها (${amount} ريال). اجعل الرسالة تشجع على السداد دون إزعاج.`,
      });
      return response.text;
    } catch (error) {
      return `مرحباً ${customerName}، نود تذكيركم بمستحقات متجرنا المتبقية لديكم وقدرها ${amount} ر.س. شكراً لثقتكم بنا.`;
    }
  }
}

export const geminiService = new GeminiService();

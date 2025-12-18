
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY || '' });
  }

  async analyzeVulnerability(vulnName: string, description: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Act as a senior cybersecurity analyst. Provide a professional executive summary and mitigation steps for the following vulnerability: ${vulnName}. Context: ${description}`,
      });
      return response.text;
    } catch (error) {
      console.error("AI Analysis Error:", error);
      return "Unable to perform AI analysis at this time.";
    }
  }

  async generateSecurityReport(targets: any[], vulnerabilities: any[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Generate a high-level summary report for a penetration testing engagement. Targets: ${JSON.stringify(targets)}, Vulnerabilities: ${JSON.stringify(vulnerabilities)}. Format with Markdown.`,
      });
      return response.text;
    } catch (error) {
      console.error("Report Generation Error:", error);
      return "Error generating AI report summary.";
    }
  }
}

export const geminiService = new GeminiService();

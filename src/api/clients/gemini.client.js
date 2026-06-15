export class GeminiClient {
  constructor() {
    this.name = 'Gemini';
    this.icon = '🌟';
    this.color = 'from-blue-400 to-cyan-500';
    this.description = 'Google • Mejor para respuestas creativas';
    this.apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
  }

  async chatCompletion({ systemPrompt, userMessage }) {
    try {
      if (!this.apiKey || this.apiKey.includes('tu-clave')) {
        return '⚠️ Configura tu API key de Gemini en el archivo .env';
      }

      const fullPrompt = `${systemPrompt}\n\nEstudiante: ${userMessage}\n\nTutor:`;
      
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 300 }
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0]) {
        return data.candidates[0].content.parts[0].text;
      }
      return 'No pude generar una respuesta. ¿Intentamos de nuevo? 🤔';
    } catch (error) {
      console.error('Error Gemini:', error);
      return 'Error de conexión con Gemini. ¿Intentamos otra vez? 🌟';
    }
  }
}
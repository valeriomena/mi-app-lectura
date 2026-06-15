export class GroqClient {
  constructor() {
    this.name = 'Groq';
    this.icon = '⚡';
    this.color = 'from-orange-400 to-red-500';
    this.description = 'El más rápido • Respuestas instantáneas';
    this.apiKey = import.meta.env.VITE_GROQ_API_KEY || '';
    this.baseUrl = 'https://api.groq.com/openai/v1/chat/completions';
  }

  async chatCompletion({ systemPrompt, userMessage }) {
    try {
      if (!this.apiKey || this.apiKey.includes('tu-clave')) {
        return '⚠️ No has configurado la API key de Groq. Revisa tu archivo .env';
      }

      console.log('🔑 Usando Groq con clave:', this.apiKey.substring(0, 10) + '...');

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userMessage }
          ],
          temperature: 0.7,
          max_tokens: 300
        })
      });

      console.log('📡 Groq response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('❌ Error de Groq:', errorData);
        if (response.status === 401) {
          return '🔑 API key de Groq inválida. Verifica en: https://console.groq.com/keys';
        }
        if (response.status === 429) {
          return '⏳ Límite alcanzado. Espera un momento.';
        }
        return `❌ Error de Groq: ${errorData.error?.message || 'Error desconocido'}`;
      }

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        return data.choices[0].message.content;
      }
      return 'No pude procesar tu mensaje. 🤔';
    } catch (error) {
      console.error('Error Groq:', error);
      return 'Error de conexión con Groq. ¿Intentamos de nuevo? ⚡';
    }
  }
}
class OpenAIClient {
  constructor() {
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    this.baseUrl = 'https://api.openai.com/v1/chat/completions';
  }

  async chatCompletion({ systemPrompt, userMessage }) {
    console.log('🚀 Intentando conectar con OpenAI...');
    
    try {
      if (!this.apiKey || this.apiKey.includes('tu-clave')) {
        return '⚠️ No has configurado tu API key. Abre el archivo .env y agrega tu clave de OpenAI.';
      }

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userMessage }
          ],
          temperature: 0.7,
          max_tokens: 300
        })
      });

      console.log('📡 Código de respuesta:', response.status);

      if (response.status === 429) {
        return '⚠️ Has excedido el límite de solicitudes o no tienes créditos.';
      }
      if (response.status === 401) {
        return '🔑 API key inválida. Verifica tu archivo .env';
      }
      if (response.status === 402) {
        return '💰 Sin créditos disponibles.';
      }
      if (!response.ok) {
        return `❌ Error del servidor (${response.status}). Intenta más tarde.`;
      }

      const data = await response.json();
      if (data && data.choices && data.choices[0] && data.choices[0].message) {
        console.log('✅ Respuesta exitosa de OpenAI');
        return data.choices[0].message.content;
      } else {
        return 'Recibí una respuesta extraña. ¿Intentamos de nuevo? 🤔';
      }
    } catch (error) {
      console.error('❌ Error de conexión:', error);
      if (error.message.includes('Failed to fetch')) {
        return '📡 Error de conexión. Verifica tu internet.';
      }
      return '😅 Algo salió mal. ¿Intentamos otra vez?';
    }
  }
}

export const openAIClient = new OpenAIClient();
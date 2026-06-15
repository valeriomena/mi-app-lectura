export class HuggingFaceClient {
  constructor() {
    this.name = 'Hugging Face';
    this.icon = '🤗';
    this.color = 'from-yellow-400 to-amber-500';
    this.description = 'Modelos educativos • Ideal para niños';
    this.apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY || '';
    this.baseUrl = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3';
  }

  async chatCompletion({ systemPrompt, userMessage }) {
    if (!this.apiKey || this.apiKey.includes('tu-clave')) {
      return '⚠️ Configura tu API key de Hugging Face en el archivo .env';
    }

    console.log('🤗 Probando Hugging Face...');
    
    const fullPrompt = `<s>[INST] ${systemPrompt}\n\nPregunta del estudiante: ${userMessage} [/INST]</s>`;
    
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          inputs: fullPrompt,
          parameters: {
            max_new_tokens: 300,
            temperature: 0.7,
            return_full_text: false
          }
        })
      });

      console.log('📡 Hugging Face status:', response.status);

      if (response.status === 503) {
        return '⏳ El modelo está despertando. Intenta en 20 segundos.';
      }

      if (!response.ok) {
        return '🤗 Hugging Face no está disponible. ¡Usa Groq que funciona perfecto! ⚡';
      }

      const data = await response.json();
      let text = '';
      if (Array.isArray(data)) {
        text = data[0]?.generated_text || '';
      } else {
        text = data.generated_text || '';
      }
      
      if (text) return text;
      return 'No pude generar una respuesta. ¿Intentamos con Groq? ⚡';
      
    } catch (error) {
      console.error('Error Hugging Face:', error);
      return 'Error de conexión. Te recomiendo usar Groq ⚡';
    }
  }
}
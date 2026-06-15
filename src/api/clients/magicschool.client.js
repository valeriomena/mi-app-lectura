export class MagicSchoolClient {
  constructor() {
    this.name = 'MagicSchool AI';
    this.icon = '🧙‍♂️';
    this.color = 'from-indigo-500 to-purple-600';
    this.description = 'Tutor educativo especializado';
    this.baseUrl = 'https://api.groq.com/openai/v1/chat/completions';
    this.apiKey = import.meta.env.VITE_GROQ_API_KEY || '';
  }

  async generateComprehensionQuestions(text, type = 'understanding') {
    const prompts = {
      understanding: `Eres un profesor experto en comprensión lectora para niños de 9 años. Basado en el siguiente texto, genera 3 preguntas que evalúen si el estudiante COMPRENDIÓ lo que leyó:

TEXTO: "${text}"

Genera exactamente 3 preguntas en formato JSON:
[
  {
    "pregunta": "¿Qué pasó primero en la historia?",
    "tipo": "secuencia",
    "respuesta_esperada": "Respuesta correcta aquí"
  }
]`,

      inference: `Basado en este texto para niños de 9 años:
"${text}"

Genera 3 preguntas INFERENCIALES (que requieran pensar más allá de lo que dice el texto):

Formato JSON:
[
  {
    "pregunta": "¿Por qué crees que...?",
    "tipo": "inferencia",
    "pista": "Pista para ayudar al estudiante"
  }
]`,

      vocabulary: `Basado en este texto para niños de 9 años:
"${text}"

Identifica 3 palabras que podrían ser difíciles y genera preguntas sobre su significado:

Formato JSON:
[
  {
    "palabra": "palabra difícil",
    "pregunta": "¿Qué significa...?",
    "opciones": ["A", "B", "C"],
    "correcta": "A"
  }
]`
    };

    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { 
              role: "system", 
              content: "Eres MagicSchool AI, un asistente educativo especializado. Responde SIEMPRE en formato JSON válido." 
            },
            { role: "user", content: prompts[type] || prompts.understanding }
          ],
          temperature: 0.7,
          max_tokens: 800,
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices[0]) {
        const content = data.choices[0].message.content;
        return JSON.parse(content);
      }
      
      return null;
    } catch (error) {
      console.error('Error MagicSchool:', error);
      return null;
    }
  }

  async generateSummary(text, level = 'intermediate') {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "Eres un profesor que crea resúmenes educativos para niños de 9 años."
            },
            {
              role: "user",
              content: `Crea un resumen de este texto en 3 niveles:
              
NIVEL BÁSICO (2 oraciones simples):
NIVEL INTERMEDIO (3-4 oraciones):
NIVEL AVANZADO (párrafo completo):

TEXTO: "${text}"

Responde en formato JSON:
{
  "basico": "...",
  "intermedio": "...",
  "avanzado": "..."
}`
            }
          ],
          temperature: 0.5,
          max_tokens: 500,
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        return JSON.parse(data.choices[0].message.content);
      }
      return null;
    } catch (error) {
      console.error('Error generando resumen:', error);
      return null;
    }
  }

  async provideFeedback(studentAnswer, correctAnswer) {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "Eres un profesor amable que da retroalimentación a niños de 9 años. Sé motivador y constructivo."
            },
            {
              role: "user",
              content: `Compara la respuesta del estudiante con la respuesta correcta y da retroalimentación:

RESPUESTA DEL ESTUDIANTE: "${studentAnswer}"
RESPUESTA CORRECTA: "${correctAnswer}"

Da retroalimentación en formato JSON:
{
  "es_correcto": true/false,
  "felicitacion": "Mensaje motivador",
  "sugerencia": "Qué mejorar",
  "pista": "Pista para la próxima"
}`
            }
          ],
          temperature: 0.8,
          max_tokens: 300,
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        return JSON.parse(data.choices[0].message.content);
      }
      return null;
    } catch (error) {
      console.error('Error feedback:', error);
      return null;
    }
  }
}

export const magicSchoolClient = new MagicSchoolClient();
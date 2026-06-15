import { GeminiClient } from './clients/gemini.client';
import { GroqClient } from './clients/groq.client';
import { HuggingFaceClient } from './clients/huggingface.client';

const AI_PROVIDERS = {
  groq: new GroqClient(),      // GROQ PRIMERO (funciona)
  gemini: new GeminiClient(),
  huggingface: new HuggingFaceClient(),
};

// Cambiar la IA por defecto a Groq (que ya funciona)
let currentAI = 'groq';

export function getAvailableAIs() {
  return Object.entries(AI_PROVIDERS).map(([key, client]) => ({
    id: key,
    name: client.name,
    icon: client.icon,
    color: client.color,
    description: client.description,
    active: key === currentAI
  }));
}

export function setCurrentAI(aiId) {
  if (AI_PROVIDERS[aiId]) {
    currentAI = aiId;
    console.log(`🤖 IA cambiada a: ${AI_PROVIDERS[aiId].name}`);
    return true;
  }
  return false;
}

export function getCurrentAI() {
  return {
    id: currentAI,
    name: AI_PROVIDERS[currentAI].name,
    icon: AI_PROVIDERS[currentAI].icon,
    color: AI_PROVIDERS[currentAI].color,
    description: AI_PROVIDERS[currentAI].description,
  };
}

export async function chatWithAI({ systemPrompt, userMessage }) {
  const client = AI_PROVIDERS[currentAI];
  return await client.chatCompletion({ systemPrompt, userMessage });
}
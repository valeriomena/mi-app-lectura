import React, { useState } from 'react';
import { STORY_DATA } from '../../data/storyData';
import { AITutorChat } from './AITutorChat';
import { MagicSchoolPanel } from '../magicschool/MagicSchoolPanel';

export function Nivel2Comprender({ onComplete }) {
  const [showMagicSchool, setShowMagicSchool] = useState(false);
  const [nivelCompletado, setNivelCompletado] = useState(false);

  const handleChatComplete = () => {
    console.log('✅ Nivel2Comprender: handleChatComplete ejecutado');
    setNivelCompletado(true);
    if (onComplete) onComplete();
  };

  const handleMagicSchoolComplete = () => {
    console.log('✅ MagicSchool completado');
    setNivelCompletado(true);
    if (onComplete) onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-xl p-6 border-2 border-gray-200 max-h-48 overflow-y-auto">
            <h4 className="font-bold text-sm text-gray-500 mb-2">📖 Texto de referencia:</h4>
            <p className="text-sm text-gray-700 whitespace-pre-line">{STORY_DATA.contenido}</p>
          </div>

          {!nivelCompletado && (
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <p className="text-green-800 font-medium mb-2">📋 Instrucciones:</p>
              <ul className="text-sm text-green-700 space-y-1">
                <li>💬 Usa el chat IA o MagicSchool para responder</li>
                <li>✅ Responde correctamente para completar el nivel</li>
                <li>🏆 ¡Desbloquea el Nivel 3!</li>
              </ul>
            </div>
          )}

          {nivelCompletado && (
            <div className="bg-green-100 rounded-xl p-6 text-center border-2 border-green-300 animate-bounce">
              <div className="text-5xl mb-3">🏆</div>
              <h3 className="text-2xl font-bold text-green-700 mb-2">¡Nivel 2 Completado!</h3>
              <p className="text-green-600">Respondiste correctamente las preguntas</p>
              <p className="text-green-500 font-medium mt-2">🔓 ¡Nivel 3 desbloqueado!</p>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('cambiarNivel', { detail: 3 }))}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg transition-all"
              >
                🎨 Ir al Nivel 3: Aplicar →
              </button>
            </div>
          )}

          <button
            onClick={() => setShowMagicSchool(!showMagicSchool)}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span className="text-xl">🧙‍♂️</span>
            {showMagicSchool ? 'Ocultar MagicSchool AI' : 'Abrir MagicSchool AI - Ayuda de Comprensión'}
          </button>

          {showMagicSchool && (
            <div className="animate-fadeIn">
              <MagicSchoolPanel onComplete={handleMagicSchoolComplete} />
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <AITutorChat 
            storyTitle={STORY_DATA.titulo}
            storyContent={STORY_DATA.contenido}
            mode="comprender"
            onComplete={handleChatComplete}
          />
        </div>
      </div>
    </div>
  );
}
import React, { useState, useCallback } from 'react';
import { STORY_DATA, CHARACTERS_TO_HIGHLIGHT, CHARACTER_NAMES } from '../../data/storyData';
import { HighlightableText } from '../common/HighlightableText';
import { AITutorChat } from './AITutorChat';
import { getCurrentAI } from '../../api/aiFactory';

export function Nivel1Recordar({ onComplete }) {
  const [selectedWords, setSelectedWords] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [allCorrect, setAllCorrect] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [currentAI, setCurrentAI] = useState(getCurrentAI());

  const handleWordClick = useCallback((wordData) => {
    setSelectedWords(prev => {
      // Verificar si ya está seleccionado
      const exists = prev.some(w => w.uniqueId === wordData.uniqueId);
      if (exists) {
        // Quitar de la lista
        return prev.filter(w => w.uniqueId !== wordData.uniqueId);
      } else {
        // Agregar a la lista
        return [...prev, wordData];
      }
    });
  }, []);

  // Obtener lista única de personajes seleccionados (sin duplicados por nombre)
  const getUniqueSelectedCharacters = () => {
    const seen = new Set();
    return selectedWords.filter(word => {
      const displayName = word.displayName;
      if (seen.has(displayName)) return false;
      seen.add(displayName);
      return true;
    });
  };

  const uniqueCharacters = getUniqueSelectedCharacters();

  const verificarRespuestas = () => {
    const personajesEsperados = STORY_DATA.nivel1.personajes;
    
    // Obtener los displayNames únicos seleccionados
    const selectedNames = uniqueCharacters.map(w => w.displayName);
    
    // Verificar que todos los personajes esperados estén seleccionados
    const personajesCorrectos = personajesEsperados.every(p => 
      selectedNames.some(s => s === p || s.includes(p) || p.includes(s))
    );

    const lugarCorrecto = selectedPlace === STORY_DATA.nivel1.lugar;
    const tiempoCorrecto = selectedTime === STORY_DATA.nivel1.tiempo;

    const correcto = personajesCorrectos && lugarCorrecto && tiempoCorrecto;
    setAllCorrect(correcto);
    setShowResults(true);

    if (correcto) {
      setTimeout(() => onComplete(), 2000);
    }
  };

  const personajesCorrectos = STORY_DATA.nivel1.personajes.every(p => 
    uniqueCharacters.some(w => w.displayName === p || w.displayName.includes(p) || p.includes(w.displayName))
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Columna izquierda: Texto y actividades */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Texto subrayable */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-lg flex items-center gap-2">
                <span>📖</span> {STORY_DATA.titulo}
              </h4>
              <button
                onClick={() => setShowChat(!showChat)}
                className="lg:hidden px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl text-sm font-bold hover:shadow-lg transition-all"
              >
                💬 {showChat ? 'Ocultar Tutor' : 'Tutor IA'}
              </button>
            </div>
            <HighlightableText
              text={STORY_DATA.contenido}
              highlights={CHARACTERS_TO_HIGHLIGHT}
              onWordClick={handleWordClick}
              selectedWords={selectedWords}
              mode="characters"
            />
            <div className="mt-3 flex items-center gap-2 text-sm bg-blue-50 rounded-lg p-3 border border-blue-200">
                <span className="text-2xl">👆</span>
                <span className="font-bold text-blue-800">Instrucción:</span>
                <span className="text-gray-700">
                    Haz clic en las palabras que creas que son <span className="font-bold text-blue-600">personajes</span> de la historia.
                    <span className="block text-xs text-gray-500 mt-1">¡Hay 6 personajes! Búscalos en el texto.</span>
                </span>
                </div>
          </div>

          {/* Actividades */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* 1. Personajes subrayados */}
            <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
              <h5 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                <span>✏️</span> Personajes
                <span className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">
                  {uniqueCharacters.length}/6
                </span>
              </h5>
              <div className="flex flex-wrap gap-1.5 min-h-[60px]">
                {uniqueCharacters.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">Subraya personajes en el texto amarillo...</p>
                ) : (
                  uniqueCharacters.map((char) => (
                    <span 
                      key={char.uniqueId} 
                      className="bg-yellow-300 text-blue-900 px-2 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1"
                    >
                      {char.displayName}
                      <button 
                        onClick={() => handleWordClick(char)}
                        className="text-red-500 hover:text-red-700 font-bold ml-0.5"
                        title="Quitar"
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>
              {showResults && (
                <p className={`mt-2 text-xs font-bold ${personajesCorrectos ? 'text-green-600' : 'text-red-600'}`}>
                  {personajesCorrectos ? '✅ ¡Todos los personajes!' : `❌ Faltan ${6 - uniqueCharacters.length} personajes`}
                </p>
              )}
            </div>

            {/* 2. Lugar */}
            <div className="bg-green-50 rounded-xl p-4 border-2 border-green-200">
              <h5 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>📍</span> Lugar
              </h5>
              <div className="space-y-1.5">
                {[
                  STORY_DATA.nivel1.lugar,
                  'La estación de policía de Zootopia',
                  'La pastelería de Gideon',
                  'El bosque'
                ].map(place => (
                  <button
                    key={place}
                    onClick={() => setSelectedPlace(place)}
                    className={`w-full p-2 rounded-lg text-left text-xs transition-all ${
                      selectedPlace === place
                        ? 'bg-green-500 text-white shadow-md'
                        : 'bg-white text-green-700 border border-green-200 hover:border-green-400'
                    }`}
                  >
                    {selectedPlace === place ? '✓ ' : '○ '}{place}
                  </button>
                ))}
              </div>
              {showResults && (
                <p className={`mt-2 text-xs font-bold ${selectedPlace === STORY_DATA.nivel1.lugar ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedPlace === STORY_DATA.nivel1.lugar ? '✅ Correcto' : '❌ Incorrecto'}
                </p>
              )}
            </div>

            {/* 3. Tiempo */}
            <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
              <h5 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                <span>⏰</span> ¿Cuándo?
              </h5>
              <div className="space-y-1.5">
                {[
                  STORY_DATA.nivel1.tiempo,
                  'Cuando Judy era niña',
                  'Durante su primer caso policial',
                  'Antes de entrar a la policía'
                ].map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`w-full p-2 rounded-lg text-left text-xs transition-all ${
                      selectedTime === time
                        ? 'bg-purple-500 text-white shadow-md'
                        : 'bg-white text-purple-700 border border-purple-200 hover:border-purple-400'
                    }`}
                  >
                    {selectedTime === time ? '✓ ' : '○ '}{time}
                  </button>
                ))}
              </div>
              {showResults && (
                <p className={`mt-2 text-xs font-bold ${selectedTime === STORY_DATA.nivel1.tiempo ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedTime === STORY_DATA.nivel1.tiempo ? '✅ Correcto' : '❌ Incorrecto'}
                </p>
              )}
            </div>
          </div>

          {/* Botón de verificación */}
          <div className="text-center">
            {!allCorrect && (
              <button
                onClick={verificarRespuestas}
                disabled={uniqueCharacters.length === 0}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-bold hover:shadow-lg transition-all text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                🔍 Verificar respuestas
              </button>
            )}
            
            {showResults && !allCorrect && (
              <div className="bg-red-50 rounded-xl p-4 mt-4 border border-red-200">
                <p className="text-red-700 font-bold">⚠️ Revisa tus respuestas:</p>
                <ul className="text-sm text-red-600 mt-2 list-disc list-inside">
                  {!personajesCorrectos && <li>Faltan personajes por subrayar (6 en total)</li>}
                  {selectedPlace !== STORY_DATA.nivel1.lugar && <li>El lugar no es correcto</li>}
                  {selectedTime !== STORY_DATA.nivel1.tiempo && <li>El tiempo no es correcto</li>}
                </ul>
              </div>
            )}

            {showResults && allCorrect && (
              <div className="bg-green-100 rounded-xl p-6 animate-bounce mt-4">
                <p className="text-2xl font-bold text-green-700">
                  🎉 ¡Excelente! Nivel 1 completado
                </p>
                <p className="text-green-600 mt-2">Pasando al Nivel 2: Comprender...</p>
              </div>
            )}
          </div>
        </div>

        {/* Columna derecha: Chat IA */}
        <div className={`${showChat ? 'block' : 'hidden lg:block'}`}>
          <AITutorChat 
            storyTitle={STORY_DATA.titulo}
            storyContent={STORY_DATA.contenido}
          />
        </div>
      </div>
    </div>
  );
}
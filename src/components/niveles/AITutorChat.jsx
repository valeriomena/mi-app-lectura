import React, { useState, useRef, useEffect } from 'react';
import { chatWithAI, getCurrentAI } from '../../api/aiFactory';
import { TUTOR_PROMPTS } from '../../api/prompts/tutor.prompts';
import { IASelector } from '../selector/IASelector';

export function AITutorChat({ storyTitle, storyContent, mode = 'recordar', onComplete }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [currentAIInfo, setCurrentAIInfo] = useState(getCurrentAI());
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [nivelCompletado, setNivelCompletado] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleIAChange = () => {
    setCurrentAIInfo(getCurrentAI());
  };

  const completarNivel = () => {
    if (nivelCompletado) return;
    setNivelCompletado(true);
    console.log('🎉 AITutorChat: NIVEL COMPLETADO');
    if (onComplete) {
      onComplete();
    }
  };

  const startSession = async () => {
    setIsLoading(true);
    setCurrentAIInfo(getCurrentAI());
    setCorrectAnswers(0);
    setNivelCompletado(false);
    
    try {
      let systemPrompt;
      let firstMessage;

      if (mode === 'comprender') {
        systemPrompt = `Eres un profesor de comprensión lectora para niños de 9 años (4° primaria).
        
        CUENTO: "${storyTitle}"
        ${storyContent}
        
        Los personajes de este cuento son: Judy Hopps, Sr. Hopps, Sra. Hopps, y Gideon Grey.

        INSTRUCCIONES IMPORTANTES:
        1. Haz EXACTAMENTE 4 preguntas de comprensión, UNA a la vez
        2. Usa SIEMPRE los nombres correctos: Judy, Sr. Hopps, Sra. Hopps, Gideon
        3. Después de cada respuesta del estudiante, haz la siguiente pregunta
        4. NO evalúes si es correcta o incorrecta, solo continúa
        5. Las 4 preguntas deben ser sobre:
           - Pregunta 1: ¿Quiénes son los personajes?
           - Pregunta 2: ¿Dónde ocurre la historia?
           - Pregunta 3: ¿Cuál es el problema?
           - Pregunta 4: ¿Cómo se resuelve?
        6. Después de la cuarta respuesta, despídete amablemente`;
        
        firstMessage = '¡Hola! 👋 Vamos a ver qué tanto comprendiste del cuento. Primera pregunta: ¿Quién es el personaje principal de la historia?';
      } else {
        systemPrompt = TUTOR_PROMPTS.NIVEL1(storyTitle, storyContent);
        firstMessage = 'Inicia la sesión de lectura. Saluda al estudiante y haz la primera pregunta sobre el cuento.';
      }

      const response = await chatWithAI({ systemPrompt, userMessage: firstMessage });

      setMessages([{
        id: Date.now(),
        role: 'tutor',
        content: response || '¡Hola! 👋 Soy tu tutor de lectura. ¿Empezamos?'
      }]);
      setSessionStarted(true);
    } catch (error) {
      setMessages([{
        id: Date.now(),
        role: 'tutor',
        content: '¡Hola! 👋 Soy tu tutor de lectura. ¿Empezamos?'
      }]);
      setSessionStarted(true);
    }
    setIsLoading(false);
  };

  const sendMessage = async (messageText) => {
    if (!messageText.trim() || isLoading || nivelCompletado) return;

    const studentMessage = { id: Date.now(), role: 'student', content: messageText };
    setMessages(prev => [...prev, studentMessage]);
    setInputValue('');
    setIsLoading(true);
    setCurrentAIInfo(getCurrentAI());

    // ============ CONTAR RESPUESTA AUTOMÁTICAMENTE ============
    if (mode === 'comprender' && messageText.trim().length >= 3) {
      setCorrectAnswers(prev => {
        const newCount = prev + 1;
        console.log(`✅ Respuesta ${newCount}/4 registrada automáticamente`);
        
        // Si llegó a 4, completar nivel
        if (newCount >= 4) {
          console.log('🎯 4 respuestas registradas - Completando nivel...');
          setTimeout(() => completarNivel(), 1000);
        }
        return newCount;
      });
    }

    try {
      let systemPrompt;
      if (mode === 'comprender') {
        systemPrompt = `Eres un profesor de comprensión lectora para niños de 9 años.
        CUENTO: "${storyTitle}"  ${storyContent}
        Historial: ${messages.slice(-6).map(m => `${m.role}: ${m.content}`).join('\n')}
        El estudiante respondió: "${messageText}"
        INSTRUCCIONES:
        1. NO evalúes la respuesta
        2. Simplemente haz la siguiente pregunta o despídete si ya son 4
        3. NO escribas "NIVEL_COMPLETADO" ni nada similar
        4. Sé amable y motivador`;
      } else {
        systemPrompt = TUTOR_PROMPTS.NIVEL1(storyTitle, storyContent);
      }

      const response = await chatWithAI({ systemPrompt, userMessage: messageText });

      const cleanResponse = response || 'Continuemos... 📖';
      setMessages(prev => [...prev, { id: Date.now(), role: 'tutor', content: cleanResponse }]);

    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now(), role: 'tutor', content: '¡Qué interesante! Continuemos... 📖' }]);
    }
    setIsLoading(false);
  };

  // ============ PANTALLA DE ÉXITO ============
  if (nivelCompletado) {
    const siguienteNivel = mode === 'comprender' ? 3 : 2;
    const siguienteNombre = mode === 'comprender' ? 'Aplicar' : 'Comprender';
    
    return (
      <div className="bg-white rounded-2xl shadow-xl border-2 border-green-300 overflow-hidden">
        <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-8 text-white text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-3xl font-bold mb-2">¡Nivel Completado!</h2>
          <p className="text-green-100 text-lg">
            {mode === 'comprender' 
              ? 'Respondiste las 4 preguntas' 
              : '¡Identificaste los elementos del cuento!'}
          </p>
          <div className="mt-4 bg-white/20 rounded-full px-4 py-2 inline-block">
            <span className="font-bold text-lg">
              {mode === 'comprender' ? '✅ 4/4 Completado' : '✅ Nivel 1 superado'}
            </span>
          </div>
        </div>
        <div className="p-6 text-center">
          <p className="text-gray-600 text-base mb-4">
            ¡Excelente trabajo! El Nivel {siguienteNivel}: {siguienteNombre} está desbloqueado.
          </p>
          <button
            onClick={() => {
              window.dispatchEvent(new CustomEvent('cambiarNivel', { detail: siguienteNivel }));
            }}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg transition-all text-lg"
          >
            {mode === 'comprender' ? '🎨 Ir al Nivel 3: Aplicar →' : '💡 Ir al Nivel 2: Comprender →'}
          </button>
        </div>
      </div>
    );
  }

  // ============ PANTALLA NORMAL DEL CHAT ============
  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-blue-200 overflow-hidden">
      <div className={`p-4 ${mode === 'comprender' ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-purple-400 via-blue-500 to-purple-600'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{mode === 'comprender' ? '💡' : '🤖'}</span>
            <div className="text-white">
              <h3 className="font-bold">{mode === 'comprender' ? 'Tutor de Comprensión' : 'Tutor de Lectura'}</h3>
              <p className="text-xs opacity-90">{currentAIInfo.name} • {mode === 'comprender' ? 'Nivel 2: Comprender' : 'Nivel 1: Recordar'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {mode === 'comprender' && sessionStarted && (
              <>
                <div className="bg-white/20 rounded-full px-3 py-1 text-white text-sm font-bold">✅ {correctAnswers}/4</div>
                <button onClick={completarNivel}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold transition-all shadow-lg"
                  title="Avanzar manualmente">⚡</button>
              </>
            )}
            <IASelector onSelect={handleIAChange} />
          </div>
        </div>
      </div>

      <div className="h-96 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-blue-50">
        {!sessionStarted ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">{mode === 'comprender' ? '🤔' : '📚'}</div>
            <p className="text-gray-600 mb-2 font-semibold">{mode === 'comprender' ? '¿Qué tanto comprendiste el cuento?' : '¡Elige tu Tutor IA favorito!'}</p>
            <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left border border-blue-200">
              <p className="font-bold text-blue-800 mb-2">📖 ¡Antes de empezar!</p>
              <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                <li><strong>Lee el cuento</strong> que aparece en el panel izquierdo</li>
                <li>Presta atención a los personajes, lugares y eventos</li>
                <li>Cuando estés listo, haz clic en <strong>Comenzar</strong></li>
                <li>La IA te hará preguntas sobre lo que leíste</li>
              </ol>
            </div>
            <button onClick={startSession} disabled={isLoading}
              className={`px-8 py-4 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 text-lg ${mode === 'comprender' ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-purple-500 to-blue-500'}`}>
              {isLoading ? '⏳ Preparando...' : '🚀 ¡Comenzar!'}
            </button>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${msg.role === 'tutor' ? 'bg-white border border-gray-100' : mode === 'comprender' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'}`}>
                  {msg.role === 'tutor' && <div className="flex items-center gap-1 mb-1"><span className="text-xs">{currentAIInfo.icon}</span><span className="text-xs text-gray-400">{currentAIInfo.name}</span></div>}
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start"><div className="bg-white p-4 rounded-2xl shadow-md"><div className="flex gap-1"><span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span><span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span></div></div></div>
            )}
          </>
        )}
        <div ref={chatEndRef} />
      </div>

      {sessionStarted && !nivelCompletado && (
        <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex gap-2">
            <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputValue)}
              placeholder={`Escribe tu respuesta... (${currentAIInfo.name})`}
              className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors" disabled={isLoading} />
            <button onClick={() => sendMessage(inputValue)} disabled={isLoading || !inputValue.trim()}
              className={`px-6 py-2 text-white rounded-xl transition-all disabled:opacity-50 font-medium shadow-md ${mode === 'comprender' ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-purple-500 to-blue-500'}`}>
              Enviar ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
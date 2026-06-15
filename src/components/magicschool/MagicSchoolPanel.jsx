import React, { useState } from 'react';
import { STORY_DATA } from '../../data/storyData';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

export function MagicSchoolPanel({ onComplete }) {
  const [questions, setQuestions] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [activeTab, setActiveTab] = useState('generator');

  const generateQuestions = async () => {
    setLoading(true);
    setQuestions(null);
    setSelectedAnswers({});
    setShowResults(false);

    try {
      const response = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `Eres un profesor experto creando preguntas de comprensión lectora para niños de 9 años (4° primaria).
              
Reglas:
1. Genera EXACTAMENTE 4 preguntas de opción múltiple
2. Cada pregunta debe tener 4 opciones (A, B, C, D)
3. Solo UNA opción es correcta
4. Las preguntas deben evaluar COMPRENSIÓN (no memoria)
5. Lenguaje simple y adecuado para niños

Responde ÚNICAMENTE con un array JSON válido.`
            },
            {
              role: "user",
              content: `Basado en este texto, genera 4 preguntas de comprensión con opciones múltiples:

${STORY_DATA.contenido}

Formato exacto de respuesta:
[
  {
    "pregunta": "¿Qué pasó primero en la historia?",
    "opciones": ["Opción A", "Opción B", "Opción C", "Opción D"],
    "correcta": 0,
    "explicacion": "Explicación simple de por qué es correcta"
  }
]

El índice "correcta" indica la posición (0=A, 1=B, 2=C, 3=D)`
            }
          ],
          temperature: 0.7,
          max_tokens: 1000
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices[0]) {
        const content = data.choices[0].message.content;
        const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
        const parsedQuestions = JSON.parse(cleanContent);
        setQuestions(Array.isArray(parsedQuestions) ? parsedQuestions : []);
      }
    } catch (error) {
      console.error('Error generando preguntas:', error);
      setQuestions([
        {
          pregunta: "¿Qué descubrió Judy sobre los aulladores?",
          opciones: [
            "Que son lobos bebés",
            "Que son flores que afectan a los depredadores",
            "Que son un trabalenguas",
            "Que son una plaga para los vegetales"
          ],
          correcta: 1,
          explicacion: "Judy descubre que los aulladores son flores que hacen que los depredadores se vuelvan agresivos"
        },
        {
          pregunta: "¿Cómo se sentía Gideon Grey sobre su comportamiento de niño?",
          opciones: [
            "Orgulloso de sus acciones",
            "No le importaba",
            "Apenado e inseguro",
            "Feliz por como actuó"
          ],
          correcta: 2,
          explicacion: "Gideon dice que era inseguro y temeroso, y se arrepiente de su comportamiento"
        },
        {
          pregunta: "¿Dónde ocurre esta conversación?",
          opciones: [
            "En la estación de policía",
            "En la madriguera de los Hopps",
            "En la pastelería de Gideon",
            "En el centro de Zootopia"
          ],
          correcta: 1,
          explicacion: "La escena ocurre en la madriguera de la familia Hopps en Bunnyburrow"
        },
        {
          pregunta: "¿Qué pasó primero en la historia?",
          opciones: [
            "Gideon trajo pays",
            "Judy habló con sus padres sobre sentirse culpable",
            "Los niños jugaron con las flores",
            "Judy descubrió lo de los aulladores"
          ],
          correcta: 1,
          explicacion: "La historia comienza con Judy hablando con sus padres sobre cómo se siente"
        }
      ]);
    }
    setLoading(false);
  };

  const generateSummary = async () => {
    setLoading(true);
    setSummary(null);

    try {
      const response = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "Eres un profesor que crea resúmenes educativos para niños de 9 años. Responde en formato JSON."
            },
            {
              role: "user",
              content: `Crea un resumen de este texto en 3 niveles:

NIVEL BÁSICO (2 oraciones simples):
NIVEL INTERMEDIO (3-4 oraciones):
NIVEL AVANZADO (párrafo completo):

TEXTO: "${STORY_DATA.contenido}"

Responde en formato JSON:
{
  "basico": "...",
  "intermedio": "...",
  "avanzado": "..."
}`
            }
          ],
          temperature: 0.5,
          max_tokens: 500
        })
      });

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        const content = data.choices[0].message.content;
        const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
        setSummary(JSON.parse(cleanContent));
      }
    } catch (error) {
      console.error('Error generando resumen:', error);
      setSummary({
        basico: "Judy visita a sus padres y se siente culpable por lo que pasó con los depredadores. Luego descubre que las flores aulladores pueden ser la causa del problema.",
        intermedio: "Judy Hopps regresa a casa de sus padres sintiéndose culpable por cómo afectó a los depredadores. Allí se encuentra con Gideon Grey, quien se disculpa por su comportamiento de niño. Mientras hablan, Judy descubre que las flores llamadas aulladores podrían ser las responsables del comportamiento agresivo de los depredadores.",
        avanzado: "En esta escena de Zootopia, Judy Hopps visita la madriguera de sus padres en Bunnyburrow después de haber renunciado a la policía, sintiéndose culpable por el daño causado a los depredadores. Durante la conversación con sus padres, aparece Gideon Grey, quien le pide disculpas por su comportamiento agresivo durante la infancia, explicando que actuaba así por inseguridad. La conversación deriva hacia las flores aulladores, y Judy tiene una revelación: estas flores podrían ser la causa del comportamiento salvaje de los depredadores, lo que cambia completamente su perspectiva sobre el caso."
      });
    }
    setLoading(false);
  };

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex
    }));
  };

  const verificarRespuestas = () => {
    if (!questions) return;
    let correct = 0;
    questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.correcta) correct++;
    });
    setScore(correct);
    setShowResults(true);
  };

  const reiniciar = () => {
    setQuestions(null);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const handleAvanzarNivel = () => {
    if (onComplete) onComplete();
    window.dispatchEvent(new CustomEvent('cambiarNivel', { detail: 3 }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧙‍♂️</span>
            <div>
              <h3 className="font-bold text-lg">MagicSchool AI</h3>
              <p className="text-xs opacity-90">Comprensión Lectora</p>
            </div>
          </div>
          {questions && !showResults && (
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
              {Object.keys(selectedAnswers).length}/{questions.length}
            </span>
          )}
        </div>
      </div>

      <div className="flex border-b">
        <button onClick={() => setActiveTab('generator')} className={`flex-1 py-3 text-sm font-medium transition-all ${activeTab === 'generator' ? 'border-b-2 border-indigo-500 text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}>🤖 Preguntas IA</button>
        <button onClick={() => setActiveTab('web')} className={`flex-1 py-3 text-sm font-medium transition-all ${activeTab === 'web' ? 'border-b-2 border-indigo-500 text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}>🌐 MagicSchool Web</button>
        <button onClick={() => setActiveTab('summary')} className={`flex-1 py-3 text-sm font-medium transition-all ${activeTab === 'summary' ? 'border-b-2 border-indigo-500 text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}>📄 Resumen</button>
      </div>

      <div className="p-4">
        {activeTab === 'generator' && (
          <div>
            {!questions ? (
              <div className="text-center py-8">
                <span className="text-5xl block mb-4">🤖</span>
                <p className="text-gray-600 mb-4 font-medium">Generador de Preguntas de Comprensión</p>
                <button onClick={generateQuestions} disabled={loading}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50">
                  {loading ? <span className="flex items-center gap-2"><span className="animate-spin">⚡</span> Generando...</span> : '✨ Generar Preguntas'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 mb-2">📝 Selecciona la respuesta correcta:</p>
                
                {questions.map((q, questionIndex) => (
                  <div key={questionIndex} className={`rounded-xl p-4 border-2 transition-all ${
                    showResults ? (selectedAnswers[questionIndex] === q.correcta ? 'bg-green-50 border-green-400' : 'bg-red-50 border-red-300')
                    : selectedAnswers[questionIndex] !== undefined ? 'bg-indigo-50 border-indigo-300' : 'bg-gray-50 border-gray-200'}`}>
                    <p className="font-bold text-gray-800 mb-3 flex items-start gap-2">
                      <span className="bg-indigo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">{questionIndex + 1}</span>
                      {q.pregunta}
                    </p>
                    <div className="space-y-2 pl-8">
                      {q.opciones.map((opcion, optionIndex) => {
                        const letra = String.fromCharCode(65 + optionIndex);
                        const isSelected = selectedAnswers[questionIndex] === optionIndex;
                        const isCorrect = q.correcta === optionIndex;
                        let buttonStyle = 'bg-white border-gray-300 hover:border-indigo-400 text-gray-700';
                        if (isSelected && !showResults) buttonStyle = 'bg-indigo-100 border-indigo-400 text-indigo-800 font-bold';
                        if (showResults) {
                          if (isCorrect) buttonStyle = 'bg-green-200 border-green-400 text-green-800 font-bold';
                          else if (isSelected && !isCorrect) buttonStyle = 'bg-red-200 border-red-400 text-red-800';
                          else buttonStyle = 'bg-gray-100 border-gray-200 text-gray-400';
                        }
                        return (
                          <button key={optionIndex} onClick={() => handleAnswerSelect(questionIndex, optionIndex)} disabled={showResults}
                            className={`w-full p-3 rounded-lg text-left text-sm transition-all border-2 flex items-center gap-3 ${buttonStyle}`}>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                              showResults && isCorrect ? 'bg-green-500 text-white' :
                              showResults && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                              isSelected ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                              {showResults && isCorrect ? '✓' : showResults && isSelected && !isCorrect ? '✗' : letra}
                            </span>
                            {opcion}
                          </button>
                        );
                      })}
                    </div>
                    {showResults && q.explicacion && (
                      <div className={`mt-3 pl-8 p-2 rounded-lg text-xs ${selectedAnswers[questionIndex] === q.correcta ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        💡 {q.explicacion}
                      </div>
                    )}
                  </div>
                ))}

                <div className="flex gap-3 pt-2">
                  {!showResults ? (
                    <>
                      <button onClick={verificarRespuestas} disabled={Object.keys(selectedAnswers).length < questions.length}
                        className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50">
                        ✅ Verificar ({Object.keys(selectedAnswers).length}/{questions.length})
                      </button>
                      <button onClick={reiniciar} className="px-4 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-all">🔄</button>
                    </>
                  ) : (
                    <div className="flex-1 space-y-3">
                      <div className={`text-center p-4 rounded-xl ${
                        score === questions.length ? 'bg-green-100 text-green-700' : 
                        score >= questions.length / 2 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                        <p className="text-2xl font-bold">{score}/{questions.length} correctas</p>
                        <p className="text-sm mt-1">
                          {score === questions.length ? '🏆 ¡Perfecto!' : score >= questions.length / 2 ? '👍 ¡Vas bien!' : '📚 Sigue practicando'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={reiniciar}
                          className="flex-1 py-2 bg-indigo-500 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all text-sm">
                          🔄 Generar Nuevas Preguntas
                        </button>
                        <button onClick={handleAvanzarNivel}
                          className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg transition-all text-sm">
                          🎨 Ir al Nivel 3 →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'web' && (
          <div className="space-y-4">
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-2">🌐 MagicSchool AI - Versión Web</h4>
              <div className="rounded-xl overflow-hidden border-2 border-indigo-300 shadow-lg">
                <iframe src="https://www.magicschool.ai/tools" className="w-full" style={{ height: '400px' }} title="MagicSchool AI" sandbox="allow-same-origin allow-scripts allow-popups allow-forms" loading="lazy" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'summary' && (
          <div>
            {!summary ? (
              <div className="text-center py-8">
                <span className="text-5xl block mb-4">📄</span>
                <button onClick={generateSummary} disabled={loading}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50">
                  {loading ? '⏳ Generando...' : '📄 Generar Resumen'}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-green-50 rounded-lg p-4 border border-green-200"><h5 className="font-bold text-green-700">🌱 Nivel Básico</h5><p className="text-sm text-gray-700 mt-2">{summary.basico}</p></div>
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200"><h5 className="font-bold text-blue-700">📘 Nivel Intermedio</h5><p className="text-sm text-gray-700 mt-2">{summary.intermedio}</p></div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200"><h5 className="font-bold text-purple-700">📚 Nivel Avanzado</h5><p className="text-sm text-gray-700 mt-2">{summary.avanzado}</p></div>
                <button onClick={generateSummary} disabled={loading} className="w-full py-2 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-all text-sm">🔄 Regenerar</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
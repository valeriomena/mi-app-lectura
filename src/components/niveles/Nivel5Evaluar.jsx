import React, { useState } from 'react';
import { useTracking } from '../../context/TrackingContext';

// Preguntas de evaluación (opinión - sin respuesta incorrecta)
const PREGUNTAS = [
  {
    id: 1,
    icono: '💭',
    pregunta: '¿Crees que Judy tomó una buena decisión?',
    opciones: [
      { id: 'a', texto: 'Sí, porque encontró una pista importante para resolver el problema.' },
      { id: 'b', texto: 'Sí, porque escuchó con atención lo que decían los demás.' },
      { id: 'c', texto: 'No, porque debió quedarse más tiempo con su familia.' },
      { id: 'd', texto: 'No estoy seguro(a).' }
    ]
  },
  {
    id: 2,
    icono: '🤔',
    pregunta: '¿Qué habrías hecho tú?',
    opciones: [
      { id: 'a', texto: 'Habría investigado más sobre las flores.' },
      { id: 'b', texto: 'Habría pedido ayuda a mis amigos para resolver el misterio.' },
      { id: 'c', texto: 'Habría hecho lo mismo que Judy y habría ido rápidamente a compartir la información.' },
      { id: 'd', texto: 'Habría esperado para estar completamente seguro(a) antes de actuar.' }
    ]
  },
  {
    id: 3,
    icono: '⭐',
    pregunta: '¿Cuál fue el momento más importante del cuento?',
    opciones: [
      { id: 'a', texto: 'Cuando Judy llegó a visitar a sus padres.' },
      { id: 'b', texto: 'Cuando Gideon le pidió perdón por su comportamiento de niño.' },
      { id: 'c', texto: 'Cuando Gideon mencionó los aulladores.' },
      { id: 'd', texto: 'Cuando Judy descubrió que los aulladores eran flores que volvían salvajes a los depredadores.' }
    ]
  }
];

export function Nivel5Evaluar({ onComplete }) {
  const [respuestas, setRespuestas] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [mostrarReflexion, setMostrarReflexion] = useState(false);
  const [nivelCompletado, setNivelCompletado] = useState(false);
  const { saveResponse, saveScore } = useTracking();

  const handleSelectOption = (preguntaId, opcionId) => {
    if (enviado || nivelCompletado) return;
    
    setRespuestas(prev => ({
      ...prev,
      [preguntaId]: opcionId
    }));
  };

  const todasRespondidas = () => {
    return PREGUNTAS.every(p => respuestas[p.id]);
  };

  const handleEnviar = () => {
    if (!todasRespondidas()) {
      alert('📝 Responde todas las preguntas antes de continuar.');
      return;
    }
    setEnviado(true);
    setMostrarReflexion(true);

    // Guardar respuestas en el tracking
    const respuestasTexto = {};
    PREGUNTAS.forEach(p => {
      const opcion = p.opciones.find(o => o.id === respuestas[p.id]);
      respuestasTexto[p.pregunta] = opcion?.texto || '';
    });

    saveResponse(5, respuestasTexto);
    saveScore(5, 100); // 100 porque no hay incorrectas
  };

  const handleCompletar = () => {
    if (nivelCompletado) return;
    setNivelCompletado(true);
    console.log('✅ Nivel 5 completado, llamando onComplete()');
    
    if (onComplete) {
      onComplete();
    } else {
      console.error('❌ onComplete no está definido en Nivel5Evaluar');
    }
  };

  const reiniciar = () => {
    setRespuestas({});
    setEnviado(false);
    setMostrarReflexion(false);
    setNivelCompletado(false);
  };

  const getTextoRespuesta = (preguntaId) => {
    const pregunta = PREGUNTAS.find(p => p.id === preguntaId);
    const opcion = pregunta?.opciones.find(o => o.id === respuestas[preguntaId]);
    return opcion?.texto || '';
  };

  const respuestasCount = Object.keys(respuestas).length;

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-yellow-200 overflow-hidden">
      {/* Cabecera */}
      <div className="bg-gradient-to-r from-yellow-400 to-amber-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">⭐ Evalúa lo Aprendido</h2>
            <p className="text-yellow-100 mt-1">
              Nivel 5: Evaluar • Da tu opinión sobre el cuento
            </p>
          </div>
          <div className="text-right">
            <div className="bg-white/20 rounded-full px-4 py-2">
              <span className="font-bold">{respuestasCount}/{PREGUNTAS.length}</span>
              <span className="text-sm ml-1">respondidas</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Instrucciones */}
        {!enviado && (
          <div className="bg-yellow-50 rounded-xl p-4 mb-6 border border-yellow-200">
            <p className="text-yellow-800 font-medium mb-2">📋 Instrucciones:</p>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>💭 No hay respuestas correctas o incorrectas</li>
              <li>✅ Simplemente elige la opción con la que más te identifiques</li>
              <li>📝 Debes responder todas las preguntas</li>
              <li>🌟 ¡Tu opinión es lo más importante!</li>
            </ul>
          </div>
        )}

        {/* Mensaje de éxito */}
        {enviado && !nivelCompletado && (
          <div className="bg-green-100 rounded-xl p-6 mb-6 text-center border-2 border-green-300 animate-bounce">
            <div className="text-5xl mb-3">🌟</div>
            <h3 className="text-2xl font-bold text-green-700 mb-2">
              ¡Excelente reflexión!
            </h3>
            <p className="text-green-600">
              Has completado la evaluación. No hay respuestas incorrectas, 
              ¡lo importante es que pensaste sobre el cuento!
            </p>
            <button
              onClick={handleCompletar}
              className="mt-4 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transition-all text-lg"
            >
              🚀 Completar Nivel 5
            </button>
          </div>
        )}

        {/* Nivel completado */}
        {nivelCompletado && (
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-6 mb-6 text-center border-2 border-green-400">
            <div className="text-6xl mb-3">🏆</div>
            <h3 className="text-2xl font-bold text-green-700 mb-2">
              ¡Nivel 5 Completado!
            </h3>
            <p className="text-green-600 text-lg">
              🔓 ¡El Nivel 6: Crear está desbloqueado!
            </p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('cambiarNivel', { detail: 6 }))}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold hover:shadow-lg transition-all"
            >
              🚀 Ir al Nivel 6: Crear →
            </button>
          </div>
        )}

        {/* Preguntas */}
        <div className="space-y-6">
          {PREGUNTAS.map((pregunta, index) => (
            <div 
              key={pregunta.id}
              className={`bg-gray-50 rounded-xl p-5 border-2 transition-all ${
                respuestas[pregunta.id] 
                  ? enviado 
                    ? 'border-green-300 bg-green-50' 
                    : 'border-yellow-300 bg-yellow-50'
                  : 'border-gray-200 hover:border-yellow-300'
              }`}
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl">{pregunta.icono}</span>
                <div>
                  <span className="text-xs text-gray-400 font-medium">
                    Pregunta {index + 1} de {PREGUNTAS.length}
                  </span>
                  <h3 className="font-semibold text-gray-800 text-lg mt-1">
                    {pregunta.pregunta}
                  </h3>
                </div>
              </div>

              <div className="space-y-2 ml-12">
                {pregunta.opciones.map((opcion) => {
                  const isSelected = respuestas[pregunta.id] === opcion.id;
                  
                  return (
                    <button
                      key={opcion.id}
                      onClick={() => handleSelectOption(pregunta.id, opcion.id)}
                      disabled={enviado}
                      className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                        isSelected
                          ? enviado
                            ? 'border-green-400 bg-green-100 shadow-md'
                            : 'border-yellow-400 bg-yellow-100 shadow-md'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      } ${enviado ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          isSelected
                            ? enviado
                              ? 'border-green-500 bg-green-500'
                              : 'border-yellow-500 bg-yellow-500'
                            : 'border-gray-300'
                        }`}>
                          {isSelected && (
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`text-sm ${isSelected ? 'font-medium text-gray-800' : 'text-gray-600'}`}>
                          {opcion.texto}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {enviado && respuestas[pregunta.id] && (
                <div className="ml-12 mt-3 p-3 bg-white rounded-lg border border-green-200">
                  <p className="text-xs text-green-600 font-medium mb-1">Tu respuesta:</p>
                  <p className="text-sm text-gray-700">{getTextoRespuesta(pregunta.id)}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Botones */}
        <div className="flex gap-3 justify-center mt-8">
          {!enviado ? (
            <>
              <button
                onClick={handleEnviar}
                disabled={!todasRespondidas()}
                className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {todasRespondidas() ? '✅ Enviar respuestas' : `📝 Responde ${PREGUNTAS.length - respuestasCount} más`}
              </button>
              <button
                onClick={reiniciar}
                className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all font-medium"
              >
                🔄 Reiniciar
              </button>
            </>
          ) : !nivelCompletado ? (
            <button
              onClick={handleCompletar}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transition-all text-lg animate-bounce"
            >
              🎉 ¡Completar Nivel 5!
            </button>
          ) : (
            <button
              onClick={reiniciar}
              className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all font-medium"
            >
              🔄 Responder de nuevo
            </button>
          )}
        </div>

        {mostrarReflexion && (
          <div className="mt-6 p-5 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-blue-800 font-medium mb-2">💡 Reflexión:</p>
            <p className="text-sm text-blue-700">
              En este tipo de preguntas no hay respuestas correctas o incorrectas. 
              Lo importante es que aprendiste a formar tu propia opinión sobre lo que lees. 
              ¡Cada lector puede interpretar una historia de manera diferente!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
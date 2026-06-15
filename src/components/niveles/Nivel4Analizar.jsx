import React, { useState, useEffect } from 'react';

// Datos del análisis del cuento
const ANALISIS_CUENTO = {
  titulo: "La pista de los aulladores",
  elementos: [
    { id: 'titulo', elemento: '📖 Título', respuesta: 'La pista de los aulladores' },
    { id: 'personajes', elemento: '👥 Personajes', respuesta: 'Judy, Gideon, Sr. Hopps, Sra. Hopps y los niños' },
    { id: 'lugar', elemento: '📍 Lugar', respuesta: 'La granja de la familia Hopps' },
    { id: 'problema', elemento: '❓ Problema', respuesta: 'Judy no encuentra la causa de lo que ocurre con los depredadores' },
    { id: 'solucion', elemento: '💡 Solución', respuesta: 'Descubre que las flores aulladoras son la causa del problema' },
    { id: 'ensenanza', elemento: '🌟 Enseñanza', respuesta: 'Aprender de los errores y no rendirse ayuda a resolver los problemas' }
  ]
};

export function Nivel4Analizar({ onComplete }) {
  // Estados para elementos (lado izquierdo) y respuestas mezcladas (lado derecho)
  const [elementos, setElementos] = useState([]);
  const [respuestas, setRespuestas] = useState([]);
  const [emparejamientos, setEmparejamientos] = useState({});
  const [draggedItem, setDraggedItem] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);

  // Inicializar el juego
  useEffect(() => {
    iniciarJuego();
  }, []);

  const iniciarJuego = () => {
    setElementos(ANALISIS_CUENTO.elementos);
    // Mezclar las respuestas
    const respuestasMezcladas = [...ANALISIS_CUENTO.elementos]
      .sort(() => Math.random() - 0.5)
      .map(e => ({ id: e.id, respuesta: e.respuesta }));
    setRespuestas(respuestasMezcladas);
    setEmparejamientos({});
    setIsComplete(false);
    setIsCorrect(false);
    setAttempts(0);
    setDraggedItem(null);
  };

  // Manejar inicio de arrastre de respuesta
  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  // Manejar soltar en un elemento
  const handleDrop = (e, elementoId) => {
    e.preventDefault();
    if (!draggedItem) return;

    // Si ya había una respuesta en este elemento, devolverla a disponibles
    const nuevaRespuesta = draggedItem.respuesta;
    
    setEmparejamientos(prev => {
      const nuevo = { ...prev };
      
      // Si el elemento ya tenía respuesta, liberarla
      if (nuevo[elementoId]) {
        setRespuestas(prevResp => [...prevResp, { id: elementoId, respuesta: nuevo[elementoId] }]);
      }
      
      // Asignar nueva respuesta
      nuevo[elementoId] = nuevaRespuesta;
      return nuevo;
    });

    // Remover la respuesta de disponibles
    setRespuestas(prev => prev.filter(r => r.respuesta !== nuevaRespuesta));
    setDraggedItem(null);
  };

  // Devolver respuesta a disponibles
  const handleRemoveEmparejamiento = (elementoId) => {
    setEmparejamientos(prev => {
      const nuevo = { ...prev };
      if (nuevo[elementoId]) {
        setRespuestas(prevResp => [...prevResp, { id: elementoId, respuesta: nuevo[elementoId] }]);
        delete nuevo[elementoId];
      }
      return nuevo;
    });
  };

  // Verificar respuestas
  const verificarAnalisis = () => {
    setAttempts(prev => prev + 1);

    // Verificar que todos los elementos tengan respuesta
    if (Object.keys(emparejamientos).length < ANALISIS_CUENTO.elementos.length) {
      alert('¡Empareja todos los elementos con su respuesta! 📝');
      return;
    }

    // Verificar cada emparejamiento
    let todasCorrectas = true;
    const resultados = {};

    ANALISIS_CUENTO.elementos.forEach(elem => {
      const esCorrecto = emparejamientos[elem.id] === elem.respuesta;
      resultados[elem.id] = esCorrecto;
      if (!esCorrecto) todasCorrectas = false;
    });

    setIsCorrect(todasCorrectas);
    setIsComplete(true);

    console.log('🔍 Resultados:', resultados);
    console.log('✅ Todas correctas:', todasCorrectas);

    if (todasCorrectas && onComplete) {
      setTimeout(() => onComplete(true), 2000);
    }
  };

  // Verificar si un emparejamiento es correcto (para mostrar después de verificar)
  const esEmparejamientoCorrecto = (elementoId) => {
    if (!isComplete) return null;
    const elemento = ANALISIS_CUENTO.elementos.find(e => e.id === elementoId);
    return emparejamientos[elementoId] === elemento?.respuesta;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 overflow-hidden">
      {/* Cabecera */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">🔍 Analiza el Cuento</h2>
            <p className="text-orange-100 mt-1">
              Nivel 4: Analizar • Arrastra cada respuesta al elemento correcto
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-orange-100">Intentos: {attempts}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Instrucciones */}
        <div className="bg-orange-50 rounded-xl p-4 mb-6">
          <p className="text-orange-800 font-medium mb-2">📋 Instrucciones:</p>
          <ol className="text-sm text-orange-700 space-y-1 list-decimal list-inside">
            <li>Lee cada elemento del análisis</li>
            <li>Arrastra la respuesta correcta desde la derecha</li>
            <li>Empareja todos los elementos con su respuesta</li>
            <li>Haz clic en <strong>Verificar análisis</strong></li>
          </ol>
        </div>

        {/* Resultado */}
        {isComplete && (
          <div className={`rounded-xl p-4 mb-6 text-center ${
            isCorrect ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'
          }`}>
            <div className="text-4xl mb-2">
              {isCorrect ? '🎉' : '📝'}
            </div>
            <p className={`text-xl font-bold ${isCorrect ? 'text-green-700' : 'text-yellow-700'}`}>
              {isCorrect ? '¡Análisis perfecto!' : '¡Casi lo logras!'}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {isCorrect 
                ? 'Has identificado correctamente todos los elementos del cuento.' 
                : 'Revisa los elementos marcados en rojo e inténtalo de nuevo.'}
            </p>
            {isCorrect && (
              <p className="text-green-500 font-medium mt-2">🔓 ¡Nivel 5 desbloqueado!</p>
            )}
          </div>
        )}

        {/* Grid principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Columna izquierda: Elementos */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">📋 Elementos del análisis:</h3>
            <div className="space-y-3">
              {elementos.map((elem) => {
                const emparejado = emparejamientos[elem.id];
                const esCorrecto = esEmparejamientoCorrecto(elem.id);

                return (
                  <div
                    key={elem.id}
                    onDrop={(e) => handleDrop(e, elem.id)}
                    onDragOver={(e) => e.preventDefault()}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      emparejado
                        ? isComplete
                          ? esCorrecto
                            ? 'border-green-400 bg-green-50'
                            : 'border-red-400 bg-red-50'
                          : 'border-orange-400 bg-orange-50'
                        : 'border-dashed border-gray-300 bg-gray-50 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-gray-700 text-lg">{elem.elemento}</p>
                        {emparejado ? (
                          <div className="mt-2 flex items-start gap-2">
                            <p className="text-sm text-gray-600 bg-white rounded-lg p-2 flex-1">
                              {emparejado}
                            </p>
                            {!isComplete && (
                              <button
                                onClick={() => handleRemoveEmparejamiento(elem.id)}
                                className="text-red-500 hover:text-red-700 text-lg font-bold mt-1"
                                title="Quitar"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-400 mt-2 italic">
                            Arrastra la respuesta aquí...
                          </p>
                        )}
                      </div>
                      {isComplete && (
                        <span className="text-2xl ml-2">
                          {esCorrecto ? '✅' : '❌'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Columna derecha: Respuestas */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">
              💬 Respuestas disponibles:
              <span className="text-sm font-normal text-gray-400 ml-2">({respuestas.length})</span>
            </h3>
            <div className="space-y-3">
              {respuestas.length > 0 ? (
                respuestas.map((resp, index) => (
                  <div
                    key={`resp-${index}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, resp)}
                    className="p-3 bg-white border-2 border-gray-200 rounded-xl cursor-grab active:cursor-grabbing hover:border-orange-400 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">⠿</span>
                      <p className="text-sm text-gray-700">{resp.respuesta}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-400 p-8 bg-gray-50 rounded-xl border-2 border-dashed">
                  <span className="text-4xl block mb-2">🎯</span>
                  <p>Todas las respuestas están colocadas</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-3 justify-center mt-8">
          {!isComplete || !isCorrect ? (
            <>
              <button
                onClick={verificarAnalisis}
                disabled={Object.keys(emparejamientos).length < ANALISIS_CUENTO.elementos.length}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ✅ Verificar análisis
              </button>
              <button
                onClick={() => setShowHint(!showHint)}
                className="px-4 py-3 bg-yellow-100 text-yellow-700 rounded-xl hover:bg-yellow-200 transition-all font-medium"
              >
                {showHint ? '🙈 Ocultar pistas' : '💡 Mostrar pistas'}
              </button>
              <button
                onClick={iniciarJuego}
                className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all font-medium"
              >
                🔄 Reiniciar
              </button>
            </>
          ) : (
            <button
              onClick={iniciarJuego}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              🎮 Jugar otra vez
            </button>
          )}
        </div>

        {/* Pistas */}
        {showHint && (
          <div className="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
            <p className="text-yellow-800 font-medium mb-2">💡 Pistas del cuento:</p>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>📖 El <strong>título</strong> menciona una pista y flores especiales</li>
              <li>👥 Los <strong>personajes</strong> principales son Judy y su familia</li>
              <li>📍 El <strong>lugar</strong> es donde vive la familia Hopps</li>
              <li>❓ El <strong>problema</strong> es algo que Judy no logra entender</li>
              <li>💡 La <strong>solución</strong> está relacionada con las flores</li>
              <li>🌟 La <strong>enseñanza</strong> habla sobre no rendirse</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
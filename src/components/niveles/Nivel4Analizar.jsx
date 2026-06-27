import React, { useState, useEffect } from 'react';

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
  const [elementos, setElementos] = useState([]);
  const [respuestas, setRespuestas] = useState([]);
  const [emparejamientos, setEmparejamientos] = useState({});
  const [draggedItem, setDraggedItem] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    iniciarJuego();
  }, []);

  const iniciarJuego = () => {
    setElementos(ANALISIS_CUENTO.elementos);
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

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e, elementoId) => {
    e.preventDefault();
    if (!draggedItem) return;

    const nuevaRespuesta = draggedItem.respuesta;
    
    setEmparejamientos(prev => {
      const nuevo = { ...prev };
      if (nuevo[elementoId]) {
        setRespuestas(prevResp => [...prevResp, { id: elementoId, respuesta: nuevo[elementoId] }]);
      }
      nuevo[elementoId] = nuevaRespuesta;
      return nuevo;
    });

    setRespuestas(prev => prev.filter(r => r.respuesta !== nuevaRespuesta));
    setDraggedItem(null);
  };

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

  const verificarAnalisis = () => {
    setAttempts(prev => prev + 1);

    if (Object.keys(emparejamientos).length < ANALISIS_CUENTO.elementos.length) {
      alert('¡Empareja todos los elementos con su respuesta! 📝');
      return;
    }

    let todasCorrectas = true;
    ANALISIS_CUENTO.elementos.forEach(elem => {
      if (emparejamientos[elem.id] !== elem.respuesta) todasCorrectas = false;
    });

    setIsCorrect(todasCorrectas);
    setIsComplete(true);

    if (todasCorrectas && onComplete) {
      setTimeout(() => onComplete(true), 2000);
    }
  };

  const esEmparejamientoCorrecto = (elementoId) => {
    if (!isComplete) return null;
    const elemento = ANALISIS_CUENTO.elementos.find(e => e.id === elementoId);
    return emparejamientos[elementoId] === elemento?.respuesta;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 overflow-hidden">
      {/* Cabecera */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">🔍 Analiza el Cuento</h2>
            <p className="text-orange-100 mt-1 text-base">Nivel 4: Analizar • Arrastra cada respuesta a su lugar</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-orange-100">Intentos: {attempts}</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Instrucciones */}
        <div className="bg-orange-50 rounded-xl p-3 mb-4 border border-orange-200">
          <p className="text-orange-800 font-medium text-base mb-1">📋 Instrucciones:</p>
          <ol className="text-sm text-orange-700 space-y-1 list-decimal list-inside">
            <li>Arrastra cada respuesta desde abajo</li>
            <li>Suéltala en el elemento correcto</li>
            <li>Haz clic en <strong>Verificar</strong></li>
          </ol>
        </div>

        {/* Resultado */}
        {isComplete && (
          <div className={`rounded-xl p-3 mb-4 text-center ${
            isCorrect ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'
          }`}>
            <p className={`text-xl font-bold ${isCorrect ? 'text-green-700' : 'text-yellow-700'}`}>
              {isCorrect ? '🎉 ¡Análisis perfecto!' : '📝 ¡Casi lo logras!'}
            </p>
            {isCorrect && <p className="text-green-500 font-medium">🔓 ¡Nivel 5 desbloqueado!</p>}
          </div>
        )}

        {/* LAYOUT VERTICAL - Cada elemento con su slot */}
        <div className="space-y-2 mb-4">
          {elementos.map((elem) => {
            const emparejado = emparejamientos[elem.id];
            const esCorrecto = esEmparejamientoCorrecto(elem.id);

            return (
              <div key={elem.id} className="flex flex-col sm:flex-row items-start gap-2">
                {/* Etiqueta del elemento */}
                <div className="sm:w-1/3 font-bold text-gray-700 text-base pt-2">{elem.elemento}</div>
                
                {/* Slot para soltar respuesta */}
                <div
                  onDrop={(e) => handleDrop(e, elem.id)}
                  onDragOver={(e) => e.preventDefault()}
                  className={`flex-1 p-3 rounded-xl border-2 min-h-[45px] transition-all text-sm ${
                    emparejado
                      ? isComplete
                        ? esCorrecto ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'
                        : 'border-orange-400 bg-orange-50'
                      : 'border-dashed border-gray-300 bg-gray-50 hover:border-orange-300'
                  }`}
                >
                  {emparejado ? (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">{emparejado}</span>
                      <div className="flex items-center gap-2">
                        {!isComplete && (
                          <button onClick={() => handleRemoveEmparejamiento(elem.id)}
                            className="text-red-500 hover:text-red-700 text-lg font-bold">×</button>
                        )}
                        {isComplete && <span className="text-xl">{esCorrecto ? '✅' : '❌'}</span>}
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">Arrastra aquí...</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Respuestas disponibles */}
        <div className="mb-4">
          <h3 className="font-semibold text-gray-700 mb-2 text-base">
            💬 Respuestas disponibles: <span className="text-sm text-gray-400">({respuestas.length})</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {respuestas.length > 0 ? (
              respuestas.map((resp, index) => (
                <div
                  key={`resp-${index}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, resp)}
                  className="p-2 bg-white border-2 border-gray-200 rounded-xl cursor-grab active:cursor-grabbing hover:border-orange-400 hover:shadow-md transition-all text-sm"
                >
                  {resp.respuesta}
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm">Todas colocadas 🎯</p>
            )}
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-2 justify-center flex-wrap">
          {!isComplete || !isCorrect ? (
            <>
              <button onClick={verificarAnalisis}
                disabled={Object.keys(emparejamientos).length < ANALISIS_CUENTO.elementos.length}
                className="px-5 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 text-base">
                ✅ Verificar
              </button>
              <button onClick={() => setShowHint(!showHint)}
                className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-xl hover:bg-yellow-200 transition-all text-base">
                {showHint ? '🙈' : '💡'} Pistas
              </button>
              <button onClick={iniciarJuego}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all text-base">
                🔄 Reiniciar
              </button>
            </>
          ) : (
            <button onClick={iniciarJuego}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              🎮 Jugar otra vez
            </button>
          )}
        </div>

        {/* Pistas */}
        {showHint && (
          <div className="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
            <p className="text-yellow-800 font-medium mb-2">💡 Pistas del cuento:</p>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>📖 <strong>Título:</strong> Menciona una pista y flores especiales</li>
              <li>👥 <strong>Personajes:</strong> Judy y su familia</li>
              <li>📍 <strong>Lugar:</strong> Donde vive la familia Hopps</li>
              <li>❓ <strong>Problema:</strong> Judy no entiende algo</li>
              <li>💡 <strong>Solución:</strong> Está en las flores</li>
              <li>🌟 <strong>Enseñanza:</strong> No rendirse</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
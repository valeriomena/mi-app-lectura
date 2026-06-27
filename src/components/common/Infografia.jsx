import React from 'react';

export function Infografia({ onClose, studentName }) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl border-2 border-blue-300 overflow-hidden max-w-5xl mx-auto">
      
      {/* CABECERA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-3xl">🏰📚</span>
              ¡Bienvenido, {studentName || 'Explorador'}!
            </h2>
            {/* INSTRUCCIÓN NUEVA */}
            <p className="text-blue-100 mt-2 text-xl font-bold bg-white/20 rounded-lg px-4 py-2 inline-block">
              🔍 Exploremos qué necesitamos para comprender un texto
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl transition-all font-bold"
          >
            ✕
          </button>
        </div>
      </div>
      
      <div className="p-6 space-y-5">
        
        {/* FILA 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <div className="bg-blue-50 rounded-xl p-5 border-2 border-blue-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-4xl">🎯</span>
              <h3 className="font-bold text-blue-800 text-xl">¿Qué es la comprensión lectora?</h3>
            </div>
            <p className="text-blue-700 text-base mb-3 leading-relaxed">
              Es la capacidad de <strong>leer, entender, interpretar y reflexionar</strong> sobre un texto.
            </p>
            <ul className="text-blue-700 text-base space-y-1.5">
              <li>👀 Identificar información importante</li>
              <li>💡 Entender lo que sucede</li>
              <li>🤔 Sacar conclusiones</li>
              <li>🗣️ Expresar opiniones sobre la lectura</li>
            </ul>
          </div>

          <div className="bg-purple-50 rounded-xl p-5 border-2 border-purple-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-4xl">🔍</span>
              <h3 className="font-bold text-purple-800 text-xl">Estrategias para comprender mejor</h3>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="font-bold text-purple-700 text-base mb-1">📖 Antes de leer</p>
                <ul className="text-purple-600 text-sm space-y-0.5">
                  <li>📖 Observa el título</li>
                  <li>🖼️ Mira las imágenes</li>
                  <li>🔮 Predice de qué tratará</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="font-bold text-purple-700 text-base mb-1">✏️ Durante la lectura</p>
                <ul className="text-purple-600 text-sm space-y-0.5">
                  <li>👥 Identifica personajes y lugares</li>
                  <li>❓ Haz preguntas sobre lo que lees</li>
                  <li>📝 Subraya ideas importantes</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="font-bold text-purple-700 text-base mb-1">💬 Después de leer</p>
                <ul className="text-purple-600 text-sm space-y-0.5">
                  <li>📋 Resume la historia</li>
                  <li>🎯 Identifica el mensaje principal</li>
                  <li>🧠 Relaciona con tus experiencias</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* RESTO IGUAL... (Partes del texto narrativo, etc.) */}
        {/* FILA 3: Partes del texto narrativo */}
        <div>
          <h3 className="font-bold text-gray-800 text-xl mb-3 flex items-center gap-2">
            <span>🧩</span> Partes de un texto narrativo
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-green-100 rounded-xl p-5 border-2 border-green-400">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">1</span>
                <h4 className="font-bold text-green-800 text-lg">🌅 INICIO</h4>
              </div>
              <p className="text-green-700 text-base mb-2">Presenta a los personajes y el lugar.</p>
              <div className="mt-3 bg-white rounded-lg p-2 text-sm text-green-700 italic">
                <strong>Ejemplo:</strong> Judy visita la granja de sus padres.
              </div>
            </div>

            <div className="bg-yellow-100 rounded-xl p-5 border-2 border-yellow-400">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">2</span>
                <h4 className="font-bold text-yellow-800 text-lg">⚡ NUDO</h4>
              </div>
              <p className="text-yellow-700 text-base mb-2">Aparece un <strong>problema</strong> que debe resolverse.</p>
              <div className="mt-3 bg-white rounded-lg p-2 text-sm text-yellow-700 italic">
                <strong>Ejemplo:</strong> Judy descubre los aulladores.
              </div>
            </div>

            <div className="bg-blue-100 rounded-xl p-5 border-2 border-blue-400">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">3</span>
                <h4 className="font-bold text-blue-800 text-lg">🎉 DESENLACE</h4>
              </div>
              <p className="text-blue-700 text-base mb-2">Se <strong>resuelve el problema</strong>.</p>
              <div className="mt-3 bg-white rounded-lg p-2 text-sm text-blue-700 italic">
                <strong>Ejemplo:</strong> Judy descubre la causa y corre a resolver el caso.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-5 border-2 border-orange-300">
          <p className="text-orange-700 text-xl font-bold text-center mb-3">
            📖 Lee + 💡 Piensa + ✅ Comprende = ¡Éxito lector!
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['✅ Personajes', '✅ Lugar', '✅ Inicio', '✅ Nudo', '✅ Desenlace', '✅ Problema', '✅ Solución', '✅ Enseñanza'].map(item => (
              <span key={item} className="bg-white text-orange-700 px-3 py-1.5 rounded-full text-base font-medium border border-orange-200 shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 bg-gray-50 border-t text-center">
        <button onClick={onClose}
          className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-xl hover:shadow-xl transition-all flex items-center gap-3 mx-auto shadow-lg">
          🚀 ¡Empezar la aventura!
          <span className="text-2xl">→</span>
        </button>
      </div>
    </div>
  );
}
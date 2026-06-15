import React, { useState } from 'react';
import { chatWithAI, getCurrentAI } from '../../api/aiFactory';

export function Nivel6Crear({ onComplete }) {
  const [cuento, setCuento] = useState({
    personajes: '',
    lugar: '',
    inicio: '',
    nudo: '',
    desenlace: '',
    moraleja: ''
  });
  const [enviado, setEnviado] = useState(false);
  const [evaluando, setEvaluando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [nivelCompletado, setNivelCompletado] = useState(false);

  const handleChange = (campo, valor) => {
    setCuento(prev => ({ ...prev, [campo]: valor }));
  };

  const todosCompletos = () => {
    return Object.values(cuento).every(v => v.trim().length >= 10);
  };

  const camposCompletos = () => {
    return Object.values(cuento).filter(v => v.trim().length >= 10).length;
  };

  const evaluarCuento = async () => {
    if (!todosCompletos()) {
      alert('📝 Completa todos los campos antes de enviar. Mínimo 10 caracteres por campo.');
      return;
    }
    setEvaluando(true);

    try {
      const systemPrompt = `Eres un profesor de escritura creativa para niños de 9 años. Evalúa el siguiente cuento. Sé MOTIVADOR y POSITIVO. Responde SOLO en formato JSON sin texto adicional.
      {
        "evaluaciones": {
          "personajes": { "estrellas": 1-5, "comentario": "breve" },
          "lugar": { "estrellas": 1-5, "comentario": "breve" },
          "inicio": { "estrellas": 1-5, "comentario": "breve" },
          "nudo": { "estrellas": 1-5, "comentario": "breve" },
          "desenlace": { "estrellas": 1-5, "comentario": "breve" },
          "moraleja": { "estrellas": 1-5, "comentario": "breve" }
        },
        "coherencia": { "puntaje": 1-10, "comentario": "breve" },
        "puntajeTotal": 1-100,
        "felicitacion": "Mensaje motivador",
        "sugerencia": "Sugerencia para mejorar"
      }`;

      const userMessage = `CUENTO DEL ESTUDIANTE:
      👥 PERSONAJES: ${cuento.personajes}
      📍 LUGAR: ${cuento.lugar}
      🌅 INICIO: ${cuento.inicio}
      ⚡ NUDO: ${cuento.nudo}
      🎉 DESENLACE: ${cuento.desenlace}
      🌟 MORALEJA: ${cuento.moraleja}
      Evalúa este cuento.`;

      const response = await chatWithAI({ systemPrompt, userMessage });
      let evaluacion;
      try {
        const cleanResponse = response.replace(/```json|```/g, '').trim();
        evaluacion = JSON.parse(cleanResponse);
      } catch {
        evaluacion = {
          evaluaciones: {
            personajes: { estrellas: 4, comentario: 'Buen trabajo definiendo los personajes' },
            lugar: { estrellas: 4, comentario: 'El lugar está bien descrito' },
            inicio: { estrellas: 4, comentario: 'Buen inicio de la historia' },
            nudo: { estrellas: 4, comentario: 'El conflicto es interesante' },
            desenlace: { estrellas: 4, comentario: 'Buen cierre de la historia' },
            moraleja: { estrellas: 4, comentario: 'Linda enseñanza' }
          },
          coherencia: { puntaje: 8, comentario: 'Las partes se conectan bien' },
          puntajeTotal: 85,
          felicitacion: '¡Excelente trabajo! Has creado un cuento maravilloso.',
          sugerencia: 'Podrías agregar más detalles en el nudo.'
        };
      }
      setResultado(evaluacion);
      setEnviado(true);
    } catch (error) {
      setResultado({
        evaluaciones: {
          personajes: { estrellas: 4, comentario: '¡Buen trabajo!' },
          lugar: { estrellas: 4, comentario: '¡Bien descrito!' },
          inicio: { estrellas: 4, comentario: '¡Buen inicio!' },
          nudo: { estrellas: 4, comentario: '¡Interesante!' },
          desenlace: { estrellas: 4, comentario: '¡Buen final!' },
          moraleja: { estrellas: 4, comentario: '¡Linda enseñanza!' }
        },
        coherencia: { puntaje: 8, comentario: 'Buena coherencia' },
        puntajeTotal: 85,
        felicitacion: '¡Felicitaciones por crear tu propio cuento!',
        sugerencia: 'Sigue practicando tu escritura creativa.'
      });
      setEnviado(true);
    }
    setEvaluando(false);
  };

  const handleCompletar = () => {
    console.log('🎉 Nivel6Crear: Completando nivel...');
    setNivelCompletado(true);
    if (onComplete) {
      onComplete();
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cambiarNivel', { detail: 7 }));
      }, 500);
    }
  };

  const reiniciar = () => {
    setCuento({ personajes: '', lugar: '', inicio: '', nudo: '', desenlace: '', moraleja: '' });
    setEnviado(false);
    setResultado(null);
    setEvaluando(false);
    setNivelCompletado(false);
  };

  const renderEstrellas = (cantidad) => '⭐'.repeat(cantidad) + '☆'.repeat(5 - cantidad);

  const campos = [
    { id: 'personajes', icono: '👥', label: 'Personajes', placeholder: '¿Quiénes son los personajes? Describe al protagonista...', color: 'blue' },
    { id: 'lugar', icono: '📍', label: 'Lugar', placeholder: '¿Dónde ocurre tu historia? Describe el lugar...', color: 'green' },
    { id: 'inicio', icono: '🌅', label: 'Inicio', placeholder: '¿Cómo empieza tu cuento? Presenta la situación inicial...', color: 'yellow' },
    { id: 'nudo', icono: '⚡', label: 'Nudo', placeholder: '¿Cuál es el problema o conflicto?', color: 'orange' },
    { id: 'desenlace', icono: '🎉', label: 'Desenlace', placeholder: '¿Cómo se resuelve todo?', color: 'purple' },
    { id: 'moraleja', icono: '🌟', label: 'Moraleja', placeholder: '¿Qué enseñanza deja tu cuento?', color: 'pink' }
  ];

  const coloresBorde = {
    blue: 'border-blue-300 focus:border-blue-500',
    green: 'border-green-300 focus:border-green-500',
    yellow: 'border-yellow-300 focus:border-yellow-500',
    orange: 'border-orange-300 focus:border-orange-500',
    purple: 'border-purple-300 focus:border-purple-500',
    pink: 'border-pink-300 focus:border-pink-500'
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-pink-200 overflow-hidden">
      <div className="bg-gradient-to-r from-pink-400 to-rose-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">🚀 Crea tu Propio Cuento</h2>
            <p className="text-pink-100 mt-1">Nivel 6: Crear • Escribe una historia</p>
          </div>
          <div className="bg-white/20 rounded-full px-4 py-2">
            <span className="font-bold">{camposCompletos()}/6</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        {!enviado && (
          <div className="bg-pink-50 rounded-xl p-4 mb-6 border border-pink-200">
            <p className="text-pink-800 font-medium mb-2">📋 Instrucciones:</p>
            <ul className="text-sm text-pink-700 space-y-1">
              <li>✍️ Completa cada sección con al menos 10 caracteres</li>
              <li>🤖 La IA evaluará la coherencia de tu cuento</li>
              <li>🌟 ¡No hay respuestas incorrectas, sé creativo!</li>
            </ul>
          </div>
        )}

        {enviado && resultado && (
          <div className="mb-6 space-y-4">
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-6 text-center border-2 border-green-300">
              <div className="text-5xl mb-3">🏆</div>
              <h3 className="text-2xl font-bold text-green-700 mb-2">{resultado.felicitacion}</h3>
              <div className="text-4xl font-bold text-green-600 mb-2">{resultado.puntajeTotal}/100</div>
              <p className="text-green-600 text-sm">{resultado.sugerencia}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(resultado.evaluaciones).map(([key, value]) => (
                <div key={key} className="bg-white rounded-xl p-3 border border-gray-200 text-center">
                  <p className="text-xs text-gray-500 capitalize font-medium mb-1">{key}</p>
                  <p className="text-lg">{renderEstrellas(value.estrellas)}</p>
                  <p className="text-xs text-gray-600 mt-1">{value.comentario}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-center">
              <p className="text-blue-800 font-medium">📊 Coherencia general:</p>
              <p className="text-2xl font-bold text-blue-600">{resultado.coherencia.puntaje}/10</p>
              <p className="text-sm text-blue-600">{resultado.coherencia.comentario}</p>
            </div>

            {!nivelCompletado && (
              <div className="text-center">
                <button onClick={handleCompletar}
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transition-all text-lg animate-bounce">
                  🎉 ¡Completar todos los niveles!
                </button>
              </div>
            )}
          </div>
        )}

        {!enviado && (
          <div className="space-y-4">
            {campos.map((campo) => (
              <div key={campo.id} className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{campo.icono}</span>
                  <label className="font-semibold text-gray-700">{campo.label}</label>
                  {cuento[campo.id].trim().length >= 10 && <span className="text-green-500 text-sm ml-auto">✅</span>}
                </div>
                <textarea value={cuento[campo.id]} onChange={(e) => handleChange(campo.id, e.target.value)}
                  placeholder={campo.placeholder} rows={3}
                  className={`w-full p-3 border-2 rounded-xl focus:outline-none transition-all resize-none ${coloresBorde[campo.color]}`} />
                <div className="flex justify-between items-center mt-1">
                  <span className={`text-xs ${cuento[campo.id].trim().length >= 10 ? 'text-green-500' : 'text-gray-400'}`}>
                    {cuento[campo.id].trim().length}/10 mínimo
                  </span>
                </div>
              </div>
            ))}
            <div className="flex gap-3 justify-center mt-6">
              <button onClick={evaluarCuento} disabled={!todosCompletos() || evaluando}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 text-lg">
                {evaluando ? <span className="flex items-center gap-2"><span className="animate-spin">⏳</span> Evaluando...</span> : '🤖 Evaluar mi cuento'}
              </button>
              <button onClick={reiniciar} className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all font-medium">🔄 Reiniciar</button>
            </div>
          </div>
        )}

        {enviado && (
          <div className="text-center mt-4">
            <button onClick={reiniciar} className="px-6 py-3 bg-pink-100 text-pink-700 rounded-xl hover:bg-pink-200 transition-all font-medium">📝 Crear otro cuento</button>
          </div>
        )}
      </div>
    </div>
  );
}
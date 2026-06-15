import React, { useState } from 'react';

export function GuiaDocente() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('guia');
  
  // Estados para la rúbrica
  const [respuestas, setRespuestas] = useState({});
  const [comentario, setComentario] = useState('');
  const [sugerencia, setSugerencia] = useState('');
  const [enviado, setEnviado] = useState(false);

  const criterios = [
    { id: 'claridad', categoria: 'Funcional', pregunta: 'Las instrucciones son fáciles de entender', emoji: '📋' },
    { id: 'utilidad', categoria: 'Funcional', pregunta: 'Ayuda a identificar inicio, nudo y desenlace', emoji: '🎯' },
    { id: 'navegabilidad', categoria: 'Funcional', pregunta: 'Es fácil moverse entre los 6 niveles', emoji: '🧭' },
    { id: 'accesibilidad', categoria: 'Funcional', pregunta: 'Carga rápido en celulares y tabletas', emoji: '📱' },
    { id: 'legibilidad', categoria: 'Formal', pregunta: 'El tamaño de letra es adecuado', emoji: '🔤' },
    { id: 'diseno', categoria: 'Formal', pregunta: 'Los colores e íconos son atractivos', emoji: '🎨' },
    { id: 'organizacion', categoria: 'Formal', pregunta: 'La organización es lógica y clara', emoji: '📊' },
    { id: 'historias', categoria: 'Contenido', pregunta: 'Los cuentos tienen personajes claros', emoji: '📖' },
    { id: 'andamiaje', categoria: 'Contenido', pregunta: 'Las preguntas de la IA ayudan a comprender', emoji: '🤖' },
    { id: 'interactividad', categoria: 'Contenido', pregunta: 'Los retos son desafiantes y divertidos', emoji: '🎮' },
    { id: 'autoevaluacion', categoria: 'Contenido', pregunta: 'Los quizzes ayudan a verificar lo aprendido', emoji: '✅' }
  ];

  const niveles = [
    { valor: 1, label: 'Mejorable', emoji: '😕' },
    { valor: 2, label: 'Adecuado', emoji: '🙂' },
    { valor: 3, label: 'Muy Adecuado', emoji: '😊' },
    { valor: 4, label: 'Excelente', emoji: '🤩' }
  ];

  const handleSelect = (criterioId, valor) => {
    setRespuestas(prev => ({ ...prev, [criterioId]: valor }));
  };

  const todasRespondidas = () => criterios.every(c => respuestas[c.id]);

  const handleEnviar = () => {
    if (!todasRespondidas()) {
      alert('📝 Responde todos los criterios antes de enviar.');
      return;
    }

    // Construir el cuerpo del correo
    let cuerpo = 'EVALUACIÓN DE EXPERIENCIA - PLATAFORMA DE LECTURA\n';
    cuerpo += '═══════════════════════════════════\n\n';
    cuerpo += '📊 RESULTADOS POR CRITERIO:\n\n';

    const categorias = [...new Set(criterios.map(c => c.categoria))];
    categorias.forEach(cat => {
      cuerpo += `🔹 ${cat.toUpperCase()}\n`;
      criterios.filter(c => c.categoria === cat).forEach(c => {
        const valor = respuestas[c.id];
        const nivel = niveles.find(n => n.valor === valor);
        cuerpo += `  ${c.emoji} ${c.pregunta}: ${valor}/4 - ${nivel?.label || ''}\n`;
      });
      cuerpo += '\n';
    });

    // Calcular promedios
    const total = Object.values(respuestas).reduce((a, b) => a + b, 0);
    const promedio = (total / criterios.length).toFixed(1);
    
    cuerpo += '═══════════════════════════════════\n';
    cuerpo += `📊 PUNTAJE PROMEDIO: ${promedio}/4\n`;
    cuerpo += '═══════════════════════════════════\n\n';

    if (comentario.trim()) {
      cuerpo += `💬 COMENTARIOS DEL USUARIO:\n${comentario}\n\n`;
    }

    if (sugerencia.trim()) {
      cuerpo += `💡 SUGERENCIAS DE MEJORA:\n${sugerencia}\n\n`;
    }

    cuerpo += '───────────────────────────────────\n';
    cuerpo += `📅 Fecha: ${new Date().toLocaleString('es-CO')}\n`;
    cuerpo += `🌐 Plataforma: Comprensión Lectora IA\n`;

    // Enviar por correo
    const asunto = encodeURIComponent('Evaluación Plataforma - Comprensión Lectora');
    const destinatario = 'yubiwa104@gmail.com';
    const cuerpoCodificado = encodeURIComponent(cuerpo);
    
    window.open(`mailto:${destinatario}?subject=${asunto}&body=${cuerpoCodificado}`, '_blank');
    
    setEnviado(true);
  };

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full p-5 shadow-2xl hover:bg-blue-700 transition-all z-[9999] animate-bounce border-4 border-white"
        style={{ zIndex: 9999 }} title="Guía y Evaluación">
        <span className="text-3xl">👩‍🏫</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[9998] flex items-center justify-center p-4" onClick={() => setIsOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white sticky top-0 rounded-t-2xl z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">👩‍🏫 Panel de Evaluación</h2>
                <button onClick={() => setIsOpen(false)} className="text-3xl hover:scale-110">×</button>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setActiveTab('guia')} className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'guia' ? 'bg-white text-blue-700' : 'bg-white/20 text-white'}`}>👩‍🏫 Guía Docente</button>
                <button onClick={() => setActiveTab('rubrica')} className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'rubrica' ? 'bg-white text-purple-700' : 'bg-white/20 text-white'}`}>⭐ Evaluación</button>
              </div>
            </div>

            {activeTab === 'guia' ? (
              <div className="p-6 space-y-5">
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2">🖥️ ¿Cómo funciona?</h3>
                  <ol className="list-decimal list-inside space-y-1 text-blue-900 text-sm">
                    <li>La plataforma sigue el <strong>Modelo ADDIE</strong> con 6 niveles progresivos</li>
                    <li>Cada nivel usa <strong>Inteligencia Artificial</strong> para interactuar con el estudiante</li>
                    <li>Se registra el <strong>tiempo</strong> y las <strong>respuestas</strong> de cada nivel</li>
                    <li>Al finalizar, se puede <strong>descargar un PDF</strong> con el reporte completo</li>
                  </ol>
                </div>

                <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                  <h3 className="font-bold text-green-800 text-lg mb-2">🤝 ¿Cómo apoyar al estudiante?</h3>
                  <div className="space-y-2 text-green-900 text-sm">
                    <p><strong>🧠 Nivel 1:</strong> Ayúdale a identificar personajes y lugar.</p>
                    <p><strong>💡 Nivel 2:</strong> Anímalo a responder con sus propias palabras.</p>
                    <p><strong>🎨 Nivel 3:</strong> Explícale inicio, nudo y desenlace.</p>
                    <p><strong>🔍 Nivel 4:</strong> Guíalo a relacionar elementos del análisis.</p>
                    <p><strong>⭐ Nivel 5:</strong> Recuérdale que no hay respuestas incorrectas.</p>
                    <p><strong>🚀 Nivel 6:</strong> Motívalo a ser creativo.</p>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2">📊 ¿Cómo revisar resultados?</h3>
                  <p className="text-purple-900 text-sm">Haz clic en <strong>📄 PDF</strong> en la parte superior para descargar el reporte completo.</p>
                </div>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                {enviado ? (
                  <div className="bg-green-100 rounded-xl p-6 text-center border-2 border-green-300">
                    <div className="text-5xl mb-3">🎉</div>
                    <h3 className="text-2xl font-bold text-green-700 mb-2">¡Gracias por tu evaluación!</h3>
                    <p className="text-green-600">Se ha abierto tu cliente de correo para enviar los resultados.</p>
                    <p className="text-green-500 text-sm mt-2">Si no se abrió, envía manualmente a: yubiwa104@gmail.com</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                      <h3 className="font-bold text-purple-800 text-lg mb-2">⭐ Evalúa tu experiencia</h3>
                      <p className="text-purple-700 text-sm mb-2">Marca del 1 al 4 qué tan de acuerdo estás:</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        {niveles.map(n => (
                          <span key={n.valor} className="bg-white px-2 py-1 rounded">{n.valor} = {n.label} {n.emoji}</span>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border">
                        <thead><tr className="bg-gray-100"><th className="p-2 border text-left">Criterio</th>{niveles.map(n => <th key={n.valor} className="p-2 border w-12">{n.valor}</th>)}</tr></thead>
                        <tbody>
                          {['Funcional', 'Formal', 'Contenido'].map(cat => (
                            <React.Fragment key={cat}>
                              <tr className="bg-blue-50"><td colSpan={5} className="p-2 font-bold text-sm">{cat === 'Funcional' ? '⚙️' : cat === 'Formal' ? '🎨' : '📚'} {cat}</td></tr>
                              {criterios.filter(c => c.categoria === cat).map(criterio => (
                                <tr key={criterio.id} className="hover:bg-gray-50">
                                  <td className="p-2 border text-xs">{criterio.emoji} {criterio.pregunta}</td>
                                  {niveles.map(n => (
                                    <td key={n.valor} className="p-1 text-center border">
                                      <button onClick={() => handleSelect(criterio.id, n.valor)}
                                        className={`w-8 h-8 rounded-full text-sm transition-all ${
                                          respuestas[criterio.id] === n.valor ? 'bg-purple-500 text-white shadow-lg scale-110 font-bold' : 'bg-gray-100 hover:bg-purple-100'
                                        }`}>
                                        {respuestas[criterio.id] === n.valor ? '✓' : n.valor}
                                      </button>
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Campo de comentarios */}
                    <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
                      <label className="font-bold text-gray-700 text-sm mb-2 block">💬 Comentarios adicionales:</label>
                      <textarea value={comentario} onChange={(e) => setComentario(e.target.value)}
                        placeholder="Escribe aquí tus comentarios sobre la plataforma..."
                        rows={3} className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none resize-none text-sm" />
                    </div>

                    {/* Campo de sugerencias */}
                    <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
                      <label className="font-bold text-gray-700 text-sm mb-2 block">💡 Sugerencias de mejora:</label>
                      <textarea value={sugerencia} onChange={(e) => setSugerencia(e.target.value)}
                        placeholder="¿Qué te gustaría que mejoráramos?"
                        rows={3} className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none resize-none text-sm" />
                    </div>

                    <div className="text-center">
                      <button onClick={handleEnviar} disabled={!todasRespondidas()}
                        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                        {todasRespondidas() ? '✅ Enviar evaluación a yubiwa104@gmail.com' : `📝 Responde todos los criterios (${Object.keys(respuestas).length}/${criterios.length})`}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
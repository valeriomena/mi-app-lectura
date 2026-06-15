import React from 'react';

export function NivelContainer({ 
  children, 
  nivel, 
  titulo, 
  icono, 
  color,
  completado,
  desbloqueado,
  onContinue 
}) {
  return (
    <div className={`
      bg-white rounded-2xl shadow-xl border-2 overflow-hidden
      ${completado ? 'border-green-300' : desbloqueado ? 'border-blue-300' : 'border-gray-200 opacity-60'}
    `}>
      {/* Cabecera del nivel */}
      <div className={`bg-gradient-to-r ${color} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icono}</span>
            <div>
              <h3 className="font-bold text-lg">{titulo}</h3>
              <p className="text-sm opacity-90">Nivel {nivel} de 5</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {completado && (
              <span className="bg-green-400 text-white px-3 py-1 rounded-full text-sm font-bold">
                ✅ Completado
              </span>
            )}
            {!desbloqueado && !completado && (
              <span className="bg-gray-400 text-white px-3 py-1 rounded-full text-sm">
                🔒 Bloqueado
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Contenido */}
      {desbloqueado && (
        <div className="p-6">
          {children}
        </div>
      )}

      {/* Mensaje de bloqueo */}
      {!desbloqueado && !completado && (
        <div className="p-12 text-center">
          <span className="text-5xl block mb-4">🔒</span>
          <p className="text-gray-500">Completa el nivel anterior para desbloquear</p>
        </div>
      )}
    </div>
  );
}
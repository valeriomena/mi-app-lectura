import React, { useState, useEffect } from 'react';
import { getAvailableAIs, setCurrentAI, getCurrentAI } from '../../api/aiFactory';

export function IASelector({ onSelect }) {
  const [ais, setAIs] = useState([]);
  const [selected, setSelected] = useState('gemini');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setAIs(getAvailableAIs());
    setSelected(getCurrentAI().id);
  }, []);

  const handleSelect = (aiId) => {
    setCurrentAI(aiId);
    setSelected(aiId);
    setIsOpen(false);
    if (onSelect) {
      onSelect(aiId);
    }
  };

  const currentAI = ais.find(ai => ai.id === selected);

  return (
    <div className="relative">
      {/* Botón principal */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all border-2 border-gray-200 hover:border-purple-300"
      >
        <span className="text-xl">{currentAI?.icon || '🤖'}</span>
        <span className="font-medium text-gray-700 text-sm">
          {currentAI?.name || 'Seleccionar IA'}
        </span>
        <svg 
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Menú desplegable */}
      {isOpen && (
        <>
          {/* Overlay para cerrar al hacer clic fuera */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-2xl border-2 border-gray-100 overflow-hidden z-50 min-w-[250px]">
            <div className="p-2">
              <p className="text-xs font-semibold text-gray-500 uppercase px-3 py-2">
                Selecciona una IA Gratuita
              </p>
              {ais.map((ai) => (
                <button
                  key={ai.id}
                  onClick={() => handleSelect(ai.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all text-left ${
                    ai.id === selected
                      ? 'bg-purple-50 border-2 border-purple-200'
                      : 'hover:bg-gray-50 border-2 border-transparent'
                  }`}
                >
                  {/* Icono con gradiente */}
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${ai.color} flex items-center justify-center text-white text-lg shadow-md flex-shrink-0`}>
                    {ai.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">{ai.name}</span>
                      {ai.id === selected && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex-shrink-0">
                          ✓ Activo
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate">{ai.description}</p>
                  </div>
                </button>
              ))}
            </div>
            <div className="bg-gray-50 p-3 border-t text-center">
              <p className="text-xs text-gray-400">💡 Todas las opciones son 100% gratuitas</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
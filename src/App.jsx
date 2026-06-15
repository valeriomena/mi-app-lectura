import React, { useState, useEffect } from 'react';
import { Nivel1Recordar } from './components/niveles/Nivel1Recordar';
import { Nivel2Comprender } from './components/niveles/Nivel2Comprender';
import { OrdenarImagenes } from './components/niveles/OrdenarImagenes';
import { Nivel4Analizar } from './components/niveles/Nivel4Analizar';
import { Nivel5Evaluar } from './components/niveles/Nivel5Evaluar';
import { Nivel6Crear } from './components/niveles/Nivel6Crear';
import { Infografia } from './components/common/Infografia';
import { GuiaDocente } from './components/common/GuiaDocente';
import { DownloadPDF } from './components/common/DownloadPDF';
import { Timer } from './components/common/Timer';
import { useTracking } from './context/TrackingContext';
import { STORY_DATA } from './data/storyData';

const LEVELS = [
  { nivel: 1, nombre: 'Recordar', icono: '🧠', bgColor: 'bg-blue-500' },
  { nivel: 2, nombre: 'Comprender', icono: '💡', bgColor: 'bg-green-500' },
  { nivel: 3, nombre: 'Aplicar', icono: '🎨', bgColor: 'bg-purple-500' },
  { nivel: 4, nombre: 'Analizar', icono: '🔍', bgColor: 'bg-orange-500' },
  { nivel: 5, nombre: 'Evaluar', icono: '⭐', bgColor: 'bg-yellow-500' },
  { nivel: 6, nombre: 'Crear', icono: '🚀', bgColor: 'bg-pink-500' },
];

function App() {
  const [completedLevels, setCompletedLevels] = useState([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [showInfografia, setShowInfografia] = useState(true);
  const [studentName, setStudentName] = useState('Explorador');
  const { startLevelTimer, stopLevelTimer } = useTracking();

  // Iniciar timer al cambiar de nivel
  useEffect(() => {
    startLevelTimer(currentLevel);
    return () => stopLevelTimer(currentLevel);
  }, [currentLevel]);

  // Escuchar evento para cambiar de nivel
  useEffect(() => {
    const handleCambiarNivel = (event) => {
      setCurrentLevel(event.detail);
    };
    window.addEventListener('cambiarNivel', handleCambiarNivel);
    return () => window.removeEventListener('cambiarNivel', handleCambiarNivel);
  }, []);

  const handleLevelComplete = (level) => {
    stopLevelTimer(level);
    setCompletedLevels(prev => [...new Set([...prev, level])]);
    if (level < 6) {
      setTimeout(() => {
        setCurrentLevel(level + 1);
        startLevelTimer(level + 1);
      }, 1500);
    }
  };

  const goToLevel = (level) => {
    if (level === 1 || completedLevels.includes(level - 1)) {
      setCurrentLevel(level);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      
      {/* ============ INFOGRÁFIA INICIAL ============ */}
      {showInfografia && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
            <Infografia 
              onClose={() => setShowInfografia(false)} 
              studentName={studentName}
            />
          </div>
        </div>
      )}

      {/* ============ HEADER ============ */}
      <header className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-40 border-b-2 border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📚</span>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Comprensión Lectora IA</h1>
                <p className="text-sm text-gray-600">Zootopia • 4° Primaria • {studentName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Timer level={currentLevel} />
              <DownloadPDF />
              <button 
                onClick={() => setShowInfografia(true)}
                className="text-sm bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-200 transition-all font-medium"
                title="Ver información del cuento"
              >
                📖 Info
              </button>
              <div className="text-sm font-bold text-gray-600 flex items-center gap-2">
                <span>🏆</span>
                <span>{completedLevels.length}/6 niveles</span>
              </div>
            </div>
          </div>

          {/* Barra de navegación de niveles */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {LEVELS.map((level) => {
              const isCompleted = completedLevels.includes(level.nivel);
              const isCurrent = currentLevel === level.nivel;
              const isLocked = level.nivel > 1 && !completedLevels.includes(level.nivel - 1);

              return (
                <button
                  key={level.nivel}
                  onClick={() => goToLevel(level.nivel)}
                  disabled={isLocked}
                  className={`
                    flex items-center gap-1.5 px-3 py-2 rounded-xl font-semibold transition-all whitespace-nowrap text-xs sm:text-sm
                    ${isCurrent 
                      ? `${level.bgColor} text-white shadow-lg scale-105` 
                      : isCompleted
                        ? 'bg-green-100 text-green-700 border-2 border-green-300'
                        : isLocked
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-200'
                          : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-gray-400'
                    }
                    disabled:opacity-60 disabled:cursor-not-allowed
                  `}
                  title={isLocked ? 'Completa el nivel anterior para desbloquear' : level.nombre}
                >
                  <span className="text-base">{level.icono}</span>
                  <span className="hidden sm:inline">{level.nombre}</span>
                  <span className="text-xs opacity-75">N.{level.nivel}</span>
                  {isCompleted && <span className="text-xs">✓</span>}
                  {isLocked && <span className="text-xs">🔒</span>}
                </button>
              );
            })}
          </div>

          {/* Barra de progreso */}
          <div className="mt-2 bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-gradient-to-r from-green-400 to-purple-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${(completedLevels.length / 6) * 100}%` }}
            />
          </div>
        </div>
      </header>

      {/* ============ CONTENIDO PRINCIPAL ============ */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentLevel === 1 && (
          <Nivel1Recordar onComplete={() => handleLevelComplete(1)} />
        )}
        
        {currentLevel === 2 && (
          <Nivel2Comprender onComplete={() => handleLevelComplete(2)} />
        )}
        
        {currentLevel === 3 && (
          <OrdenarImagenes 
            storyTitle={STORY_DATA.titulo}
            storyContent={STORY_DATA.contenido}
            onComplete={(correcto) => { if (correcto) handleLevelComplete(3); }}
          />
        )}

        {currentLevel === 4 && (
          <Nivel4Analizar onComplete={() => handleLevelComplete(4)} />
        )}

        {currentLevel === 5 && (
          <Nivel5Evaluar onComplete={() => handleLevelComplete(5)} />
        )}

        {currentLevel === 6 && (
          <Nivel6Crear onComplete={() => handleLevelComplete(6)} />
        )}

        {currentLevel > 6 && (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <span className="text-6xl block mb-4">🏆</span>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ¡Felicitaciones, {studentName}! 🎉
            </h2>
            <p className="text-gray-600 text-lg">
              Has completado todos los niveles de comprensión lectora.
            </p>
            <p className="text-gray-500 mt-2">
              ¡Eres un experto en el Modelo ADDIE!
            </p>
            <div className="flex gap-3 justify-center mt-6">
              <button
                onClick={() => {
                  setCompletedLevels([]);
                  setCurrentLevel(1);
                  setShowInfografia(true);
                }}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg transition-all"
              >
                🔄 Reiniciar todo
              </button>
              <DownloadPDF />
            </div>
          </div>
        )}
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="text-center py-4 text-sm text-gray-400 border-t border-gray-100">
        <p>Plataforma de Comprensión Lectora • Modelo ADDIE • 4° Primaria</p>
      </footer>

      {/* ============ GUÍA DOCENTE (botón flotante) ============ */}
      <GuiaDocente />
    </div>
  );
}

export default App;
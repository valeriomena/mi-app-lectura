import React, { useState, useEffect } from 'react';
import { imageGenerator } from '../../api/clients/imageGenerator.client';

export function OrdenarImagenes({ storyTitle, storyContent, onComplete }) {
  const [images, setImages] = useState([]);
  const [shuffledImages, setShuffledImages] = useState([]);
  const [slots, setSlots] = useState([null, null, null]);
  const [isLoading, setIsLoading] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [draggedImage, setDraggedImage] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = () => {
    setIsLoading(true);
    setLoadError(false);
    
    try {
      console.log('🖼️ Cargando imágenes para:', storyTitle);
      const generatedImages = imageGenerator.generateStoryImages(storyTitle, storyContent);
      console.log('✅ Imágenes cargadas:', generatedImages);
      
      setImages(generatedImages);
      const shuffled = [...generatedImages].sort(() => Math.random() - 0.5);
      setShuffledImages(shuffled);
      setIsLoading(false);
    } catch (error) {
      console.error('❌ Error:', error);
      setLoadError(true);
      setIsLoading(false);
    }
  };

  const handleDragStart = (e, image, index) => {
    setDraggedImage({ ...image, sourceIndex: index, sourceType: 'available' });
  };

  const handleSlotDragStart = (e, image, index) => {
    if (!image) return;
    setDraggedImage({ ...image, sourceIndex: index, sourceType: 'slot' });
  };

  const handleDrop = (slotIndex, e) => {
    e.preventDefault();
    if (!draggedImage) return;

    const newSlots = [...slots];
    const newShuffled = [...shuffledImages];

    if (draggedImage.sourceType === 'slot') {
      newSlots[draggedImage.sourceIndex] = null;
    } else {
      newShuffled.splice(draggedImage.sourceIndex, 1);
    }

    if (newSlots[slotIndex]) {
      newShuffled.push({ ...newSlots[slotIndex], sourceType: 'available' });
    }

    newSlots[slotIndex] = { ...draggedImage, sourceType: 'slot', slotIndex };
    
    setSlots(newSlots);
    setShuffledImages(newShuffled);
    setDraggedImage(null);
  };

  const handleReturnToAvailable = (slotIndex) => {
    const newSlots = [...slots];
    const image = newSlots[slotIndex];
    
    if (image) {
      newSlots[slotIndex] = null;
      setSlots(newSlots);
      setShuffledImages(prev => [...prev, { ...image, sourceType: 'available' }]);
    }
  };

  const verificarOrden = () => {
    setAttempts(prev => prev + 1);
    
    if (slots.some(slot => !slot)) {
      alert('¡Coloca todas las imágenes en orden! 📝');
      return;
    }

    const correct = slots.every((slot, index) => slot.order === index + 1);
    setIsCorrect(correct);
    setIsComplete(true);

    console.log('🔍 Verificación:', correct ? '✅ CORRECTO' : '❌ INCORRECTO');

    if (correct && onComplete) {
      setTimeout(() => onComplete(true), 2000);
    }
  };

  const reiniciar = () => {
    const shuffled = [...images].sort(() => Math.random() - 0.5);
    setShuffledImages(shuffled);
    setSlots([null, null, null]);
    setIsComplete(false);
    setIsCorrect(false);
    setAttempts(0);
    setShowHint(false);
    setDraggedImage(null);
  };

  // ============ FUNCIÓN DE ERROR PARA IMÁGENES ============
  const handleImageError = (e, imageData) => {
    e.target.onerror = null;
    
    // Nivel 1: Intentar fallbackUrl
    if (imageData?.fallbackUrl && e.target.src !== imageData.fallbackUrl) {
      console.log('🔄 Intentando imagen de respaldo...');
      e.target.src = imageData.fallbackUrl;
      return;
    }
    
    // Nivel 2: Intentar placeholderUrl
    if (imageData?.placeholderUrl && e.target.src !== imageData.placeholderUrl) {
      console.log('🎨 Usando placeholder SVG...');
      e.target.src = imageData.placeholderUrl;
      return;
    }
    
    // Nivel 3: Placeholder genérico
    console.log('📋 Usando placeholder genérico');
    e.target.src = `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect fill="#eee" width="512" height="512"/><text x="256" y="240" text-anchor="middle" font-size="80">🖼️</text><text x="256" y="300" text-anchor="middle" font-size="20" fill="#999">Imagen no disponible</text></svg>'
    )}`;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="animate-bounce text-6xl mb-4">🎨</div>
        <p className="text-lg text-gray-600">Cargando ilustraciones...</p>
        <div className="flex justify-center gap-1 mt-4">
          <span className="w-3 h-3 bg-purple-400 rounded-full animate-bounce"></span>
          <span className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
          <span className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center border-2 border-red-200">
        <div className="text-6xl mb-4">😢</div>
        <p className="text-lg text-gray-600">No se pudieron cargar las imágenes</p>
        <button onClick={loadImages} className="mt-4 px-6 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-all">
          🔄 Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">🎨 Ordena la Historia</h2>
            <p className="text-purple-100 mt-1">Nivel 3: Aplicar • Arrastra las imágenes en orden</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-purple-100">Intentos: {attempts}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-purple-50 rounded-xl p-4 mb-6">
          <p className="text-purple-800 font-medium mb-2">📋 Instrucciones:</p>
          <ol className="text-sm text-purple-700 space-y-1 list-decimal list-inside">
            <li>Arrastra cada imagen al orden correcto</li>
            <li>Organízalas como: <strong>Inicio → Nudo → Desenlace</strong></li>
            <li>Haz clic en <strong>Verificar orden</strong> cuando termines</li>
          </ol>
        </div>

        {/* Slots de orden */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-3">📍 Tu orden:</h3>
          <div className="grid grid-cols-3 gap-4">
            {['🌅 Inicio', '⚡ Nudo', '🎉 Desenlace'].map((label, index) => (
              <div key={index}>
                <p className="text-center text-sm font-medium text-gray-600 mb-2">{label}</p>
                <div
                  onDrop={(e) => handleDrop(index, e)}
                  onDragOver={(e) => e.preventDefault()}
                  className={`relative border-2 border-dashed rounded-xl min-h-[180px] flex items-center justify-center transition-all ${
                    slots[index] ? 'border-purple-400 bg-purple-50 shadow-inner' : 'border-gray-300 bg-gray-50 hover:border-purple-400'
                  }`}
                >
                  {slots[index] ? (
                    <div className="relative group w-full h-full">
                      <img
                        src={slots[index].imageUrl}
                        alt={slots[index].label}
                        className="w-full h-44 object-cover rounded-lg cursor-grab"
                        draggable
                        onDragStart={(e) => handleSlotDragStart(e, slots[index], index)}
                        onError={(e) => handleImageError(e, slots[index])}
                      />
                      <button
                        onClick={() => handleReturnToAvailable(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity font-bold shadow-lg"
                      >×</button>
                      <div className="absolute bottom-2 left-2 bg-white/80 rounded-full px-2 py-0.5 text-xs font-medium">
                        {slots[index].label}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-400 p-4">
                      <span className="text-4xl block mb-2">{index === 0 ? '1️⃣' : index === 1 ? '2️⃣' : '3️⃣'}</span>
                      <p className="text-sm">Arrastra aquí</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Imágenes disponibles */}
        {!isComplete && shuffledImages.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">
              🖼️ Imágenes disponibles: 
              <span className="text-sm font-normal text-gray-400 ml-2">({shuffledImages.length})</span>
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {shuffledImages.map((image, index) => (
                <div
                  key={`av-${index}`}
                  className="relative group cursor-grab"
                  draggable
                  onDragStart={(e) => handleDragStart(e, image, index)}
                >
                  <div className="border-2 border-gray-200 rounded-xl overflow-hidden hover:border-purple-400 hover:shadow-lg transition-all bg-white">
                    <img
                      src={image.imageUrl}
                      alt={image.label}
                      className="w-full h-44 object-cover"
                      onError={(e) => handleImageError(e, image)}
                    />
                    <div className="p-2 bg-gray-50 text-center border-t">
                      <p className="text-xs font-medium text-gray-600">{image.label}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center m-2">
                    <span className="text-white font-bold text-lg">✋ Arrástrame</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botones */}
        <div className="flex gap-3 justify-center flex-wrap">
          {!isComplete ? (
            <>
              <button 
                onClick={verificarOrden} 
                disabled={slots.some(s => !s)}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ✅ Verificar orden
              </button>
              <button 
                onClick={() => setShowHint(!showHint)}
                className="px-4 py-3 bg-yellow-100 text-yellow-700 rounded-xl hover:bg-yellow-200 transition-all font-medium"
              >
                {showHint ? '🙈 Ocultar pistas' : '💡 Mostrar pistas'}
              </button>
              <button 
                onClick={reiniciar}
                className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all font-medium"
              >
                🔄 Reiniciar
              </button>
            </>
          ) : (
            <div className="text-center w-full">
              {isCorrect ? (
                <div className="space-y-4">
                  <div className="text-6xl animate-bounce">🎉</div>
                  <p className="text-2xl font-bold text-green-600">¡Correcto!</p>
                  <p className="text-gray-600">¡Organizaste la historia perfectamente!</p>
                  <p className="text-sm text-gray-400">
                    Lo lograste en {attempts} {attempts === 1 ? 'intento' : 'intentos'}
                  </p>
                  <p className="text-green-500 font-medium">🔓 ¡Nivel 4 desbloqueado!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-6xl">🔄</div>
                  <p className="text-xl font-bold text-orange-600">¡Casi!</p>
                  <p className="text-gray-600">El orden no es correcto.</p>
                </div>
              )}
              <button 
                onClick={reiniciar}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                {isCorrect ? '🎮 Jugar otra vez' : '🔄 Intentar de nuevo'}
              </button>
            </div>
          )}
        </div>

        {showHint && (
          <div className="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
            <p className="text-yellow-800 font-medium mb-2">💡 Pistas para el cuento de Judy:</p>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>🌅 <strong>Inicio:</strong> Judy visita a sus padres y hablan sobre cómo se siente</li>
              <li>⚡ <strong>Nudo:</strong> Gideon llega con pays y Judy descubre las flores aulladoras</li>
              <li>🎉 <strong>Desenlace:</strong> Judy se da cuenta de que las flores vuelven salvajes a los depredadores</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
import React from 'react';

export function HighlightableText({ 
  text, 
  highlights = [], 
  onWordClick,
  selectedWords = [],
  mode = 'characters'
}) {
  const lines = text.split('\n');

  const isHighlightable = (word) => {
    const cleanWord = word.replace(/[.,!?¿¡:;—\-""''()]/g, '');
    return highlights.some(h => cleanWord.toLowerCase() === h.toLowerCase());
  };

  const isWordSelected = (word, lineIndex, wordIndex) => {
    const cleanWord = word.replace(/[.,!?¿¡:;—\-""''()]/g, '');
    const uniqueId = `${cleanWord}-${lineIndex}-${wordIndex}`;
    return selectedWords.some(w => w.uniqueId === uniqueId);
  };

  const handleWordClick = (word, lineIndex, wordIndex) => {
    if (!isHighlightable(word)) return;
    
    const cleanWord = word.replace(/[.,!?¿¡:;—\-""''()]/g, '');
    const uniqueId = `${cleanWord}-${lineIndex}-${wordIndex}`;
    const displayName = getDisplayName(cleanWord);
    
    onWordClick({
      uniqueId,
      word: cleanWord,
      displayName: displayName,
      lineIndex,
      wordIndex
    });
  };

  const getDisplayName = (word) => {
    const nameMap = {
      'Judy': 'Judy',
      'Sr.': 'Sr. Hopps',
      'Sra.': 'Sra. Hopps',
      'Hopps': 'Hopps',
      'Gideon': 'Gideon',
      'Grey': 'Gideon Grey',
      'Gid': 'Gideon',
      'Terry': 'Terry',
      'Niños': 'Niños'
    };
    return nameMap[word] || word;
  };

  return (
    <div className="bg-white rounded-xl p-6 border-2 border-gray-200 font-serif leading-relaxed shadow-inner">
      {lines.map((line, lineIndex) => (
        <p key={lineIndex} className="mb-2 text-gray-800">
          {line.split(' ').map((word, wordIndex) => {
            const cleanWord = word.replace(/[.,!?¿¡:;—\-""''()]/g, '');
            const uniqueId = `${cleanWord}-${lineIndex}-${wordIndex}`;
            const highlightable = isHighlightable(word);
            const selected = selectedWords.some(w => w.uniqueId === uniqueId);

            return (
              <span
                key={`${lineIndex}-${wordIndex}`}
                onClick={() => handleWordClick(word, lineIndex, wordIndex)}
                className={`
                  inline-block px-0.5 rounded transition-all duration-200
                  ${highlightable ? 'cursor-pointer hover:bg-gray-100' : 'cursor-default'}
                  ${selected ? 'ring-2 ring-blue-500 bg-yellow-200 shadow-md scale-105 font-bold' : ''}
                `}
                title={highlightable ? '👆 Haz clic si crees que es un personaje' : ''}
              >
                {word}{' '}
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}
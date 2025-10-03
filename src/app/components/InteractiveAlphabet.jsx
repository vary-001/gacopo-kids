'use client';

import { useState, useEffect } from 'react';
import { Volume2, CheckCircle, ArrowLeft } from 'lucide-react';

export default function InteractiveAlphabet() {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [completedLetters, setCompletedLetters] = useState([]);
  const [isPlayingSound, setIsPlayingSound] = useState(false);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  const animalMap = {
    A: { animal: 'Alligator', sound: 'Chomp!', emoji: '🐊', color: 'grass' },
    B: { animal: 'Bear', sound: 'Growl!', emoji: '🐻', color: 'tangerine' },
    C: { animal: 'Cat', sound: 'Meow!', emoji: '🐱', color: 'bubblegum' },
    D: { animal: 'Dolphin', sound: 'Click!', emoji: '🐬', color: 'ocean' },
    E: { animal: 'Elephant', sound: 'Trumpet!', emoji: '🐘', color: 'lavender' },
    F: { animal: 'Fox', sound: 'Yip!', emoji: '🦊', color: 'sunshine' },
    // Add more animals for each letter...
  };

  const playLetterSound = (letter) => {
    if (isPlayingSound) return;
    
    setIsPlayingSound(true);
    // In a real app, you would play actual letter sounds
    const audio = new Audio(`/sounds/letter-${letter.toLowerCase()}.mp3`);
    // audio.play().catch(() => {
      // Fallback: Use speech synthesis
      const utterance = new SpeechSynthesisUtterance(letter);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    // });
    
    setTimeout(() => setIsPlayingSound(false), 1000);
  };

  const handleLetterComplete = (letter) => {
    if (!completedLetters.includes(letter)) {
      setCompletedLetters([...completedLetters, letter]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-skyblue to-mint/30 py-8 px-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-8">
        <div className="flex items-center justify-between mb-6">
          <button className="flex items-center space-x-2 bubble-button bg-white text-ocean">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-ocean to-lavender bg-clip-text text-transparent">
            Alphabet Zoo 🐾
          </h1>
          <div className="w-20"></div> {/* Spacer for balance */}
        </div>
        <p className="text-xl text-gray-700">Learn letters with friendly animals!</p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        {selectedLetter ? (
          // Letter Detail View
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-white/40">
            <div className="text-center mb-8">
              <button 
                onClick={() => setSelectedLetter(null)}
                className="bubble-button bg-gradient-to-r from-gray-400 to-gray-600 mb-4"
              >
                Back to Alphabet
              </button>
              
              <div className="w-48 h-48 mx-auto bg-gradient-to-br from-lavender to-purple-400 rounded-full flex items-center justify-center text-8xl font-bold text-white shadow-2xl mb-6 border-8 border-white/40">
                {selectedLetter}
              </div>
              
              <h2 className="text-5xl font-heading font-bold text-gray-800 mb-4">
                {selectedLetter} is for {animalMap[selectedLetter]?.animal}
              </h2>
              <div className="text-6xl mb-4">{animalMap[selectedLetter]?.emoji}</div>
              <p className="text-2xl text-gray-600 mb-6">Sound: "{animalMap[selectedLetter]?.sound}"</p>
              
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => playLetterSound(selectedLetter)}
                  className="bubble-button bg-gradient-to-r from-grass to-green-500 flex items-center space-x-2"
                  disabled={isPlayingSound}
                >
                  <Volume2 className="w-6 h-6" />
                  <span>Hear Sound</span>
                </button>
                
                <button 
                  onClick={() => handleLetterComplete(selectedLetter)}
                  className="bubble-button bg-gradient-to-r from-sunshine to-tangerine flex items-center space-x-2"
                >
                  <CheckCircle className="w-6 h-6" />
                  <span>I Know This!</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Alphabet Grid
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {alphabet.map((letter) => {
              const isCompleted = completedLetters.includes(letter);
              const animal = animalMap[letter];
              
              return (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(letter)}
                  className={`
                    relative aspect-square rounded-2xl shadow-2xl transition-all duration-300 
                    transform hover:scale-110 hover:rotate-3 border-4 border-white/40
                    bg-gradient-to-br ${colorConfigs[animal?.color || 'ocean'].gradient}
                    ${isCompleted ? 'ring-4 ring-sunshine ring-offset-4' : ''}
                  `}
                >
                  {/* Letter */}
                  <div className="text-4xl font-bold text-white drop-shadow-lg">
                    {letter}
                  </div>
                  
                  {/* Animal Emoji */}
                  <div className="text-2xl absolute bottom-2 right-2">
                    {animal?.emoji}
                  </div>
                  
                  {/* Completion Check */}
                  {isCompleted && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-sunshine rounded-full flex items-center justify-center shadow-lg">
                      <CheckCircle className="w-5 h-5 text-white fill-current" />
                    </div>
                  )}
                  
                  {/* Progress Animation */}
                  {!isCompleted && (
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Progress Section */}
      <div className="max-w-6xl mx-auto mt-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/40">
          <h3 className="text-2xl font-heading font-bold text-center text-gray-800 mb-4">
            Learning Progress
          </h3>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">Letters Mastered</span>
            <span className="text-2xl font-bold text-grass">
              {completedLetters.length}/26
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-grass to-green-500 h-4 rounded-full transition-all duration-1000"
              style={{ width: `${(completedLetters.length / 26) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper for color configs (would be in a separate file)
const colorConfigs = {
  ocean: { gradient: 'from-ocean to-blue-500' },
  grass: { gradient: 'from-grass to-green-500' },
  bubblegum: { gradient: 'from-bubblegum to-pink-500' },
  sunshine: { gradient: 'from-sunshine to-yellow-500' },
  lavender: { gradient: 'from-lavender to-purple-500' },
  tangerine: { gradient: 'from-tangerine to-orange-500' }
};
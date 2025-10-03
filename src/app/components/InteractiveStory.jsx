'use client';

import { useState, useEffect } from 'react';
import { Volume2, Play, Pause, SkipForward, Star } from 'lucide-react';

export default function InteractiveStory() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highlightedWord, setHighlightedWord] = useState(null);

  const story = {
    title: "The Curious Caterpillar",
    pages: [
      {
        text: "Once upon a time, a little caterpillar named Carl lived on a big green leaf.",
        image: "🐛",
        interactive: ["caterpillar", "leaf"],
        audio: "/stories/caterpillar-1.mp3"
      },
      {
        text: "Carl loved to munch on the delicious leaves. Crunch, crunch, crunch!",
        image: "🌿",
        interactive: ["munches", "leaves"],
        audio: "/stories/caterpillar-2.mp3"
      },
      {
        text: "One day, Carl felt very sleepy. He built a cozy cocoon and went to sleep.",
        image: "🛌",
        interactive: ["sleepy", "cocoon"],
        audio: "/stories/caterpillar-3.mp3"
      },
      {
        text: "When Carl woke up, he had beautiful wings! He was now a butterfly!",
        image: "🦋",
        interactive: ["wings", "butterfly"],
        audio: "/stories/caterpillar-4.mp3"
      }
    ]
  };

  const playPageAudio = () => {
    setIsPlaying(true);
    // Simulate audio playback
    setTimeout(() => {
      // Highlight words as they're "read"
      const words = story.pages[currentPage].interactive;
      words.forEach((word, index) => {
        setTimeout(() => {
          setHighlightedWord(word);
        }, (index + 1) * 1000);
      });
      
      setTimeout(() => {
        setIsPlaying(false);
        setHighlightedWord(null);
      }, words.length * 1000 + 1000);
    }, 500);
  };

  const handleWordTap = (word) => {
    // Speak the word when tapped
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.7;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender/20 to-bubblegum/20 py-8 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Story Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-heading font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            {story.title}
          </h1>
          <div className="flex items-center justify-center space-x-4">
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((star) => (
                <Star 
                  key={star}
                  className={`w-6 h-6 ${
                    star <= 2 ? 'fill-current text-sunshine' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">Ages 3-5</span>
          </div>
        </div>

        {/* Story Book */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border-8 border-amber-200 relative">
          {/* Page Content */}
          <div className="text-center mb-8">
            <div className="text-8xl mb-6 animate-bounce-gentle">
              {story.pages[currentPage].image}
            </div>
            
            <div className="text-2xl leading-relaxed text-gray-800 mb-8 min-h-[120px] flex items-center justify-center">
              {story.pages[currentPage].text.split(' ').map((word, index) => {
                const cleanWord = word.replace(/[.,!?]/g, '');
                const isInteractive = story.pages[currentPage].interactive.includes(cleanWord.toLowerCase());
                const isHighlighted = highlightedWord === cleanWord.toLowerCase();
                
                return (
                  <span
                    key={index}
                    onClick={() => isInteractive && handleWordTap(cleanWord)}
                    className={`
                      mx-1 transition-all duration-300 cursor-pointer
                      ${isInteractive ? 'rounded-lg px-2 py-1' : ''}
                      ${isHighlighted ? 'bg-sunshine/30 scale-110' : ''}
                      ${isInteractive ? 'hover:bg-grass/30' : ''}
                    `}
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Audio Controls */}
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={playPageAudio}
              disabled={isPlaying}
              className="bubble-button bg-gradient-to-r from-grass to-green-500 flex items-center space-x-2"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
              <span>{isPlaying ? 'Reading...' : 'Read to Me'}</span>
            </button>
            
            <button className="bubble-button bg-gradient-to-r from-ocean to-blue-500 flex items-center space-x-2">
              <Volume2 className="w-6 h-6" />
              <span>Sound</span>
            </button>
          </div>

          {/* Page Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="bubble-button bg-gradient-to-r from-gray-400 to-gray-600 disabled:opacity-30"
            >
              Previous
            </button>
            
            <div className="flex items-center space-x-2">
              {story.pages.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentPage ? 'bg-grass scale-125' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(Math.min(story.pages.length - 1, currentPage + 1))}
              disabled={currentPage === story.pages.length - 1}
              className="bubble-button bg-gradient-to-r from-tangerine to-orange-500 disabled:opacity-30 flex items-center space-x-2"
            >
              <span>Next</span>
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Elements */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-4xl mb-2">🎨</div>
            <p className="text-gray-700">Color the Story</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-4xl mb-2">🎭</div>
            <p className="text-gray-700">Act it Out</p>
          </div>
        </div>
      </div>
    </div>
  );
}
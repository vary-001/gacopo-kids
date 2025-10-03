'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Gamepad2, Palette, Music, Star, Search } from 'lucide-react';

export default function AnimatedCharacter() {
  const [isNodding, setIsNodding] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Auto-blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Auto-nodding animation
  useEffect(() => {
    const nodInterval = setInterval(() => {
      setIsNodding(true);
      setTimeout(() => setIsNodding(false), 1000);
    }, 5000);

    return () => clearInterval(nodInterval);
  }, []);

  return (
    <div className="relative mb-8 group">
      {/* Character Container */}
      <div 
        className={`relative w-72 h-72 bg-gradient-to-br from-lavender to-purple-500 rounded-full shadow-2xl flex items-center justify-center border-8 border-white/40 transition-all duration-500 ${
          isNodding ? 'transform -translate-y-4' : 'group-hover:scale-105'
        }`}
      >
        {/* Face Features */}
        
        {/* Eyes */}
        <div className="absolute top-16 left-16 w-16 h-16 bg-white rounded-full shadow-inner border-4 border-blue-100">
          <div 
            className={`absolute top-3 left-3 w-8 h-8 bg-gradient-to-br from-ocean to-blue-600 rounded-full transition-all duration-200 ${
              isBlinking ? 'h-2 top-7' : ''
            }`}
          ></div>
          <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full opacity-60"></div>
        </div>
        
        <div className="absolute top-16 right-16 w-16 h-16 bg-white rounded-full shadow-inner border-4 border-blue-100">
          <div 
            className={`absolute top-3 left-3 w-8 h-8 bg-gradient-to-br from-ocean to-blue-600 rounded-full transition-all duration-200 ${
              isBlinking ? 'h-2 top-7' : ''
            }`}
          ></div>
          <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full opacity-60"></div>
        </div>

        {/* Cheeks */}
        <div className="absolute bottom-20 left-12 w-10 h-6 bg-bubblegum/40 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-12 w-10 h-6 bg-bubblegum/40 rounded-full animate-pulse"></div>

        {/* Smile */}
        <div className="absolute bottom-16 w-20 h-10 bg-gradient-to-r from-bubblegum to-pink-500 rounded-full border-4 border-pink-200 animate-pulse"></div>

        {/* Decorative Elements */}
        <div className="absolute -top-4 -left-4 w-12 h-12 bg-sunshine rounded-full opacity-80 animate-bounce-gentle"></div>
        <div className="absolute -top-4 -right-4 w-10 h-10 bg-grass rounded-full opacity-80 animate-bounce-gentle" style={{animationDelay: '1s'}}></div>
        <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-tangerine rounded-full opacity-80 animate-bounce-gentle" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-primaryRed rounded-full opacity-80 animate-bounce-gentle" style={{animationDelay: '1.5s'}}></div>
      </div>

      {/* Floating Icons Around Character */}
      <div className="absolute -top-8 left-8 w-16 h-16 bg-white/90 rounded-2xl shadow-bubble flex items-center justify-center animate-float">
        <BookOpen className="w-8 h-8 text-ocean" />
      </div>
      
      <div className="absolute -top-8 right-8 w-16 h-16 bg-white/90 rounded-2xl shadow-bubble flex items-center justify-center animate-float" style={{animationDelay: '1s'}}>
        <Gamepad2 className="w-8 h-8 text-grass" />
      </div>
      
      <div className="absolute -bottom-8 left-12 w-16 h-16 bg-white/90 rounded-2xl shadow-bubble flex items-center justify-center animate-float" style={{animationDelay: '2s'}}>
        <Palette className="w-8 h-8 text-bubblegum" />
      </div>
      
      <div className="absolute -bottom-8 right-12 w-16 h-16 bg-white/90 rounded-2xl shadow-bubble flex items-center justify-center animate-float" style={{animationDelay: '1.5s'}}>
        <Music className="w-8 h-8 text-tangerine" />
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-lavender/30 to-ocean/30 rounded-full blur-2xl scale-110 animate-pulse-slow"></div>
    </div>
  );
}
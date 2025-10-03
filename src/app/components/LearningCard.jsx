'use client';

import Link from 'next/link';
import { ChevronRight, Star, Volume2 } from 'lucide-react';

export default function LearningCard({ 
  title, 
  description, 
  icon, 
  color, 
  href, 
  difficulty = 1,
  isLocked = false 
}) {
  const colorConfigs = {
    ocean: { gradient: 'from-ocean to-blue-500', badge: 'bg-blue-100 text-blue-800' },
    grass: { gradient: 'from-grass to-green-500', badge: 'bg-green-100 text-green-800' },
    bubblegum: { gradient: 'from-bubblegum to-pink-500', badge: 'bg-pink-100 text-pink-800' },
    sunshine: { gradient: 'from-sunshine to-yellow-500', badge: 'bg-yellow-100 text-yellow-800' },
    lavender: { gradient: 'from-lavender to-purple-500', badge: 'bg-purple-100 text-purple-800' },
    tangerine: { gradient: 'from-tangerine to-orange-500', badge: 'bg-orange-100 text-orange-800' }
  };

  const config = colorConfigs[color] || colorConfigs.ocean;

  return (
    <Link 
      href={isLocked ? '#' : href}
      className={`group relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 ${
        isLocked ? 'opacity-60 cursor-not-allowed' : 'hover:scale-105 hover:-translate-y-2'
      }`}
    >
      {/* Background Gradient */}
      <div className={`bg-gradient-to-br ${config.gradient} p-8 relative overflow-hidden`}>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-4 left-4 w-16 h-16 bg-white rounded-full animate-ping"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full animate-bounce"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-3xl backdrop-blur-sm border border-white/30">
              {icon}
            </div>
            
            {/* Difficulty Stars */}
            <div className="flex space-x-1">
              {[1, 2, 3].map((star) => (
                <Star 
                  key={star}
                  className={`w-5 h-5 ${
                    star <= difficulty ? 'fill-current text-white' : 'text-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <h3 className="text-2xl font-heading font-bold text-white mb-2">{title}</h3>
          <p className="text-white/90 text-lg mb-6">{description}</p>

          {/* Action Button */}
          <div className={`flex items-center justify-between ${
            isLocked ? 'opacity-50' : 'group-hover:translate-x-2 transition-transform duration-300'
          }`}>
            <span className="text-white font-semibold text-lg">
              {isLocked ? 'Coming Soon!' : 'Start Learning'}
            </span>
            {!isLocked && <ChevronRight className="w-6 h-6 text-white" />}
          </div>
        </div>

        {/* Lock Overlay */}
        {isLocked && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-4 shadow-2xl">
              <div className="w-12 h-12 bg-gradient-to-r from-gray-400 to-gray-600 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-2">
                🔒
              </div>
              <p className="text-gray-800 font-semibold text-center">Complete previous levels to unlock!</p>
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar (for future use) */}
      <div className="h-2 bg-white/20">
        <div 
          className="h-full bg-white/40 transition-all duration-1000"
          style={{ width: '0%' }} // Would be dynamic based on progress
        ></div>
      </div>
    </Link>
  );
}
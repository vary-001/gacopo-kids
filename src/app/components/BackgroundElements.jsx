'use client';

import { Star, Sparkles, Cloud } from 'lucide-react';

export default function EnhancedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Clouds */}
      <div className="absolute top-20 left-10 animate-float-slow">
        <Cloud className="w-24 h-12 text-white/40" />
      </div>
      <div className="absolute top-40 right-20 animate-float-slow" style={{animationDelay: '3s'}}>
        <Cloud className="w-32 h-16 text-white/50" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float-slow" style={{animationDelay: '6s'}}>
        <Cloud className="w-28 h-14 text-white/30" />
      </div>
      
      {/* Floating Stars */}
      <div className="absolute top-1/4 left-1/4 animate-bounce-gentle">
        <Star className="w-8 h-8 text-sunshine/40 fill-current" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-bounce-gentle" style={{animationDelay: '1s'}}>
        <Star className="w-6 h-6 text-bubblegum/50 fill-current" />
      </div>
      <div className="absolute bottom-1/4 left-1/3 animate-bounce-gentle" style={{animationDelay: '2s'}}>
        <Star className="w-10 h-10 text-mint/40 fill-current" />
      </div>
      <div className="absolute bottom-1/3 right-1/3 animate-bounce-gentle" style={{animationDelay: '3s'}}>
        <Star className="w-7 h-7 text-lavender/50 fill-current" />
      </div>

      {/* Sparkles */}
      <div className="absolute top-1/2 left-1/5 animate-pulse">
        <Sparkles className="w-5 h-5 text-white/60" />
      </div>
      <div className="absolute top-2/3 right-1/6 animate-pulse" style={{animationDelay: '2s'}}>
        <Sparkles className="w-4 h-4 text-white/50" />
      </div>
      
      {/* Gradient Orbs */}
      <div className="absolute -top-48 -left-48 w-96 h-96 bg-gradient-to-r from-lavender/15 to-ocean/15 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-gradient-to-r from-sunshine/15 to-tangerine/15 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-mint/10 to-grass/10 rounded-full blur-2xl animate-pulse-slow" style={{animationDelay: '4s'}}></div>
    </div>
  );
}
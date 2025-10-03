'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function EnhancedAdventureButton({ title, subtitle, icon, color, href, delay = 0 }) {
  const colorConfigs = {
    ocean: {
      gradient: 'from-ocean to-blue-600',
      glow: 'hover:shadow-2xl hover:shadow-blue-200/50',
      iconBg: 'from-blue-500 to-blue-700'
    },
    grass: {
      gradient: 'from-grass to-green-600',
      glow: 'hover:shadow-2xl hover:shadow-green-200/50',
      iconBg: 'from-green-500 to-green-700'
    },
    bubblegum: {
      gradient: 'from-bubblegum to-pink-600',
      glow: 'hover:shadow-2xl hover:shadow-pink-200/50',
      iconBg: 'from-pink-500 to-pink-700'
    },
    sunshine: {
      gradient: 'from-sunshine to-yellow-600',
      glow: 'hover:shadow-2xl hover:shadow-yellow-200/50',
      iconBg: 'from-yellow-500 to-yellow-700'
    },
    tangerine: {
      gradient: 'from-tangerine to-orange-600',
      glow: 'hover:shadow-2xl hover:shadow-orange-200/50',
      iconBg: 'from-orange-500 to-orange-700'
    },
    lavender: {
      gradient: 'from-lavender to-purple-600',
      glow: 'hover:shadow-2xl hover:shadow-purple-200/50',
      iconBg: 'from-purple-500 to-purple-700'
    }
  };

  const config = colorConfigs[color] || colorConfigs.ocean;

  return (
    <Link 
      href={href}
      className={`
        group relative w-80 h-32 rounded-3xl ${config.glow}
        bg-gradient-to-r ${config.gradient} text-white
        transform transition-all duration-700 hover:scale-105 hover:-translate-y-2
        overflow-hidden border-2 border-white/40
        animate-float backdrop-blur-sm
        shadow-xl hover:shadow-2xl
      `}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white animate-ping"></div>
        <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white animate-pulse"></div>
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-between px-8">
        <div className="flex-1">
          <h3 className="text-2xl font-heading font-bold mb-2 drop-shadow-lg">{title}</h3>
          <p className="text-white/90 text-lg font-medium drop-shadow">{subtitle}</p>
        </div>
        
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${config.iconBg} flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 border-2 border-white/30`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>

      {/* Arrow Indicator */}
      <div className="absolute bottom-4 right-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
        <ChevronRight className="w-6 h-6 text-white/80" />
      </div>

      {/* Border Glow */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-white/30 to-white/10 bg-clip-padding opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </Link>
  );
}
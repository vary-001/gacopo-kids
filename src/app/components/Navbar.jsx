'use client';

import Link from 'next/link';
import { Home, Trophy, Menu } from 'lucide-react';

export default function EnhancedNavbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-lg py-5 px-8 rounded-3xl mx-6 mt-6 shadow-2xl border border-white/40">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-4 group">
          <div className="w-14 h-14 bg-gradient-to-br from-lavender to-ocean rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 border-2 border-white/40">
            <span className="text-white font-heading font-bold text-2xl">G</span>
          </div>
          <div>
            <h1 className="text-3xl font-heading font-bold bg-gradient-to-r from-ocean to-lavender bg-clip-text text-transparent">
              Gacopo Kids
            </h1>
            <p className="text-sm text-gray-600 font-medium flex items-center">
              <Home className="w-4 h-4 mr-1" />
              Let's Learn & Play!
            </p>
          </div>
        </Link>
        
        <div className="flex space-x-4 items-center">
          <Link 
            href="/rewards" 
            className="flex items-center space-x-2 bubble-button bg-gradient-to-r from-sunshine to-tangerine shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <Trophy className="w-5 h-5" />
            <span>Rewards</span>
          </Link>
          
          <button className="w-12 h-12 bg-gradient-to-r from-grass to-mint rounded-2xl flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-white/40">
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </nav>
  );
}
'use client';

export default function HeroSection() {
  return (
    <div className="relative flex flex-col items-center justify-center flex-grow py-8">
      {/* Main Character */}
      <div className="relative mb-8">
        {/* Character Body */}
        <div className="w-64 h-64 bg-gradient-to-br from-lavender to-purple-400 rounded-full shadow-2xl flex items-center justify-center relative z-10 border-4 border-white/30">
          
          {/* Eyes */}
          <div className="absolute top-16 left-16 w-12 h-12 bg-white rounded-full shadow-inner">
            <div className="absolute top-3 left-3 w-6 h-6 bg-ocean rounded-full animate-pulse"></div>
          </div>
          <div className="absolute top-16 right-16 w-12 h-12 bg-white rounded-full shadow-inner">
            <div className="absolute top-3 left-3 w-6 h-6 bg-ocean rounded-full animate-pulse"></div>
          </div>
          
          {/* Smile */}
          <div className="absolute bottom-16 w-24 h-8 bg-bubblegum rounded-full"></div>
          
          {/* Cheeks */}
          <div className="absolute bottom-20 left-12 w-8 h-4 bg-bubblegum/30 rounded-full"></div>
          <div className="absolute bottom-20 right-12 w-8 h-4 bg-bubblegum/30 rounded-full"></div>
        </div>
        
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-lavender/20 rounded-full blur-xl scale-110 animate-pulse"></div>
      </div>

      {/* Main Title */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-heading font-bold bg-gradient-to-r from-ocean to-lavender bg-clip-text text-transparent mb-4">
          Gacopo Kids
        </h1>
        <p className="text-3xl font-body text-gray-700 font-semibold">
          Let's Learn & Play!
        </p>
      </div>
    </div>
  );
}
'use client';

export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-sm py-6 px-6 rounded-bubble mx-4 mb-4 shadow-soft border border-white/20">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center items-center space-x-4 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-ocean to-lavender rounded-full"></div>
          <h3 className="text-xl font-heading font-bold bg-gradient-to-r from-ocean to-lavender bg-clip-text text-transparent">
            Gacopo Kids
          </h3>
          <div className="w-8 h-8 bg-gradient-to-r from-tangerine to-sunshine rounded-full"></div>
        </div>
        
        <p className="text-gray-600 font-body">
          Where learning meets adventure! Designed for curious young minds to explore, create, and grow.
        </p>
        
        <div className="mt-4 flex justify-center space-x-6">
          <span className="text-sm text-gray-500">🎮 Interactive Games</span>
          <span className="text-sm text-gray-500">📚 Learning Adventures</span>
          <span className="text-sm text-gray-500">🎨 Creative Fun</span>
        </div>
        
        <p className="text-gray-400 text-sm mt-4">
          © 2025 Gacopo Kids. Made with ❤️ for the next generation of explorers.
        </p>
      </div>
    </footer>
  );
}
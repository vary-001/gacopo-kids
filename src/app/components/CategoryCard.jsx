'use client';

export default function CategoryCard({ title, subtitle, icon, color, href }) {
  const colorClasses = {
    sunshine: 'bg-sunshine text-gray-800',
    tangerine: 'bg-tangerine text-white',
    grass: 'bg-grass text-white',
    bubblegum: 'bg-bubblegum text-white',
    lavender: 'bg-lavender text-white',
    mint: 'bg-mint text-gray-800',
    ocean: 'bg-ocean text-white',
    primaryRed: 'bg-primaryRed text-white',
  };

  return (
    <div className={`category-card ${colorClasses[color]} relative overflow-hidden group`}>
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-white bg-opacity-20 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
      
      <div className="relative z-10">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-2xl font-heading font-bold mb-2">{title}</h3>
        <p className="text-lg opacity-90">{subtitle}</p>
      </div>
      
      <div className="absolute bottom-4 right-4 w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
        <span className="text-lg">→</span>
      </div>
    </div>
  );
}
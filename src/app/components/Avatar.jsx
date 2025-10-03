'use client';

export default function Avatar({ character = 'A', color = 'lavender', size = 'medium' }) {
  const sizeClasses = {
    small: 'w-16 h-16 text-xl',
    medium: 'w-24 h-24 text-2xl',
    large: 'w-32 h-32 text-3xl',
  };

  const colorClasses = {
    lavender: 'bg-lavender',
    sunshine: 'bg-sunshine',
    tangerine: 'bg-tangerine',
    grass: 'bg-grass',
    bubblegum: 'bg-bubblegum',
    mint: 'bg-mint',
    ocean: 'bg-ocean',
    primaryRed: 'bg-primaryRed',
  };

  return (
    <div className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full flex items-center justify-center text-white font-bold shadow-bubble animate-bounce-gentle`}>
      {character}
    </div>
  );
}
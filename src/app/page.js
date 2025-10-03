import EnhancedNavbar from './components/Navbar';
import AnimatedCharacter from './components/AnimatedCharacter';
import EnhancedAdventureButton from './components/AdventureButton';
import EnhancedBackground from './components/BackgroundElements';
import EnhancedFooter from './components/Footer';

export default function Home() {
  const adventures = [
    {
      title: "Reading Adventures",
      subtitle: "Explore amazing stories",
      icon: "📚",
      color: "ocean",
      href: "/learn",
      delay: 0
    },
    {
      title: "Math Games",
      subtitle: "Fun with numbers",
      icon: "🎮",
      color: "grass",
      href: "/game",
      delay: 0.3
    },
    {
      title: "Creative Corner",
      subtitle: "Draw and create",
      icon: "🎨",
      color: "bubblegum",
      href: "/creative",
      delay: 0.6
    },
    {
      title: "Music & Songs",
      subtitle: "Learn with rhythm",
      icon: "🎵",
      color: "sunshine",
      href: "/explore",
      delay: 0.9
    },
    {
      title: "Rewards",
      subtitle: "Earn stars & badges",
      icon: "⭐",
      color: "tangerine",
      href: "/rewards",
      delay: 1.2
    },
    {
      title: "Explore",
      subtitle: "Discover new things",
      icon: "🔍",
      color: "lavender",
      href: "/explore",
      delay: 1.5
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-skyblue via-blue-50 to-mint/20 relative overflow-hidden">
      <EnhancedBackground />
      
      <EnhancedNavbar />
      
      {/* Hero Section */}
      <div className="flex-grow flex flex-col items-center justify-center py-8 px-6 relative z-10">
        <AnimatedCharacter />
        
        {/* Main Title */}
        <div className="text-center mb-16">
          <h1 className="text-7xl font-heading font-bold bg-gradient-to-r from-ocean via-lavender to-bubblegum bg-clip-text text-transparent mb-6 drop-shadow-lg">
            Gacopo Kids
          </h1>
          <p className="text-4xl font-body text-gray-800 font-semibold bg-white/60 backdrop-blur-sm rounded-2xl py-4 px-8 shadow-2xl border border-white/40">
            Let's Learn & Play!
          </p>
        </div>
      </div>
      
      {/* Adventure Grid */}
      <div className="flex-grow flex items-center justify-center pb-16 px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {adventures.map((adventure, index) => (
            <EnhancedAdventureButton
              key={index}
              title={adventure.title}
              subtitle={adventure.subtitle}
              icon={adventure.icon}
              color={adventure.color}
              href={adventure.href}
              delay={adventure.delay}
            />
          ))}
        </div>
      </div>
      
      <EnhancedFooter />
    </div>
  );
}
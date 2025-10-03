import EnhancedNavbar from './../components/Navbar';
import EnhancedFooter from './../components/Footer';
import LearningCard from './../components/LearningCard';

export default function LearnPage() {
  const learningActivities = [
    {
      title: "Alphabet Zoo",
      description: "Meet animals for each letter and learn their sounds",
      icon: "🐾",
      color: "grass",
      href: "/learn/alphabet",
      difficulty: 1
    },
    {
      title: "Interactive Stories",
      description: "Read-along adventures with tap-to-hear words",
      icon: "📖",
      color: "ocean",
      href: "/learn/stories",
      difficulty: 2
    },
    {
      title: "Phonics Fun",
      description: "Play with letter sounds and word building",
      icon: "🔤",
      color: "bubblegum",
      href: "/learn/phonics",
      difficulty: 2,
      isLocked: false
    },
    {
      title: "Word Builder",
      description: "Create words with drag-and-drop letters",
      icon: "🧩",
      color: "sunshine",
      href: "/learn/vocabulary",
      difficulty: 3,
      isLocked: false
    },
    {
      title: "Rhyming Time",
      description: "Discover words that sound the same",
      icon: "🎵",
      color: "lavender",
      href: "/learn/rhyming",
      difficulty: 2,
      isLocked: true
    },
    {
      title: "Sight Word Safari",
      description: "Hunt for important words in fun scenes",
      icon: "🔍",
      color: "tangerine",
      href: "/learn/sight-words",
      difficulty: 3,
      isLocked: true
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-skyblue via-blue-50 to-mint/20">
      <EnhancedNavbar />
      
      {/* Hero Section */}
      <div className="py-12 px-6 text-center">
        <h1 className="text-6xl font-heading font-bold bg-gradient-to-r from-ocean to-lavender bg-clip-text text-transparent mb-6">
          Reading Adventures 📚
        </h1>
        <p className="text-2xl text-gray-700 max-w-2xl mx-auto">
          Embark on magical journeys through letters, words, and wonderful stories!
        </p>
      </div>

      {/* Learning Grid */}
      <div className="flex-grow py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {learningActivities.map((activity, index) => (
              <LearningCard
                key={index}
                title={activity.title}
                description={activity.description}
                icon={activity.icon}
                color={activity.color}
                href={activity.href}
                difficulty={activity.difficulty}
                isLocked={activity.isLocked}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="py-12 px-6 bg-white/80 backdrop-blur-sm mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold text-gray-800 mb-6">
            Your Learning Journey 🌟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-grass to-green-500 rounded-3xl p-6 text-white shadow-2xl">
              <div className="text-4xl mb-2">12</div>
              <div className="text-lg">Letters Learned</div>
            </div>
            <div className="bg-gradient-to-br from-ocean to-blue-500 rounded-3xl p-6 text-white shadow-2xl">
              <div className="text-4xl mb-2">8</div>
              <div className="text-lg">Stories Read</div>
            </div>
            <div className="bg-gradient-to-br from-sunshine to-yellow-500 rounded-3xl p-6 text-white shadow-2xl">
              <div className="text-4xl mb-2">24</div>
              <div className="text-lg">Words Mastered</div>
            </div>
          </div>
        </div>
      </div>

      <EnhancedFooter />
    </div>
  );
}
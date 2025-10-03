import Navbar from './../components/Navbar';
import Footer from './../components/Footer';

export default function GamePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-heading font-bold text-grass mb-8">
            Math Games
          </h1>
          <p className="text-xl text-gray-700 mb-12">
            Have fun learning math through games!
          </p>
          {/* Add game content here */}
        </div>
      </div>
      <Footer />
    </div>
  );
}
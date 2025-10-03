'use client';

import EnhancedNavbar from './../../components/Navbar';
import EnhancedFooter from './../../components/Footer';
import InteractiveAlphabet from './../../components/InteractiveAlphabet';

export default function AlphabetPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <EnhancedNavbar />
      <InteractiveAlphabet />
      <EnhancedFooter />
    </div>
  );
}
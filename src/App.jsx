import HeroSection from './components/HeroSection';
import FeaturedCollections from './components/FeaturedCollections';
import CraftStory from './components/CraftStory';
import VisitStudio from './components/VisitStudio';

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rang-50 via-white to-jamun-50 text-zinc-900">
      <HeroSection />
      <FeaturedCollections />
      <CraftStory />
      <VisitStudio />
    </main>
  );
}

export default App;

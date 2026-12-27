import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortalHub from './components/PortalHub';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <PortalHub />
            <div id="sections-container" className="relative z-10" />
          </main>
        </>
      )}
    </div>
  );
}

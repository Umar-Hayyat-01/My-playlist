import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MoodSelector from './components/MoodSelector';
import Playlist from './components/Playlist';
import Favorites from './components/Favorites';
import About from './components/About';
import MusicPlayer from './components/MusicPlayer';
import SearchOverlay from './components/SearchOverlay';
import ShareModal from './components/ShareModal';
import ParticleBackground from './components/ParticleBackground';
import RecentlyPlayed from './components/RecentlyPlayed';
import Footer from './components/Footer';

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const pageTransition = { duration: 0.35, ease: 'easeInOut' as const };

function AppContent() {
  const { state } = useApp();
  const { view, selectedMood, currentSong, theme } = state;

  // Keyboard shortcut: ESC closes search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.searchOpen) {
        e.preventDefault();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [state.searchOpen]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="relative min-h-dvh" data-theme={theme}>
      {/* Animated gradient background */}
      <div
        className="fixed inset-0 z-0 transition-all duration-1000"
        style={{
          background: selectedMood
            ? `radial-gradient(ellipse at 30% 20%, ${selectedMood.theme.accentColor}12 0%, transparent 50%),
               radial-gradient(ellipse at 70% 80%, ${selectedMood.theme.particleColor}08 0%, transparent 50%),
               linear-gradient(180deg, var(--bg-from) 0%, var(--bg-to) 100%)`
            : 'linear-gradient(180deg, #080010 0%, #040008 100%)',
        }}
        aria-hidden="true"
      />

      {/* Floating particles */}
      <ParticleBackground />

      {/* Nav */}
      <Navbar />

      {/* Main content */}
      <main id="main-content" tabIndex={-1}>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <Hero />
              {state.recentlyPlayed.length > 0 && (
                <div className="relative z-10">
                  <RecentlyPlayed />
                </div>
              )}
              <Footer />
            </motion.div>
          )}

          {view === 'moods' && (
            <motion.div key="moods" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <MoodSelector />
              <Footer />
            </motion.div>
          )}

          {view === 'playlist' && selectedMood && (
            <motion.div key={`playlist-${selectedMood.id}`} variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <Playlist mood={selectedMood} />
              <Footer />
            </motion.div>
          )}

          {view === 'playlist' && !selectedMood && (
            <motion.div key="no-playlist" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <MoodSelector />
              <Footer />
            </motion.div>
          )}

          {view === 'favorites' && (
            <motion.div key="favorites" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <Favorites />
              <Footer />
            </motion.div>
          )}

          {view === 'about' && (
            <motion.div key="about" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <About />
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Overlays */}
      <SearchOverlay />
      <ShareModal />

      {/* Sticky music player */}
      {currentSong && <MusicPlayer />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

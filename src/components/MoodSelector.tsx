import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, ChevronLeft } from 'lucide-react';
import { moods } from '../data/moods';
import { useApp } from '../context/AppContext';
import MoodCard from './MoodCard';
import type { Mood } from '../types';

export default function MoodSelector() {
  const { state, selectMood, setView } = useApp();

  const handleSelect = useCallback(
    (mood: Mood) => {
      selectMood(mood);
    },
    [selectMood]
  );

  const handleRandom = useCallback(() => {
    const idx = Math.floor(Math.random() * moods.length);
    // Brief delay for effect
    setTimeout(() => {
      selectMood(moods[idx]);
    }, 300);
  }, [selectMood]);

  return (
    <AnimatePresence>
      <motion.section
        key="mood-selector"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-dvh pt-20 pb-32 px-4 sm:px-6 lg:px-10"
      >
        {/* Back */}
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => setView('home')}
            className="flex items-center gap-1.5 text-white/40 hover:text-white/80 text-xs font-semibold tracking-widest uppercase transition-colors mb-8"
            aria-label="Go back to home"
          >
            <ChevronLeft size={14} />
            Back
          </button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p
              className="text-xs font-black tracking-[0.4em] uppercase mb-3"
              style={{ color: 'var(--mood-accent)' }}
            >
              Mood Selection
            </p>
            <h2 className="heading-lg text-white mb-4">
              HOW ARE YOU FEELING
              <br />
              <span className="gradient-text">RIGHT NOW?</span>
            </h2>
            <p className="text-white/45 text-sm max-w-md mx-auto">
              Choose your mood and we'll build a playlist that perfectly captures your moment.
            </p>
          </motion.div>

          {/* Surprise Me button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-10"
          >
            <button
              onClick={handleRandom}
              className="glass flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black tracking-widest uppercase text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Shuffle size={14} />
              SURPRISE ME 🎲
            </button>
          </motion.div>

          {/* Mood Cards Grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
            role="list"
            aria-label="Mood selection grid"
          >
            {moods.map((mood, i) => (
              <div key={mood.id} role="listitem">
                <MoodCard
                  mood={mood}
                  onSelect={handleSelect}
                  index={i}
                  isSelected={state.selectedMood?.id === mood.id}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}

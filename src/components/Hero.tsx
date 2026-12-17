import { motion } from 'framer-motion';
import { ChevronRight, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Hero() {
  const { setView } = useApp();

  return (
    <section className="relative min-h-dvh flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Ambient glowing orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20 animate-pulse-glow pointer-events-none"
        style={{ background: 'var(--mood-accent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full blur-[100px] opacity-15 animate-pulse-glow pointer-events-none"
        style={{ background: 'var(--mood-particle)', animationDelay: '1.5s' }}
        aria-hidden="true"
      />

      {/* Waveform decoration */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-end gap-[3px] opacity-20 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <div
            key={i}
            className="viz-bar animate-wave"
            style={{
              height: `${Math.sin(i * 0.5) * 20 + 25}px`,
              animationDelay: `${i * 0.06}s`,
              animationDuration: `${1.2 + Math.random() * 0.6}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs font-black tracking-[0.4em] uppercase mb-6"
          style={{ color: 'var(--mood-accent)' }}
        >
          YOUR MOOD. YOUR MUSIC.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="heading-xl text-white mb-6"
        >
          EVERY MOOD<br />
          <span className="gradient-text">HAS A SOUNDTRACK.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-lg sm:text-xl text-white/55 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Tell us how you're feeling and we'll create a playlist
          that perfectly matches your moment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => setView('moods')}
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-black tracking-widest uppercase text-black transition-all duration-300 hover:scale-105 active:scale-95"
            style={{ background: `linear-gradient(135deg, var(--mood-accent), var(--mood-particle))` }}
          >
            FIND MY PLAYLIST
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => setView('moods')}
            className="glass flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-black tracking-widest uppercase text-white/80 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 border border-white/10 hover:border-white/20"
          >
            <Compass size={16} />
            EXPLORE MOODS
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-bounce-subtle" />
      </motion.div>
    </section>
  );
}

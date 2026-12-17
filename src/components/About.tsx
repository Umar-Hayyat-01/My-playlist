import { motion } from 'framer-motion';
import { Music2, Heart, Headphones, Code2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function About() {
  const { setView } = useApp();

  const steps = [
    { icon: '🎭', title: 'Choose Your Mood', desc: 'Pick from 10 carefully curated mood categories.' },
    { icon: '🎵', title: 'Get Your Playlist', desc: 'A personalized playlist is instantly generated to match your vibe.' },
    { icon: '✨', title: 'Discover & Save', desc: 'Explore songs, save favorites, and share your mood with the world.' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-dvh pt-20 pb-36 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-3xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div
            className="w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, var(--mood-accent), var(--mood-particle))' }}
          >
            <Music2 size={36} className="text-black" />
          </div>
          <h1 className="heading-lg text-white mb-4">
            MUSIC MEETS
            <br />
            <span className="gradient-text">MOOD.</span>
          </h1>
          <p className="text-white/55 text-lg leading-relaxed max-w-xl mx-auto">
            My Life Playlist is a small experiment built around a simple idea: every moment has a soundtrack.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-8 mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Heart size={18} style={{ color: 'var(--mood-accent)' }} />
            <h2 className="text-xs font-black tracking-[0.3em] uppercase" style={{ color: 'var(--mood-accent)' }}>OUR MISSION</h2>
          </div>
          <p className="text-white/65 leading-relaxed">
            We believe music is one of the most powerful forces in human experience. It can lift you up, help you process hard times, fuel your workouts, and make any road trip feel like an adventure. My Life Playlist was created to make that connection between mood and music more intentional, beautiful, and personal.
          </p>
        </motion.div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-8 mb-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Headphones size={18} style={{ color: 'var(--mood-accent)' }} />
            <h2 className="text-xs font-black tracking-[0.3em] uppercase" style={{ color: 'var(--mood-accent)' }}>HOW IT WORKS</h2>
          </div>
          <div className="flex flex-col gap-6">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: 'var(--mood-accent)20' }}>
                  {step.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">{step.title}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Code2 size={18} style={{ color: 'var(--mood-accent)' }} />
            <h2 className="text-xs font-black tracking-[0.3em] uppercase" style={{ color: 'var(--mood-accent)' }}>BUILT WITH</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Lucide Icons', 'Vite', 'localStorage'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: 'var(--mood-accent)18', color: 'var(--mood-accent)' }}
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-white/35 text-xs mt-4">
            All songs are demo/fictional. No copyrighted music is claimed or streamed.
          </p>
        </motion.div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => setView('moods')}
            className="px-8 py-4 rounded-2xl text-sm font-black tracking-widest uppercase text-black transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, var(--mood-accent), var(--mood-particle))' }}
          >
            FIND MY PLAYLIST →
          </button>
        </div>
      </div>
    </motion.section>
  );
}

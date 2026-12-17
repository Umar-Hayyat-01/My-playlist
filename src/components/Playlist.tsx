import { motion } from 'framer-motion';
import type { Mood } from '../types';
import PlaylistHeader from './PlaylistHeader';
import SongCard from './SongCard';
import QuoteCard from './QuoteCard';
import MoodMeter from './MoodMeter';
import { useApp } from '../context/AppContext';

interface Props {
  mood: Mood;
}

export default function Playlist({ mood }: Props) {
  const { state } = useApp();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-dvh pt-20 pb-36 px-4 sm:px-6 lg:px-10"
    >
      {/* Mood Background Glow */}
      <div
        className="fixed top-0 left-0 right-0 h-96 pointer-events-none z-0 opacity-15"
        style={{
          background: `radial-gradient(ellipse at 50% -20%, var(--mood-accent), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Playlist Header */}
        <PlaylistHeader mood={mood} />

        {/* Songs Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-4 mb-4 px-1"
        >
          <h3 className="text-xs font-black tracking-[0.3em] uppercase text-white/30">#</h3>
          <h3 className="text-xs font-black tracking-[0.3em] uppercase text-white/30 flex-1">TITLE</h3>
          <h3 className="text-xs font-black tracking-[0.3em] uppercase text-white/30 hidden sm:block">TIME</h3>
          <div className="w-20" />
        </motion.div>

        {/* Song List */}
        <div
          className="flex flex-col gap-1 mb-10"
          role="list"
          aria-label={`${mood.playlistName} — ${mood.songs.length} songs`}
        >
          {mood.songs.map((song, i) => (
            <div key={song.id} role="listitem">
              <SongCard
                song={song}
                index={i}
                isActive={state.currentSong?.id === song.id}
              />
            </div>
          ))}
        </div>

        {/* Quote & Mood Meter side by side on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <QuoteCard mood={mood} />
          <MoodMeter mood={mood} />
        </div>

        {/* Change Mood CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center py-8"
        >
          <p className="text-white/30 text-xs tracking-widest uppercase mb-4">
            FEELING SOMETHING ELSE?
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}

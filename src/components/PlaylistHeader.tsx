import { motion } from 'framer-motion';
import { Play, Share2, RefreshCcw, Music2 } from 'lucide-react';
import type { Mood } from '../types';
import { getTotalDuration } from '../data/moods';
import { useApp } from '../context/AppContext';

interface Props {
  mood: Mood;
}

export default function PlaylistHeader({ mood }: Props) {
  const { selectSong, setView, setShareOpen } = useApp();
  const totalDuration = getTotalDuration(mood.songs);

  const handlePlayAll = () => {
    if (mood.songs.length > 0) {
      selectSong(mood.songs[0]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 sm:p-8 mb-6"
    >
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        {/* Playlist Cover Art */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex-shrink-0 w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden mood-glow relative"
          aria-hidden="true"
        >
          <div
            className={`w-full h-full bg-gradient-to-br ${mood.theme.gradient} flex items-center justify-center`}
          >
            <div className="text-5xl">{mood.emoji}</div>
          </div>
          {/* Shine overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"
            aria-hidden="true"
          />
        </motion.div>

        {/* Playlist Info */}
        <div className="flex-1 min-w-0">
          {/* Mood badge */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase"
              style={{ background: `var(--mood-accent)20`, color: 'var(--mood-accent)' }}
            >
              <Music2 size={10} />
              {mood.name}
            </span>
          </div>

          <h2 className="heading-md text-white mb-2 truncate">{mood.playlistName.toUpperCase()}</h2>

          <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-lg">
            {mood.playlistDescription}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-white/35 mb-6">
            <span>{mood.songs.length} Songs</span>
            <span>•</span>
            <span>{totalDuration}</span>
            <span>•</span>
            <span>Demo Mode</span>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePlayAll}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black tracking-widest uppercase text-black transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: `linear-gradient(135deg, var(--mood-accent), var(--mood-particle))` }}
              aria-label="Play all songs in this playlist"
            >
              <Play size={14} fill="currentColor" />
              PLAY ALL
            </button>

            <button
              onClick={() => setShareOpen(true)}
              className="glass flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105"
              aria-label="Share this playlist"
            >
              <Share2 size={14} />
              SHARE
            </button>

            <button
              onClick={() => setView('moods')}
              className="glass flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105"
              aria-label="Change your mood"
            >
              <RefreshCcw size={14} />
              CHANGE MOOD
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

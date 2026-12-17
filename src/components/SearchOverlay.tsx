import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Music2 } from 'lucide-react';
import { moods } from '../data/moods';
import { useApp } from '../context/AppContext';
import type { Song } from '../types';

interface Result {
  song: Song;
  moodName: string;
  moodId: string;
  moodEmoji: string;
}

export default function SearchOverlay() {
  const { state, setSearchOpen, selectSong, selectMood } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setResults([]);
    }
  }, [state.searchOpen]);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    const found: Result[] = [];
    moods.forEach((mood) => {
      mood.songs.forEach((song) => {
        if (
          song.title.toLowerCase().includes(q) ||
          song.artist.toLowerCase().includes(q) ||
          mood.name.toLowerCase().includes(q)
        ) {
          found.push({ song, moodName: mood.name, moodId: mood.id, moodEmoji: mood.emoji });
        }
      });
    });
    setResults(found.slice(0, 12));
  }, [query]);

  const handleSelect = (result: Result) => {
    const mood = moods.find((m) => m.id === result.moodId);
    if (mood) {
      selectMood(mood);
      selectSong(result.song);
    }
    setSearchOpen(false);
  };

  if (!state.searchOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] overlay-backdrop flex flex-col items-center pt-20 px-4"
        onClick={() => setSearchOpen(false)}
        role="dialog"
        aria-modal="true"
        aria-label="Search songs"
      >
        <motion.div
          initial={{ scale: 0.95, y: -20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: -20 }}
          transition={{ type: 'spring', damping: 22, stiffness: 300 }}
          className="w-full max-w-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="glass-strong rounded-2xl flex items-center gap-3 px-5 py-4 mb-4">
            <Search size={18} className="text-white/40 flex-shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search songs, artists, or moods..."
              className="flex-1 bg-transparent text-white placeholder-white/30 text-base outline-none"
              aria-label="Search query"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-white/30 hover:text-white transition-colors"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            <button
              onClick={() => setSearchOpen(false)}
              className="ml-2 text-xs font-semibold tracking-wider uppercase text-white/40 hover:text-white transition-colors"
              aria-label="Close search"
            >
              ESC
            </button>
          </div>

          {/* Results */}
          <AnimatePresence mode="wait">
            {results.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong rounded-2xl overflow-hidden"
              >
                {results.map((r, i) => (
                  <motion.button
                    key={`${r.moodId}-${r.song.id}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => handleSelect(r)}
                    className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-white/05 transition-colors text-left border-b border-white/04 last:border-0"
                    aria-label={`Play ${r.song.title} by ${r.song.artist} from ${r.moodName} playlist`}
                  >
                    <div className="w-10 h-10 rounded-lg flex-shrink-0" style={{ background: r.song.albumArt }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{r.song.title}</p>
                      <p className="text-xs text-white/45 truncate">{r.song.artist}</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold flex-shrink-0"
                      style={{ background: 'var(--mood-accent)18', color: 'var(--mood-accent)' }}>
                      {r.moodEmoji} {r.moodName}
                    </div>
                    <span className="text-xs text-white/30 flex-shrink-0">{r.song.duration}</span>
                  </motion.button>
                ))}
              </motion.div>
            ) : query.trim() ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-strong rounded-2xl p-10 text-center"
              >
                <Music2 size={32} className="mx-auto mb-3 text-white/20" />
                <p className="text-white/40 text-sm">No results for "{query}"</p>
                <p className="text-white/25 text-xs mt-1">Try a different song name, artist, or mood</p>
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-strong rounded-2xl p-8 text-center"
              >
                <p className="text-white/30 text-xs tracking-wider uppercase">
                  Search across {moods.reduce((a, m) => a + m.songs.length, 0)} songs in {moods.length} moods
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

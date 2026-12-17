import { motion } from 'framer-motion';
import { Heart, Play, Trash2, Music2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SongCard from './SongCard';

export default function Favorites() {
  const { state, selectSong, toggleFavorite, setView } = useApp();
  const { favorites } = state;

  const handlePlayAll = () => {
    if (favorites.length > 0) selectSong(favorites[0]);
  };

  const handleClearAll = () => {
    favorites.forEach((f) => toggleFavorite(f));
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-dvh pt-20 pb-36 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, var(--mood-accent)30, var(--mood-accent)10)' }}
          >
            <Heart size={28} style={{ color: 'var(--mood-accent)' }} />
          </div>
          <p className="text-xs font-black tracking-[0.4em] uppercase mb-3" style={{ color: 'var(--mood-accent)' }}>
            COLLECTION
          </p>
          <h2 className="heading-md text-white mb-2">MY FAVORITES</h2>
          <p className="text-white/40 text-sm">
            {favorites.length > 0
              ? `${favorites.length} song${favorites.length !== 1 ? 's' : ''} you love`
              : 'Your favorite songs will appear here'}
          </p>
        </motion.div>

        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-16 text-center"
          >
            <Music2 size={40} className="mx-auto mb-4 text-white/20" />
            <p className="text-white/40 text-sm mb-6">No favorites yet. Start exploring moods and heart the songs you love.</p>
            <button
              onClick={() => setView('moods')}
              className="px-6 py-3 rounded-xl text-xs font-black tracking-widest uppercase text-black transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, var(--mood-accent), var(--mood-particle))' }}
            >
              EXPLORE MOODS
            </button>
          </motion.div>
        ) : (
          <>
            {/* Actions */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={handlePlayAll}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black tracking-widest uppercase text-black transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, var(--mood-accent), var(--mood-particle))' }}
              >
                <Play size={13} fill="currentColor" />
                PLAY ALL
              </button>
              <button
                onClick={handleClearAll}
                className="glass flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase text-white/40 hover:text-red-400 border border-white/08 transition-all"
              >
                <Trash2 size={13} />
                Clear All
              </button>
            </div>

            <div className="flex flex-col gap-1" role="list" aria-label="Favorite songs">
              {favorites.map((song, i) => (
                <div key={song.id} role="listitem">
                  <SongCard
                    song={song}
                    index={i}
                    isActive={state.currentSong?.id === song.id}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </motion.section>
  );
}

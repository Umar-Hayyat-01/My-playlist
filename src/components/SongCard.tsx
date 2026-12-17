import { motion } from 'framer-motion';
import { Play, Heart, Clock } from 'lucide-react';
import type { Song } from '../types';
import { useApp } from '../context/AppContext';

interface Props {
  song: Song;
  index: number;
  isActive?: boolean;
}

export default function SongCard({ song, index, isActive }: Props) {
  const { selectSong, toggleFavorite, isFavorite } = useApp();
  const fav = isFavorite(song.id);

  const handlePlay = () => {
    selectSong(song);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className={`song-card group flex items-center gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300 cursor-pointer ${
        isActive ? 'glass-strong' : 'hover:glass'
      }`}
      style={
        isActive
          ? { border: `1px solid var(--mood-accent)40`, boxShadow: '0 0 20px var(--mood-glow)' }
          : { border: '1px solid transparent' }
      }
      onClick={handlePlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePlay(); } }}
      aria-label={`Play ${song.title} by ${song.artist}`}
      aria-pressed={isActive}
    >
      {/* Track number / playing indicator */}
      <div className="w-8 text-center flex-shrink-0">
        {isActive ? (
          <div className="flex items-end justify-center gap-px h-4">
            {[1, 2, 3].map((b) => (
              <div
                key={b}
                className="w-0.5 rounded-full animate-wave"
                style={{
                  height: `${10 + b * 4}px`,
                  background: 'var(--mood-accent)',
                  animationDelay: `${b * 0.15}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <>
            <span className="text-xs text-white/30 group-hover:hidden">{index + 1}</span>
            <span className="text-white/70 hidden group-hover:flex justify-center">
              <Play size={13} fill="currentColor" />
            </span>
          </>
        )}
      </div>

      {/* Album Art */}
      <div className="album-art w-11 h-11 flex-shrink-0 relative overflow-hidden rounded-lg group-hover:scale-105 transition-transform duration-300">
        <div className="w-full h-full" style={{ background: song.albumArt }} />
        {/* Overlay play icon */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play size={14} fill="white" className="text-white" />
        </div>
      </div>

      {/* Title & Artist */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold truncate transition-colors duration-200 ${
            isActive ? '' : 'text-white/90 group-hover:text-white'
          }`}
          style={isActive ? { color: 'var(--mood-accent)' } : {}}
        >
          {song.title}
        </p>
        <p className="text-xs text-white/40 truncate mt-0.5 group-hover:text-white/60 transition-colors">
          {song.artist}
        </p>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Duration */}
        <div className="hidden sm:flex items-center gap-1 text-white/30 text-xs">
          <Clock size={11} />
          {song.duration}
        </div>

        {/* Favorite */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(song); }}
          className={`p-1.5 rounded-lg transition-all duration-200 ${
            fav
              ? 'text-red-400 hover:text-red-300 scale-110'
              : 'text-white/20 hover:text-white/60 opacity-0 group-hover:opacity-100'
          }`}
          aria-label={fav ? `Remove ${song.title} from favorites` : `Add ${song.title} to favorites`}
          aria-pressed={fav}
        >
          <Heart size={14} fill={fav ? 'currentColor' : 'none'} />
        </button>

        {/* Play button (visible on hover) */}
        <button
          onClick={(e) => { e.stopPropagation(); handlePlay(); }}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-all duration-200 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
          style={{ background: `var(--mood-accent)` }}
          aria-label={`Play ${song.title}`}
        >
          <Play size={12} fill="currentColor" />
        </button>
      </div>
    </motion.div>
  );
}

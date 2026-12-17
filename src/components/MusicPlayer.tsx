import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useYouTubePlayer } from '../hooks/useYouTubePlayer';
import Visualizer from './Visualizer';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function MusicPlayer() {
  const { state, selectSong, toggleFavorite, isFavorite, setVolume } = useApp();
  const { currentSong, selectedMood } = state;

  const [volume, setVolumeLocal] = useState(state.volume);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const {
    state: ytState,
    play,
    pause,
    seek,
    setVolume: setPlayerVolume,
  } = useYouTubePlayer(playerContainerRef, currentSong?.youtubeId);

  const { isPlaying, currentTime, duration: ytDuration } = ytState;
  // Fall back to the catalog duration until the real video reports one.
  const duration = ytDuration || currentSong?.durationSec || 0;

  const fav = currentSong ? isFavorite(currentSong.id) : false;

  // Autoplay each newly selected song.
  useEffect(() => {
    if (currentSong) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSong?.id]);

  // Keep the player volume in sync with the app-level volume setting.
  useEffect(() => {
    setPlayerVolume(muted ? 0 : volume);
  }, [volume, muted, setPlayerVolume]);

  const handleNext = useCallback(() => {
    if (!selectedMood || !currentSong) return;
    const songs = selectedMood.songs;
    const idx = songs.findIndex((s) => s.id === currentSong.id);
    const next = songs[(idx + 1) % songs.length];
    selectSong(next);
  }, [selectedMood, currentSong, selectSong]);

  const handlePrev = useCallback(() => {
    if (!selectedMood || !currentSong) return;
    const songs = selectedMood.songs;
    const idx = songs.findIndex((s) => s.id === currentSong.id);
    const prev = songs[(idx - 1 + songs.length) % songs.length];
    selectSong(prev);
  }, [selectedMood, currentSong, selectSong]);

  // Auto-advance when a track ends.
  useEffect(() => {
    if (!isPlaying && currentTime > 0 && duration > 0 && currentTime >= duration - 0.5) {
      handleNext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentTime, duration]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(Number(e.target.value));
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolumeLocal(v);
    setVolume(v);
    setMuted(v === 0);
  };

  const toggleMute = () => {
    setMuted((m) => !m);
    setVolumeLocal((v) => (v === 0 ? 0.8 : 0));
  };

  if (!currentSong) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="music-player"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 22, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-50 glass-strong border-t border-white/08"
        role="region"
        aria-label="Music player"
      >
        {/* Glow strip */}
        <div
          className="h-px w-full"
          style={{ background: `linear-gradient(to right, transparent, var(--mood-accent), transparent)` }}
          aria-hidden="true"
        />

        {/* Progress bar (full width) */}
        <div className="px-0">
          <input
            type="range"
            className="progress-bar w-full"
            min={0}
            max={duration}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek position"
            aria-valuenow={currentTime}
            aria-valuemin={0}
            aria-valuemax={duration}
          />
        </div>

        {/* Player body */}
        <div className="px-4 sm:px-6 py-3 flex items-center gap-4 max-w-7xl mx-auto">
          {/* Album art + info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div
              className="w-11 h-11 rounded-xl flex-shrink-0 overflow-hidden relative"
              style={{ background: currentSong.albumArt }}
              aria-hidden="true"
            >
              {/* Real YouTube player (small but visible, per YouTube's embed terms) */}
              <div ref={playerContainerRef} className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">{currentSong.title}</p>
              <p className="text-xs text-white/45 truncate">{currentSong.artist}</p>
            </div>
            <button
              onClick={() => currentSong && toggleFavorite(currentSong)}
              className={`p-1.5 rounded-lg transition-all ${fav ? 'text-red-400' : 'text-white/30 hover:text-white/60'}`}
              aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={fav}
            >
              <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handlePrev}
              className="p-2 text-white/50 hover:text-white transition-colors"
              aria-label="Previous song"
            >
              <SkipBack size={18} />
            </button>

            <button
              onClick={() => (isPlaying ? pause() : play())}
              className="w-10 h-10 rounded-full flex items-center justify-center text-black transition-all hover:scale-110 active:scale-95"
              style={{ background: `linear-gradient(135deg, var(--mood-accent), var(--mood-particle))` }}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              aria-pressed={isPlaying}
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>

            <button
              onClick={handleNext}
              className="p-2 text-white/50 hover:text-white transition-colors"
              aria-label="Next song"
            >
              <SkipForward size={18} />
            </button>
          </div>

          {/* Time + Volume + Visualizer */}
          <div className="hidden sm:flex items-center gap-4 flex-1 justify-end">
            {/* Visualizer */}
            <div className="hidden md:block h-6">
              <Visualizer isPlaying={isPlaying} barCount={12} />
            </div>

            {/* Time */}
            <span className="text-xs text-white/35 tabular-nums whitespace-nowrap">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            {/* Volume */}
            <div className="flex items-center gap-2">
              <button onClick={toggleMute} className="text-white/40 hover:text-white transition-colors" aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input
                type="range"
                className="progress-bar w-20"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={handleVolume}
                aria-label="Volume"
              />
            </div>
          </div>

          {/* Mobile expand toggle */}
          <button
            onClick={() => setExpanded((e) => !e)}
            className="sm:hidden p-2 text-white/30 hover:text-white transition-colors"
            aria-label={expanded ? 'Collapse player' : 'Expand player'}
            aria-expanded={expanded}
          >
            {expanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
        </div>

        {/* Mobile expanded controls */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="sm:hidden px-4 pb-4 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/35">{formatTime(currentTime)}</span>
                <Visualizer isPlaying={isPlaying} barCount={12} />
                <span className="text-xs text-white/35">{formatTime(duration)}</span>
              </div>
              <div className="flex items-center gap-3">
                <VolumeX size={14} className="text-white/40" />
                <input
                  type="range"
                  className="progress-bar flex-1"
                  min={0}
                  max={1}
                  step={0.01}
                  value={muted ? 0 : volume}
                  onChange={handleVolume}
                  aria-label="Volume"
                />
                <Volume2 size={14} className="text-white/40" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

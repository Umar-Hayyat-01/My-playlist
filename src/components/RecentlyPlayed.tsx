import { motion } from 'framer-motion';
import { Clock, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getMoodById } from '../data/moods';

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(diff / 3600000);
  const day = Math.floor(diff / 86400000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  return `${day}d ago`;
}

export default function RecentlyPlayed() {
  const { state, selectMood } = useApp();
  const { recentlyPlayed } = state;

  if (recentlyPlayed.length === 0) return null;

  return (
    <section className="px-4 sm:px-6 lg:px-10 py-8" aria-label="Recently played playlists">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xs font-black tracking-[0.35em] uppercase mb-5" style={{ color: 'var(--mood-accent)' }}>
          RECENTLY PLAYED
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {recentlyPlayed.map((item, i) => {
            const mood = getMoodById(item.moodId);
            return (
              <motion.button
                key={`${item.moodId}-${item.playedAt}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => mood && selectMood(mood)}
                className="glass group flex items-center gap-3 p-3 rounded-xl text-left hover:bg-white/06 border border-white/05 hover:border-white/10 transition-all"
                aria-label={`Resume ${item.playlistName} — ${item.moodName} playlist`}
              >
                {/* Cover */}
                <div
                  className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center text-xl"
                  style={{
                    background: mood ? `linear-gradient(135deg, ${mood.theme.accentColor}30, ${mood.theme.accentColor}10)` : 'rgba(255,255,255,0.05)',
                  }}
                >
                  {item.moodEmoji}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white/90 truncate group-hover:text-white">{item.playlistName}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Clock size={10} className="text-white/30" />
                    <span className="text-[11px] text-white/35">{timeAgo(item.playedAt)}</span>
                  </div>
                </div>

                {/* Play */}
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  style={{ background: 'var(--mood-accent)' }}>
                  <Play size={10} fill="currentColor" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

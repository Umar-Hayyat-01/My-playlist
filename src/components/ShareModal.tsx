import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share2, Copy, Check, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ShareModal() {
  const { state, setShareOpen } = useApp();
  const { selectedMood, shareOpen } = state;
  const [copied, setCopied] = useState(false);

  if (!shareOpen || !selectedMood) return null;

  const shareText = `🎵 ${selectedMood.emoji} ${selectedMood.playlistName} — ${selectedMood.name} playlist on My Life Playlist. Every mood has a soundtrack.`;
  const shareUrl = window.location.href;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: `${selectedMood.playlistName} — My Life Playlist`, text: shareText, url: shareUrl }).catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] overlay-backdrop flex items-center justify-center px-4"
        onClick={() => setShareOpen(false)}
        role="dialog"
        aria-modal="true"
        aria-label="Share your playlist"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 22, stiffness: 300 }}
          className="glass-strong rounded-3xl p-6 w-full max-w-sm"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-black tracking-widest uppercase" style={{ color: 'var(--mood-accent)' }}>
              SHARE YOUR MOOD
            </h2>
            <button
              onClick={() => setShareOpen(false)}
              className="p-2 text-white/40 hover:text-white rounded-lg transition-colors"
              aria-label="Close share dialog"
            >
              <X size={16} />
            </button>
          </div>

          {/* Share Preview Card */}
          <div
            className="rounded-2xl p-6 text-center mb-6 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${selectedMood.theme.accentColor}20, ${selectedMood.theme.accentColor}08)`,
              border: `1px solid ${selectedMood.theme.accentColor}30`,
            }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{ background: `radial-gradient(circle at 50% 120%, var(--mood-accent), transparent)` }}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <p className="text-xs font-black tracking-widest uppercase text-white/40 mb-3">MY LIFE PLAYLIST</p>
              <div className="text-3xl mb-3">{selectedMood.emoji}</div>
              <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--mood-accent)' }}>
                {selectedMood.name}
              </p>
              <p className="text-lg font-black text-white mb-3">{selectedMood.playlistName}</p>
              <p className="text-xs text-white/40 italic">Every mood has a soundtrack.</p>
            </div>
          </div>

          {/* Share actions */}
          <div className="flex flex-col gap-3">
            {/* Native share (mobile) */}
            {typeof navigator.share === 'function' && (
              <button
                onClick={handleNativeShare}
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-black transition-all hover:scale-105"
                style={{ background: `linear-gradient(135deg, var(--mood-accent), var(--mood-particle))` }}
              >
                <Share2 size={15} />
                Share
              </button>
            )}

            {/* Copy link */}
            <button
              onClick={handleCopy}
              className="glass flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all"
            >
              {copied ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-white/60 hover:text-white border border-white/08 hover:border-white/15 transition-all"
                aria-label="Share on Twitter"
              >
                <ExternalLink size={14} />
                Twitter
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-white/60 hover:text-white border border-white/08 hover:border-white/15 transition-all"
                aria-label="Share on Facebook"
              >
                <ExternalLink size={14} />
                Facebook
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

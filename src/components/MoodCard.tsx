import { motion } from 'framer-motion';
import type { Mood } from '../types';

interface Props {
  mood: Mood;
  onSelect: (mood: Mood) => void;
  index: number;
  isSelected?: boolean;
}

export default function MoodCard({ mood, onSelect, index, isSelected }: Props) {
  const { gradient, accentColor, glowColor } = mood.theme;

  return (
    <motion.button
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(mood)}
      className="relative overflow-hidden rounded-2xl p-6 text-left focus-visible:outline-2 transition-all duration-300 group w-full"
      style={{
        background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}08)`,
        border: `1px solid ${accentColor}30`,
        boxShadow: isSelected ? `0 0 30px ${glowColor}` : 'none',
      }}
      aria-label={`Select ${mood.name} mood`}
      aria-pressed={isSelected}
    >
      {/* Background gradient glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 120%, ${accentColor}20 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Animated gradient border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${accentColor}00, ${accentColor}20, ${accentColor}00)`,
          backgroundSize: '200% 200%',
        }}
        aria-hidden="true"
      />

      {/* Selected indicator */}
      {isSelected && (
        <motion.div
          layoutId="selected-indicator"
          className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full"
          style={{ background: accentColor }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <div className="relative z-10">
        {/* Emoji */}
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${accentColor}20` }}
        >
          {mood.emoji}
        </div>

        {/* Name */}
        <h3
          className="text-sm font-black tracking-widest uppercase mb-2"
          style={{ color: accentColor }}
        >
          {mood.name}
        </h3>

        {/* Description */}
        <p className="text-white/55 text-xs leading-relaxed line-clamp-2 group-hover:text-white/75 transition-colors">
          {mood.description}
        </p>

        {/* Song count preview */}
        <div className="mt-4 flex items-center gap-2">
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider"
            style={{ background: `${accentColor}20`, color: accentColor }}
          >
            {mood.songs.length} songs
          </div>
        </div>

        {/* Gradient mini-bar */}
        <div
          className={`mt-3 h-0.5 rounded-full bg-gradient-to-r ${gradient} opacity-50 group-hover:opacity-100 transition-opacity`}
          aria-hidden="true"
        />
      </div>
    </motion.button>
  );
}

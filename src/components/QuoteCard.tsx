import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { Mood } from '../types';

interface Props {
  mood: Mood;
}

export default function QuoteCard({ mood }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className="relative glass rounded-2xl p-8 sm:p-12 text-center overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, var(--mood-accent), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Emoji */}
      <div className="text-4xl mb-6">{mood.emoji}</div>

      {/* Mood label */}
      <p
        className="text-xs font-black tracking-[0.4em] uppercase mb-6"
        style={{ color: 'var(--mood-accent)' }}
      >
        {mood.name}
      </p>

      {/* Quote mark */}
      <Quote
        size={32}
        className="mx-auto mb-4 opacity-20"
        style={{ color: 'var(--mood-accent)' }}
        aria-hidden="true"
      />

      {/* Quote text */}
      <blockquote
        className="text-xl sm:text-2xl font-bold italic text-white/80 leading-relaxed max-w-2xl mx-auto"
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      >
        "{mood.quote}"
      </blockquote>

      {/* Decorative line */}
      <div
        className="mt-8 mx-auto w-16 h-px"
        style={{ background: `linear-gradient(to right, transparent, var(--mood-accent), transparent)` }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Mood } from '../types';

interface Props {
  mood: Mood;
}

const labels: { key: keyof Mood['energy']; label: string }[] = [
  { key: 'energy', label: 'Energy' },
  { key: 'calm', label: 'Calm' },
  { key: 'emotion', label: 'Emotion' },
  { key: 'adventure', label: 'Adventure' },
];

export default function MoodMeter({ mood }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="text-xs font-black tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--mood-accent)' }}>
        MOOD PROFILE
      </h3>

      <div className="flex flex-col gap-5">
        {labels.map(({ key, label }, i) => {
          const value = mood.energy[key];
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">{label}</span>
                <span className="text-xs font-black" style={{ color: 'var(--mood-accent)' }}>
                  {value}%
                </span>
              </div>
              <div className="h-2 bg-white/08 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full meter-fill"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${value}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] }}
                  aria-valuenow={value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  role="progressbar"
                  aria-label={`${label}: ${value}%`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

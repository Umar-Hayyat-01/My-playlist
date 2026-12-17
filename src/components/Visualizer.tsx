interface Props {
  isPlaying: boolean;
  barCount?: number;
}

export default function Visualizer({ isPlaying, barCount = 18 }: Props) {
  const heights = [30, 60, 80, 45, 95, 70, 55, 85, 40, 75, 65, 50, 90, 35, 78, 48, 88, 62];

  return (
    <div
      className="flex items-end gap-[2px]"
      aria-label={isPlaying ? 'Music visualizer — playing' : 'Music visualizer — paused'}
      role="img"
    >
      {Array.from({ length: barCount }, (_, i) => (
        <div
          key={i}
          className="viz-bar"
          style={{
            height: `${heights[i % heights.length]}%`,
            maxHeight: '24px',
            minHeight: '4px',
            animation: isPlaying ? `wave ${0.8 + (i % 4) * 0.2}s ease-in-out infinite` : 'none',
            animationDelay: `${i * 0.05}s`,
            opacity: isPlaying ? 1 : 0.3,
            transform: isPlaying ? 'none' : 'scaleY(0.3)',
            transition: 'transform 0.3s ease, opacity 0.3s ease',
          }}
        />
      ))}
    </div>
  );
}

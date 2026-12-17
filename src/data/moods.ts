import type { Mood } from '../types';

const albumArtGradients = {
  sunny: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  golden: 'linear-gradient(135deg, #ffd200 0%, #f7971e 100%)',
  sky: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  night: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
  ember: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
  ocean: 'linear-gradient(135deg, #1CB5E0 0%, #000851 100%)',
  forest: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
  lavender: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  steel: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
  crimson: 'linear-gradient(135deg, #6a3093 0%, #a044ff 100%)',
  rose: 'linear-gradient(135deg, #f953c6 0%, #b91d73 100%)',
  mint: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  coral: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  indigo: 'linear-gradient(135deg, #4776e6 0%, #8e54e9 100%)',
  aurora: 'linear-gradient(135deg, #00cdac 0%, #8ddad5 100%)',
  dusk: 'linear-gradient(135deg, #fd746c 0%, #ff9068 100%)',
  cosmos: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
  electric: 'linear-gradient(135deg, #7f00ff 0%, #e100ff 100%)',
  sage: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',
  cafe: 'linear-gradient(135deg, #4b1248 0%, #f10711 100%)',
};

export const moods: Mood[] = [
  // ─────────────── HAPPY ───────────────
  {
    id: 'happy',
    name: 'HAPPY',
    emoji: '😊',
    description: 'Sun-soaked vibes for your brightest days',
    playlistName: 'Golden Days',
    playlistDescription: 'For the mornings that feel like the beginning of something good.',
    theme: {
      gradient: 'from-amber-400 via-orange-400 to-yellow-300',
      accentColor: '#f59e0b',
      bgFrom: '#1a0a00',
      bgTo: '#2d1500',
      particleColor: '#fbbf24',
      glowColor: 'rgba(245,158,11,0.3)',
      cardGlow: '0 0 30px rgba(245,158,11,0.25)',
    },
    quote: 'Good days deserve great music.',
    energy: { energy: 85, calm: 55, emotion: 70, adventure: 65 },
    songs: [
      { id: 'h1', title: 'Summersong 2018', artist: 'Elektronomia', duration: '3:38', durationSec: 218, albumArt: albumArtGradients.golden, mood: 'happy', youtubeId: 'HoCw_gaCHXE' },
      { id: 'h2', title: 'Lush', artist: 'Au5 & Last Heroes (feat. Holly Drummond)', duration: '3:41', durationSec: 221, albumArt: albumArtGradients.sunny, mood: 'happy', youtubeId: '0FWsl37Mcak' },
    ],
  },

  // ─────────────── HEARTBROKEN ───────────────
  {
    id: 'heartbroken',
    name: 'HEARTBROKEN',
    emoji: '💔',
    description: 'For the feelings that words never quite capture',
    playlistName: 'Empty Rooms',
    playlistDescription: 'Some songs say what we never could.',
    theme: {
      gradient: 'from-purple-900 via-blue-900 to-indigo-900',
      accentColor: '#7c3aed',
      bgFrom: '#05021a',
      bgTo: '#0d0220',
      particleColor: '#8b5cf6',
      glowColor: 'rgba(124,58,237,0.3)',
      cardGlow: '0 0 30px rgba(124,58,237,0.25)',
    },
    quote: 'Some songs say what we never could.',
    energy: { energy: 25, calm: 40, emotion: 95, adventure: 15 },
    songs: [
      { id: 'hb1', title: 'Mortals', artist: 'Warriyo (feat. Laura Brehm)', duration: '3:44', durationSec: 224, albumArt: albumArtGradients.indigo, mood: 'heartbroken', youtubeId: 'yJg-Y5byMMw' },
      { id: 'hb2', title: 'Hate You', artist: 'Poylow & BAUWZ (feat. Nito-Onna)', duration: '3:12', durationSec: 192, albumArt: albumArtGradients.steel, mood: 'heartbroken', youtubeId: 'tb0DXZaS1iU' },
    ],
  },

  // ─────────────── LATE NIGHT ───────────────
  {
    id: 'latenight',
    name: 'LATE NIGHT',
    emoji: '🌙',
    description: 'For thoughts that get louder after midnight',
    playlistName: 'Midnight Thoughts',
    playlistDescription: 'For the thoughts that only appear when the world goes quiet.',
    theme: {
      gradient: 'from-slate-900 via-blue-950 to-black',
      accentColor: '#38bdf8',
      bgFrom: '#010409',
      bgTo: '#0a0f1e',
      particleColor: '#7dd3fc',
      glowColor: 'rgba(56,189,248,0.25)',
      cardGlow: '0 0 30px rgba(56,189,248,0.2)',
    },
    quote: 'Some thoughts only make sense after midnight.',
    energy: { energy: 40, calm: 70, emotion: 80, adventure: 30 },
    songs: [
      { id: 'ln1', title: 'Fearless', artist: 'TULE', duration: '3:26', durationSec: 206, albumArt: albumArtGradients.cosmos, mood: 'latenight', youtubeId: '9rujCfYXhQc' },
      { id: 'ln2', title: 'Moonstruck', artist: 'Axollo', duration: '3:33', durationSec: 213, albumArt: albumArtGradients.night, mood: 'latenight', youtubeId: 'mf9UlOVMXLE' },
      { id: 'ln3', title: 'Fearless pt. II', artist: 'TULE (feat. Chris Linton)', duration: '3:30', durationSec: 210, albumArt: albumArtGradients.steel, mood: 'latenight', youtubeId: 'S19UcWdOA-I' },
    ],
  },

  // ─────────────── GYM ───────────────
  {
    id: 'gym',
    name: 'GYM',
    emoji: '🔥',
    description: 'Maximum power for your hardest sessions',
    playlistName: 'No Limits',
    playlistDescription: 'Push past every wall. This is where you level up.',
    theme: {
      gradient: 'from-red-600 via-orange-500 to-red-800',
      accentColor: '#ef4444',
      bgFrom: '#1a0000',
      bgTo: '#2d0a00',
      particleColor: '#f87171',
      glowColor: 'rgba(239,68,68,0.35)',
      cardGlow: '0 0 30px rgba(239,68,68,0.3)',
    },
    quote: 'Limits exist only in the mind.',
    energy: { energy: 98, calm: 10, emotion: 60, adventure: 80 },
    songs: [
      { id: 'g1', title: "Hit 'Em", artist: 'Desembra', duration: '3:02', durationSec: 182, albumArt: albumArtGradients.ember, mood: 'gym', youtubeId: 'paGOde3BO1Q' },
      { id: 'g2', title: 'Rewind', artist: 'More Plastic', duration: '3:15', durationSec: 195, albumArt: albumArtGradients.electric, mood: 'gym', youtubeId: 'KVbrHTRxgsk' },
    ],
  },

  // ─────────────── TRAVEL ───────────────
  {
    id: 'travel',
    name: 'TRAVEL',
    emoji: '✈️',
    description: 'Soundtracks for chasing the horizon',
    playlistName: 'Open Roads',
    playlistDescription: 'Every great journey deserves a great soundtrack.',
    theme: {
      gradient: 'from-cyan-500 via-sky-400 to-blue-600',
      accentColor: '#06b6d4',
      bgFrom: '#00060f',
      bgTo: '#001629',
      particleColor: '#67e8f9',
      glowColor: 'rgba(6,182,212,0.3)',
      cardGlow: '0 0 30px rgba(6,182,212,0.25)',
    },
    quote: 'Collect moments, not miles.',
    energy: { energy: 75, calm: 60, emotion: 65, adventure: 95 },
    songs: [
      { id: 't1', title: 'Jungle', artist: 'Rogers & Dean', duration: '3:29', durationSec: 209, albumArt: albumArtGradients.sky, mood: 'travel', youtubeId: 'QnL5P0tFkwM' },
      { id: 't2', title: 'Superhero', artist: 'Unknown Brain (feat. Chris Linton)', duration: '3:15', durationSec: 195, albumArt: albumArtGradients.ocean, mood: 'travel', youtubeId: 'LHvYrn3FAgI' },
    ],
  },

  // ─────────────── STUDY ───────────────
  {
    id: 'study',
    name: 'STUDY',
    emoji: '📚',
    description: 'Deep focus for your best work',
    playlistName: 'Quiet Hours',
    playlistDescription: 'When the world can wait — and your mind can fly.',
    theme: {
      gradient: 'from-emerald-900 via-teal-900 to-green-950',
      accentColor: '#10b981',
      bgFrom: '#00100a',
      bgTo: '#001a10',
      particleColor: '#6ee7b7',
      glowColor: 'rgba(16,185,129,0.25)',
      cardGlow: '0 0 30px rgba(16,185,129,0.2)',
    },
    quote: 'The mind is sharpest when the world is quiet.',
    energy: { energy: 45, calm: 88, emotion: 35, adventure: 25 },
    songs: [
      { id: 's1', title: 'Home', artist: 'Mo Falk & OVSKY', duration: '3:20', durationSec: 200, albumArt: albumArtGradients.forest, mood: 'study', youtubeId: '0DXI_ooetEo' },
    ],
  },

  // ─────────────── CHILL ───────────────
  {
    id: 'chill',
    name: 'CHILL',
    emoji: '☕',
    description: 'Slow down. Breathe. Let it be.',
    playlistName: 'Sunday Slow',
    playlistDescription: 'Not everything needs to be rushed.',
    theme: {
      gradient: 'from-violet-900 via-purple-900 to-indigo-950',
      accentColor: '#8b5cf6',
      bgFrom: '#0a0014',
      bgTo: '#110020',
      particleColor: '#c4b5fd',
      glowColor: 'rgba(139,92,246,0.25)',
      cardGlow: '0 0 30px rgba(139,92,246,0.2)',
    },
    quote: 'Not every hour needs to be productive.',
    energy: { energy: 35, calm: 90, emotion: 50, adventure: 20 },
    songs: [
      { id: 'c1', title: 'Higher', artist: 'Hoober (feat. Vanessa Campagna)', duration: '3:05', durationSec: 185, albumArt: albumArtGradients.lavender, mood: 'chill', youtubeId: 'RBPuDWzZUiA' },
    ],
  },

  // ─────────────── ROMANTIC ───────────────
  {
    id: 'romantic',
    name: 'ROMANTIC',
    emoji: '❤️',
    description: 'Music that feels like being in love',
    playlistName: 'Just The Two',
    playlistDescription: 'For the moments that deserve a perfect song.',
    theme: {
      gradient: 'from-pink-900 via-rose-900 to-fuchsia-950',
      accentColor: '#f43f5e',
      bgFrom: '#1a0010',
      bgTo: '#200015',
      particleColor: '#fb7185',
      glowColor: 'rgba(244,63,94,0.3)',
      cardGlow: '0 0 30px rgba(244,63,94,0.25)',
    },
    quote: 'Love sounds different when it\'s real.',
    energy: { energy: 55, calm: 65, emotion: 92, adventure: 40 },
    songs: [
      { id: 'r1', title: 'Dancing On the Moon', artist: 'Unknown Brain (feat. Luke Burr)', duration: '2:53', durationSec: 173, albumArt: albumArtGradients.rose, mood: 'romantic', youtubeId: '9EHXqi0ez54' },
    ],
  },

  // ─────────────── PEACEFUL ───────────────
  {
    id: 'peaceful',
    name: 'PEACEFUL',
    emoji: '😌',
    description: 'Stillness for your most serene moments',
    playlistName: 'Still Waters',
    playlistDescription: 'Everything is going to be okay.',
    theme: {
      gradient: 'from-teal-900 via-cyan-950 to-slate-900',
      accentColor: '#2dd4bf',
      bgFrom: '#001010',
      bgTo: '#001a1a',
      particleColor: '#99f6e4',
      glowColor: 'rgba(45,212,191,0.25)',
      cardGlow: '0 0 30px rgba(45,212,191,0.2)',
    },
    quote: 'Peace is not the absence of noise — it\'s the presence of stillness.',
    energy: { energy: 20, calm: 95, emotion: 55, adventure: 15 },
    songs: [
      { id: 'p1', title: 'Symphony', artist: 'Arc North (feat. Donna Tella)', duration: '3:15', durationSec: 195, albumArt: albumArtGradients.aurora, mood: 'peaceful', youtubeId: 'E6HlSLZVR1g' },
    ],
  },

  // ─────────────── ENERGETIC ───────────────
  {
    id: 'energetic',
    name: 'ENERGETIC',
    emoji: '⚡',
    description: 'Pure electricity for your most alive moments',
    playlistName: 'Electric Rush',
    playlistDescription: 'When you\'re fully alive and ready for anything.',
    theme: {
      gradient: 'from-yellow-400 via-lime-400 to-green-500',
      accentColor: '#84cc16',
      bgFrom: '#050f00',
      bgTo: '#0a1800',
      particleColor: '#bef264',
      glowColor: 'rgba(132,204,22,0.3)',
      cardGlow: '0 0 30px rgba(132,204,22,0.25)',
    },
    quote: 'You were made for this moment.',
    energy: { energy: 95, calm: 15, emotion: 70, adventure: 88 },
    songs: [
      { id: 'e1', title: 'The Floor Is Lava', artist: 'NIVIRO', duration: '3:07', durationSec: 187, albumArt: albumArtGradients.electric, mood: 'energetic', youtubeId: 'iv7ZJecuu_o' },
    ],
  },
];

export const getMoodById = (id: string): Mood | undefined =>
  moods.find((m) => m.id === id);

export const getTotalDuration = (songs: Mood['songs']): string => {
  const totalSec = songs.reduce((acc, s) => acc + s.durationSec, 0);
  const m = Math.floor(totalSec / 60);
  return `${m} min`;
};

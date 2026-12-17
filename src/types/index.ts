export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string; // "3:42"
  durationSec: number;
  albumArt: string; // gradient CSS string
  mood: string;
  youtubeId: string; // real, verified YouTube video ID (NCS-licensed track)
}

export interface MoodEnergy {
  energy: number;    // 0-100
  calm: number;
  emotion: number;
  adventure: number;
}

export interface MoodTheme {
  gradient: string;       // tailwind gradient class string
  accentColor: string;    // hex
  bgFrom: string;         // hex dark background from
  bgTo: string;           // hex dark background to
  particleColor: string;  // hex
  glowColor: string;      // rgba for glow effects
  cardGlow: string;       // box-shadow glow
}

export interface Mood {
  id: string;
  name: string;
  emoji: string;
  description: string;
  theme: MoodTheme;
  quote: string;
  quoteAuthor?: string;
  energy: MoodEnergy;
  songs: Song[];
  playlistName: string;
  playlistDescription: string;
}

export interface FavoriteSong extends Song {
  addedAt: number;
}

export interface RecentPlaylist {
  moodId: string;
  moodName: string;
  moodEmoji: string;
  playlistName: string;
  playedAt: number;
}

export type ThemeMode = 'dark' | 'light';

export interface AppState {
  selectedMood: Mood | null;
  currentSong: Song | null;
  isPlaying: boolean;
  favorites: FavoriteSong[];
  recentlyPlayed: RecentPlaylist[];
  theme: ThemeMode;
  volume: number;
  view: 'home' | 'moods' | 'playlist' | 'favorites' | 'about';
  searchOpen: boolean;
  shareOpen: boolean;
}

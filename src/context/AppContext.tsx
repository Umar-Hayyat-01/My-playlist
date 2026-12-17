import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { Mood, Song, FavoriteSong, RecentPlaylist, ThemeMode } from '../types';

interface AppState {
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

type Action =
  | { type: 'SET_MOOD'; payload: Mood | null }
  | { type: 'SET_SONG'; payload: Song | null }
  | { type: 'SET_PLAYING'; payload: boolean }
  | { type: 'TOGGLE_FAVORITE'; payload: Song }
  | { type: 'ADD_RECENT'; payload: RecentPlaylist }
  | { type: 'SET_THEME'; payload: ThemeMode }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_VIEW'; payload: AppState['view'] }
  | { type: 'SET_SEARCH'; payload: boolean }
  | { type: 'SET_SHARE'; payload: boolean };

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

const initialState: AppState = {
  selectedMood: null,
  currentSong: null,
  isPlaying: false,
  favorites: loadFromStorage('mlp_favorites', []),
  recentlyPlayed: loadFromStorage('mlp_recent', []),
  theme: loadFromStorage('mlp_theme', 'dark'),
  volume: loadFromStorage('mlp_volume', 0.8),
  view: 'home',
  searchOpen: false,
  shareOpen: false,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_MOOD':
      return { ...state, selectedMood: action.payload, isPlaying: false, currentSong: null };
    case 'SET_SONG':
      return { ...state, currentSong: action.payload };
    case 'SET_PLAYING':
      return { ...state, isPlaying: action.payload };
    case 'TOGGLE_FAVORITE': {
      const song = action.payload;
      const exists = state.favorites.find((f) => f.id === song.id);
      const next = exists
        ? state.favorites.filter((f) => f.id !== song.id)
        : [...state.favorites, { ...song, addedAt: Date.now() }];
      return { ...state, favorites: next };
    }
    case 'ADD_RECENT': {
      const filtered = state.recentlyPlayed.filter(
        (r) => r.moodId !== action.payload.moodId
      );
      return {
        ...state,
        recentlyPlayed: [action.payload, ...filtered].slice(0, 8),
      };
    }
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    case 'SET_VIEW':
      return { ...state, view: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchOpen: action.payload };
    case 'SET_SHARE':
      return { ...state, shareOpen: action.payload };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  selectMood: (mood: Mood | null) => void;
  selectSong: (song: Song | null) => void;
  togglePlay: () => void;
  toggleFavorite: (song: Song) => void;
  isFavorite: (songId: string) => boolean;
  toggleTheme: () => void;
  setView: (view: AppState['view']) => void;
  setSearchOpen: (open: boolean) => void;
  setShareOpen: (open: boolean) => void;
  setVolume: (vol: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('mlp_favorites', JSON.stringify(state.favorites));
  }, [state.favorites]);

  useEffect(() => {
    localStorage.setItem('mlp_recent', JSON.stringify(state.recentlyPlayed));
  }, [state.recentlyPlayed]);

  useEffect(() => {
    localStorage.setItem('mlp_theme', JSON.stringify(state.theme));
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    localStorage.setItem('mlp_volume', JSON.stringify(state.volume));
  }, [state.volume]);

  // Apply mood CSS variables
  useEffect(() => {
    if (state.selectedMood) {
      const { accentColor, glowColor, particleColor, bgFrom, bgTo } = state.selectedMood.theme;
      const root = document.documentElement;
      root.style.setProperty('--mood-accent', accentColor);
      root.style.setProperty('--mood-glow', glowColor);
      root.style.setProperty('--mood-particle', particleColor);
      root.style.setProperty('--bg-from', bgFrom);
      root.style.setProperty('--bg-to', bgTo);
    }
  }, [state.selectedMood]);

  const selectMood = useCallback(
    (mood: Mood | null) => {
      dispatch({ type: 'SET_MOOD', payload: mood });
      if (mood) {
        dispatch({
          type: 'ADD_RECENT',
          payload: {
            moodId: mood.id,
            moodName: mood.name,
            moodEmoji: mood.emoji,
            playlistName: mood.playlistName,
            playedAt: Date.now(),
          },
        });
        dispatch({ type: 'SET_VIEW', payload: 'playlist' });
      }
    },
    []
  );

  const selectSong = useCallback((song: Song | null) => {
    dispatch({ type: 'SET_SONG', payload: song });
  }, []);

  const togglePlay = useCallback(() => {
    dispatch({ type: 'SET_PLAYING', payload: !state.isPlaying });
  }, [state.isPlaying]);

  const toggleFavorite = useCallback((song: Song) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: song });
  }, []);

  const isFavorite = useCallback(
    (songId: string) => state.favorites.some((f) => f.id === songId),
    [state.favorites]
  );

  const toggleTheme = useCallback(() => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  }, [state.theme]);

  const setView = useCallback((view: AppState['view']) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  }, []);

  const setSearchOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_SEARCH', payload: open });
  }, []);

  const setShareOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_SHARE', payload: open });
  }, []);

  const setVolume = useCallback((vol: number) => {
    dispatch({ type: 'SET_VOLUME', payload: vol });
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        selectMood,
        selectSong,
        togglePlay,
        toggleFavorite,
        isFavorite,
        toggleTheme,
        setView,
        setSearchOpen,
        setShareOpen,
        setVolume,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

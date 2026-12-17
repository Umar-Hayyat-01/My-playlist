import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Search, Sun, Moon, Menu, X, Heart, Home, Radio, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { state, toggleTheme, setView, setSearchOpen } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', view: 'home' as const, icon: <Home size={15} /> },
    { label: 'Moods', view: 'moods' as const, icon: <Radio size={15} /> },
    { label: 'My Playlist', view: 'playlist' as const, icon: <Music2 size={15} /> },
    { label: 'Favorites', view: 'favorites' as const, icon: <Heart size={15} /> },
    { label: 'About', view: 'about' as const, icon: <Star size={15} /> },
  ];

  const handleNav = (view: typeof state.view) => {
    setView(view);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="glass border-b border-white/5 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 group"
            aria-label="My Life Playlist — Go home"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: `linear-gradient(135deg, var(--mood-accent), var(--mood-particle))` }}
            >
              <Music2 size={18} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-sm font-black tracking-widest text-white/90 uppercase">
                My Life
              </span>
              <span
                className="block text-xs font-bold tracking-[0.3em] uppercase"
                style={{ color: 'var(--mood-accent)' }}
              >
                Playlist
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => handleNav(link.view)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                  state.view === link.view
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                }`}
                style={
                  state.view === link.view
                    ? { color: 'var(--mood-accent)', background: 'rgba(255,255,255,0.06)' }
                    : {}
                }
                aria-current={state.view === link.view ? 'page' : undefined}
              >
                {link.icon}
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/08 transition-all duration-200"
              aria-label="Open search"
            >
              <Search size={18} />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/08 transition-all duration-200"
              aria-label={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {state.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Favorites badge */}
            {state.favorites.length > 0 && (
              <button
                onClick={() => handleNav('favorites')}
                className="relative p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/08 transition-all"
                aria-label={`Favorites (${state.favorites.length} songs)`}
              >
                <Heart size={18} />
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-black text-black flex items-center justify-center"
                  style={{ background: 'var(--mood-accent)' }}
                >
                  {state.favorites.length > 9 ? '9+' : state.favorites.length}
                </span>
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-white/60 hover:text-white"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass border-b border-white/05 px-4 pb-4"
          >
            <nav className="flex flex-col gap-1 pt-2" role="navigation" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <button
                  key={link.view}
                  onClick={() => handleNav(link.view)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold tracking-wider uppercase transition-all ${
                    state.view === link.view
                      ? 'text-white bg-white/08'
                      : 'text-white/60 hover:text-white hover:bg-white/04'
                  }`}
                  style={state.view === link.view ? { color: 'var(--mood-accent)' } : {}}
                  aria-current={state.view === link.view ? 'page' : undefined}
                >
                  {link.icon}
                  {link.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

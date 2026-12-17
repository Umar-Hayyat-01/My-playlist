import { Music2, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { setView } = useApp();

  const links = [
    { label: 'Home', view: 'home' as const },
    { label: 'Moods', view: 'moods' as const },
    { label: 'Favorites', view: 'favorites' as const },
    { label: 'About', view: 'about' as const },
  ];

  return (
    <footer className="relative border-t border-white/05 pt-12 pb-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--mood-accent), var(--mood-particle))' }}
              >
                <Music2 size={18} className="text-black" />
              </div>
              <div>
                <span className="text-sm font-black tracking-widest text-white/90 uppercase">My Life</span>
                <span className="block text-xs font-bold tracking-[0.3em] uppercase" style={{ color: 'var(--mood-accent)' }}>
                  Playlist
                </span>
              </div>
            </div>
            <p className="text-white/35 text-xs leading-relaxed italic">
              "Every mood has a soundtrack."
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs font-black tracking-widest uppercase text-white/30 mb-4">Navigate</p>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {links.map((l) => (
                <button
                  key={l.view}
                  onClick={() => setView(l.view)}
                  className="text-xs text-white/45 hover:text-white text-left transition-colors w-fit"
                >
                  {l.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-black tracking-widest uppercase text-white/30 mb-4">Follow Us</p>
            <div className="flex gap-3">
              {[
                { icon: <ExternalLink size={16} />, label: 'Instagram', href: '#' },
                { icon: <ExternalLink size={16} />, label: 'YouTube', href: '#' },
                { icon: <ExternalLink size={16} />, label: 'TikTok', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/40 hover:text-white border border-white/08 hover:border-white/15 transition-all hover:scale-110"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/05">
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} My Life Playlist. Demo project — all songs are fictional.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-white/20 hover:text-white/50 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-white/20 hover:text-white/50 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

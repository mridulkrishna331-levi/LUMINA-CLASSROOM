import { Moon, Sun, Bell, Search, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme } = useAppContext();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
const [showNotifications, setShowNotifications] = useState(false);
const profileRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target as Node)
    ) {
      setShowProfileMenu(false);
    }
  }

  document.addEventListener('mousedown', handleClickOutside);

  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, []);

  return (
    <header className="h-16 bg-app-bg/50 backdrop-blur-md border-b border-app-border flex items-center justify-between px-6 z-20">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-72 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted group-focus-within:text-indigo-400 transition-colors" size={16} />
          <input
            type="text"
            placeholder="Search classes..."
            className="w-full bg-app-surface border border-app-border rounded-xl py-2 pl-10 pr-4 text-xs focus:ring-1 focus:ring-indigo-500 outline-none transition-all text-app-text placeholder-app-muted"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden lg:flex items-center bg-app-surface rounded-full px-3 py-1 border border-app-border">
          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 shadow-[0_0_8px_#10b981]"></div>
          <span className="text-[10px] text-app-muted uppercase tracking-wider font-bold">Live: CS101</span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 bg-app-surface text-app-muted rounded-lg hover:bg-app-bg transition-all border border-app-border"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        
        <div className="relative">
  <button
    onClick={() => setShowNotifications(!showNotifications)}
    className="relative p-2 bg-app-surface text-app-muted rounded-lg hover:bg-app-bg transition-all border border-app-border"
  >
    <Bell size={18} />
    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_5px_#6366f1]" />
  </button>

  {showNotifications && (
    <div className="absolute right-0 top-14 w-72 bg-app-surface border border-app-border rounded-2xl shadow-2xl overflow-hidden z-50 backdrop-blur-xl">
      <div className="p-4 border-b border-app-border">
        <h3 className="text-sm font-bold text-app-text">
          Notifications
        </h3>
      </div>

      <div className="p-4 space-y-3">
        <div className="bg-app-bg/40 rounded-xl p-3 border border-app-border">
          <p className="text-xs font-semibold text-app-text">
            Live class started
          </p>
          <p className="text-[10px] text-app-muted mt-1">
            CS101 session is now live.
          </p>
        </div>

        <div className="bg-app-bg/40 rounded-xl p-3 border border-app-border">
          <p className="text-xs font-semibold text-app-text">
            New material uploaded
          </p>
          <p className="text-[10px] text-app-muted mt-1">
            Algorithms notes added to Materials.
          </p>
        </div>
      </div>
    </div>
  )}
</div>

        <div className="h-8 w-px bg-app-border mx-2" />

        <div
  ref={profileRef}
  className="relative flex items-center space-x-3 cursor-pointer group"
>
  <div
    onClick={() => setShowProfileMenu(!showProfileMenu)}
    className="flex items-center space-x-3"
  >
    <div className="hidden md:block text-right">
      <p className="text-xs font-bold text-app-text leading-tight">
        Prof. Jameson
      </p>
      <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider">
        Instructor
      </p>
    </div>

    <div className="w-9 h-9 rounded-full bg-app-surface border border-app-border flex items-center justify-center p-0.5 overflow-hidden group-hover:border-indigo-500 transition-colors">
      <div className="w-full h-full bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400">
        <User size={18} />
      </div>
    </div>
  </div>

  {showProfileMenu && (
    <div className="absolute right-0 top-14 w-44 bg-app-surface border border-app-border rounded-2xl shadow-2xl overflow-hidden z-50 backdrop-blur-xl">
      <button
        className="w-full text-left px-4 py-3 text-sm text-app-text hover:bg-app-bg transition-all"
      >
        View Profile
      </button>

      <button
        className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-app-bg transition-all"
      >
        Logout
      </button>
    </div>
  )}
</div>
      </div>
    </header>
  );
}

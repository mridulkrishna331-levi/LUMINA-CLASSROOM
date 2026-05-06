import { Link, useLocation } from 'react-router-dom';
import { Home, Layout, Settings, BookOpen, Users, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/' },
  { icon: Layout, label: 'Classroom', path: '/classroom' },
  { icon: BookOpen, label: 'Materials', path: '/materials' },
  { icon: Users, label: 'Community', path: '/community' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const { compactSidebar } = useAppContext();

  return (
<aside
  className={`bg-app-bg/20 border-r border-app-border transition-all duration-300 flex flex-col ${
    compactSidebar ? 'w-20' : 'w-20 lg:w-64'
  }`}
>      <div className="p-6 flex items-center lg:space-x-3">
        <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 font-bold">
          V
        </div>
<span
  className={`font-bold text-lg tracking-tight text-app-text italic ${
    compactSidebar ? 'hidden' : 'hidden lg:block'
  }`}
>          VirtualClass <span className="text-indigo-400 font-medium not-italic">Pro</span>
        </span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center lg:justify-start justify-center p-3 rounded-xl transition-all group ${
                isActive
                  ? 'bg-indigo-500/10 text-indigo-400 shadow-sm border border-indigo-500/20'
                  : 'text-app-muted hover:text-app-text hover:bg-app-surface'
              }`}
            >
              <item.icon size={20} className={isActive ? 'text-indigo-400' : 'group-hover:text-indigo-400 transition-colors'} />
          <span
      className={`ml-3 font-medium transition-colors ${
            compactSidebar ? 'hidden' : 'hidden lg:block'
        } ${isActive ? 'text-indigo-400' : ''}`}
>                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                 className={`ml-auto w-1 h-1 bg-indigo-400 rounded-full shadow-[0_0_5px_#6366f1] ${
  compactSidebar ? 'hidden' : 'hidden lg:block'
}`}
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
          <div
  className={`p-4 bg-app-surface border border-app-border rounded-2xl ${
    compactSidebar ? 'hidden' : 'hidden lg:block'
  }`}
>          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
            <span className="text-[10px] font-bold text-app-muted uppercase tracking-widest text-slate-500">Server: US-East-1</span>
          </div>
          <p className="text-[11px] text-app-muted font-medium">Session is encrypted and private.</p>
        </div>
      </div>
    </aside>
  );
}

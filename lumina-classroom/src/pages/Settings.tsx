import { motion } from 'motion/react';
import { useState } from 'react';
import { Settings as SettingsIcon, Crown, Palette, Bell, Shield, Sliders, Check, Smartphone, Monitor, Sun, Moon, Zap } from 'lucide-react';
import { useAppContext, Theme } from '../context/AppContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

export default function Settings() {
  

const {
  theme,
  setTheme,
  isPremium,
  setIsPremium,
  compactSidebar,
  setCompactSidebar
} = useAppContext();
const [classNotifications, setClassNotifications] = useState(true);

  const themes: { id: Theme; label: string; icon: any; color: string }[] = [
    { id: 'light', label: 'Light Mode', icon: Sun, color: 'bg-white text-zinc-900 border-zinc-200' },
    { id: 'dark', label: 'Dark Mode', icon: Moon, color: 'bg-slate-950 text-slate-200 border-slate-800' },
    { id: 'blueLight', label: 'Blue Light Filter', icon: Zap, color: 'bg-[#1a0f00] text-[#ffcc99] border-[#3d2605]' },
  ];

  return (
    <div className="flex h-screen bg-app-bg text-app-text overflow-hidden font-sans relative">
      <div className="bg-glow-indigo"></div>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <div className="max-w-4xl mx-auto">
            <header className="mb-10">
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <SettingsIcon className="text-indigo-400" />
                Control Center
              </h1>
              <p className="text-app-muted mt-2">Manage your classroom experience and preferences.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Left Column: General & Customization */}
              <div className="md:col-span-2 space-y-8">
                {/* Theme Selection */}
                <section className="bg-app-surface/50 backdrop-blur-sm p-8 rounded-3xl border border-app-border shadow-xl">
                  <div className="flex items-center gap-2 mb-6">
                    <Palette className="text-indigo-400" size={18} />
                    <h2 className="text-sm font-bold uppercase tracking-widest italic text-app-muted">Theme Engine</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative group ${
                          theme === t.id ? 'border-indigo-500 bg-indigo-500/5 scale-[1.02]' : 'border-app-border bg-app-surface/40 hover:border-indigo-400/30'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.color} border shadow-inner`}>
                          <t.icon size={24} />
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${theme === t.id ? 'text-indigo-400' : 'text-app-muted'}`}>
                          {t.label}
                        </span>
                        {theme === t.id && (
                          <div className="absolute top-2 right-2 bg-indigo-500 text-white rounded-full p-0.5 shadow-lg shadow-indigo-500/40">
                            <Check size={10} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Customise App */}
                <section className="bg-app-surface/50 backdrop-blur-sm p-8 rounded-3xl border border-app-border shadow-xl">
                  <div className="flex items-center gap-2 mb-6">
                    <Sliders className="text-indigo-400" size={18} />
                    <h2 className="text-sm font-bold uppercase tracking-widest italic text-app-muted">Interface Customisation</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-app-bg/40 border border-app-border group hover:border-indigo-400/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-app-surface rounded-lg text-app-muted group-hover:text-indigo-400 transition-colors">
                          <Monitor size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">Sidebar Density</p>
                          <p className="text-[10px] text-app-muted font-medium">Toggle between expanded and compact navigation.</p>
                        </div>
                      </div>
                      <div
  onClick={() => setCompactSidebar(!compactSidebar)}
  className={`w-10 h-5 rounded-full relative cursor-pointer p-1 transition-all ${
    compactSidebar ? 'bg-indigo-600' : 'bg-app-border'
  }`}
>
  <div
    className={`w-3 h-3 bg-white rounded-full transition-all ${
      compactSidebar ? 'translate-x-5' : 'translate-x-0'
    }`}
  ></div>
</div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-app-bg/40 border border-app-border group hover:border-indigo-400/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-app-surface rounded-lg text-app-muted group-hover:text-indigo-400 transition-colors">
                          <Bell size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">Class Notifications</p>
                          <p className="text-[10px] text-app-muted font-medium">Receive real-time alerts for handouts and chats.</p>
                        </div>
                      </div>
                      <div
  onClick={() => setClassNotifications(!classNotifications)}
  className={`w-10 h-5 rounded-full relative cursor-pointer p-1 transition-all ${
    classNotifications ? 'bg-indigo-600' : 'bg-app-border'
  }`}
>
  <div
    className={`w-3 h-3 bg-white rounded-full transition-all ${
      classNotifications ? 'translate-x-5' : 'translate-x-0'
    }`}
  ></div>
</div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column: Premium & Billing */}
              <div className="space-y-8">
                {/* Go Premium */}
                <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-600/30">
                  <div className="relative z-10">
                    <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-6">
                      <Crown size={20} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Go Premium</h2>
                    <p className="text-[11px] font-medium text-indigo-100/70 mb-8 leading-relaxed uppercase tracking-widest">
                      Unlock unlimited whiteboard recordings, custom domains, and AI grading assistant.
                    </p>
                    
                    {isPremium ? (
                      <div className="flex flex-col gap-4">
                        <div className="bg-white/10 p-3 rounded-xl border border-white/20 flex items-center gap-3">
                          <Check className="text-emerald-300" size={16} />
                          <span className="text-xs font-bold uppercase tracking-widest">Active Plan</span>
                        </div>
                        <button 
                          onClick={() => setIsPremium(false)}
                          className="w-full py-3 bg-white text-indigo-600 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-app-bg hover:text-indigo-600 transition-all"
                        >
                          Cancel Subscription
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setIsPremium(true)}
                        className="w-full py-4 bg-white text-indigo-600 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-app-bg hover:text-indigo-600 transition-all shadow-xl"
                      >
                        Upgrade Now — $12/mo
                      </button>
                    )}
                  </div>
                  {/* Decorative */}
                  <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                </section>

                {/* Privacy & Security */}
                <section className="bg-app-surface border border-app-border p-6 rounded-3xl">
                   <div className="flex items-center gap-3 mb-4">
                      <Shield className="text-app-muted" size={16} />
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-app-muted">Security</h3>
                   </div>
                   <p className="text-[11px] text-app-muted leading-relaxed mb-4">
                     Your data is encrypted using AES-256 standards. Session logs are cleared every 24 hours.
                   </p>
                   <button className="w-full py-3 border border-app-border rounded-xl text-[10px] font-bold text-app-muted hover:bg-app-bg transition-colors uppercase tracking-widest">
                     Download Data Map
                   </button>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Layout, ChevronRight, Video, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { fetchStudents } from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import ErrorUI from '../components/ErrorUI';

export default function Home() {
  const { setStudents, setIsLoading, setError, isLoading, error, students } = useAppContext();

  useEffect(() => {
    const loadData = async () => {
      if (students.length > 0) return;
      setIsLoading(true);
      try {
        const data = await fetchStudents();
        setStudents(data);
        setError(null);
      } catch (err) {
        setError('Failed to load dashboard data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const stats = [
    { label: 'Classes Today', value: '4', icon: Video, color: 'bg-blue-500' },
    { label: 'Active Students', value: students.filter(s => s.isOnline).length.toString(), icon: Users, color: 'bg-green-500' },
    { label: 'Upcoming Tasks', value: '12', icon: Calendar, color: 'bg-orange-500' },
    { label: 'Class Materials', value: '85', icon: BookOpen, color: 'bg-purple-500' },
  ];

  if (isLoading) return (
    <div className="flex h-screen bg-app-bg text-app-text">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><Loader /></div>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex h-screen bg-app-bg text-app-text">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8"><ErrorUI message={error} /></div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-app-bg text-app-text overflow-hidden font-sans relative">
      <div className="bg-glow-indigo"></div>
      <div className="bg-glow-emerald"></div>

      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <header className="mb-10">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-app-text tracking-tight"
            >
              VirtuaClass <span className="text-indigo-400 font-medium italic">Pro</span>
            </motion.h1>
            <p className="text-app-muted mt-2 font-medium">Elevating the digital education experience.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-app-surface border border-app-border p-6 rounded-2xl shadow-xl hover:border-indigo-500/30 transition-all group flex items-center space-x-4"
              >
                <div className={`${stat.color.replace('bg-', 'bg-opacity-10 text-')} p-4 rounded-xl text-indigo-400 bg-indigo-500/10 group-hover:bg-indigo-500 group-hover:text-white transition-all`}>
                  <stat.icon size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-app-muted uppercase tracking-widest">{stat.label}</p>
                  <p className="text-xl font-bold text-app-text leading-none mt-1">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 space-y-8"
            >
              <div className="bg-indigo-600 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-500/20 group">
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold mb-4 tracking-tight">Computer Science 101</h2>
                  <p className="text-indigo-100 mb-8 max-w-md font-medium leading-relaxed opacity-80">
                    Advanced Algorithms & Logic design. Session is currently live with 14 active students.
                  </p>
                  <Link 
                    to="/classroom" 
                    className="inline-flex items-center space-x-3 bg-white text-indigo-600 px-8 py-3.5 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-slate-900 transition-all shadow-xl"
                  >
                    <span>Join Session</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-app-surface p-8 rounded-3xl border border-app-border shadow-xl">
                  <h3 className="text-sm font-bold text-app-text mb-6 uppercase tracking-[0.2em] italic text-slate-500">Curriculum</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((_, i) => (
                      <div key={i} className="flex items-center space-x-4 pb-4 border-b border-app-border last:border-0 last:pb-0 group cursor-pointer hover:translate-x-1 transition-transform">
                        <div className="w-8 h-8 bg-app-bg rounded-lg flex items-center justify-center text-indigo-400 font-bold group-hover:bg-indigo-500 group-hover:text-white transition-all">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-app-text">Module {i + 1}: Data Structures</p>
                          <p className="text-[10px] text-app-muted uppercase font-bold tracking-widest mt-1">Status: Complete</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white/50 dark:bg-app-surface/20 p-8 rounded-3xl shadow-2xl text-app-text border border-app-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] italic text-app-muted text-slate-400">Next Event</h3>
                    <Calendar className="text-indigo-600" size={16} />
                  </div>
                  <div className="py-4 border-y border-app-border mb-6 font-serif">
                    <p className="text-2xl font-medium tracking-tight">Ethics in AI</p>
                    <p className="text-xs font-medium text-app-muted mt-2 italic">Scheduled for tomorrow, 2:00 PM</p>
                  </div>
                  <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold uppercase text-[10px] tracking-widest leading-none hover:bg-slate-900 transition-all shadow-lg shadow-indigo-500/20">
                    Set Reminder
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <div className="bg-app-surface/50 backdrop-blur-sm p-8 rounded-3xl border border-app-border shadow-xl h-full flex flex-col">
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-sm font-bold text-app-text uppercase tracking-[0.2em] italic text-slate-500">Live Roster</h3>
                   <span className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] animate-pulse"></span>
                </div>
                <div className="space-y-5 flex-1">
                  {students.filter(s => s.isOnline).slice(0, 6).map((student) => (
                    <div key={student.id} className="flex items-center space-x-3 group cursor-pointer">
                      <div className="w-9 h-9 bg-app-bg rounded-full flex items-center justify-center text-xs font-bold text-indigo-400 border border-app-border group-hover:border-indigo-500 transition-all">
                        {student.name[0]}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-app-text group-hover:text-indigo-400 transition-colors">{student.name}</p>
                        <p className="text-[9px] text-app-muted uppercase font-black mt-0.5">Active Now</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 py-3 text-app-muted font-bold text-[10px] uppercase tracking-widest hover:text-indigo-400 transition-colors flex items-center justify-center group border-t border-app-border">
                  Full Student Directory
                  <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}

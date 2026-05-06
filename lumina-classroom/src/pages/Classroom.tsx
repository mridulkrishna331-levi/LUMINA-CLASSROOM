import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { fetchStudents } from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Whiteboard from '../components/Whiteboard';
import ChatPanel from '../components/ChatPanel';
import StudentList from '../components/StudentList';
import Loader from '../components/Loader';
import ErrorUI from '../components/ErrorUI';
import { Presentation, ShieldOff } from 'lucide-react';

export default function Classroom() {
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
        setError('Failed to sync classroom. Check your connection.');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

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
      
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Navbar />
        
        <main className="flex-1 p-6 flex flex-col md:flex-row gap-6 overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0 gap-6 h-full">
            <motion.div 
               initial={{ opacity: 0, scale: 0.98 }}
               animate={{ opacity: 1, scale: 1 }}
               className="flex-1 min-h-[400px] relative rounded-2xl overflow-hidden shadow-2xl border border-app-border"
            >
              <div className="absolute top-6 left-6 z-10 flex items-center space-x-3 pointer-events-none">
                 <div className="px-4 py-2 bg-app-bg/80 backdrop-blur-md text-app-text rounded-xl flex items-center space-x-2 border border-app-border shadow-2xl">
                    <Presentation className="text-indigo-400" size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Interactive Whiteboard</span>
                 </div>
                 <div className="px-4 py-2 bg-indigo-600 text-white rounded-xl flex items-center space-x-2 shadow-lg shadow-indigo-600/20">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Streaming</span>
                 </div>
              </div>
              <Whiteboard />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="h-40 hidden md:block"
            >
              <StudentList />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full md:w-80 lg:w-96 flex flex-col gap-6 h-full shrink-0"
          >
            <div className="flex-1 min-h-[300px]">
               <ChatPanel />
            </div>
            
            <div className="md:hidden h-56">
               <StudentList />
            </div>

            <div className="p-5 bg-app-surface/50 backdrop-blur-sm rounded-2xl border border-app-border flex flex-col">
               <div className="flex items-center justify-between mb-3">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-app-muted italic">Security</h4>
                  <ShieldOff className="text-indigo-400" size={14} />
               </div>
               <p className="text-xs font-medium leading-tight text-app-text">Session encrypted. US-East-1 Edge nodes active.</p>
            </div>
          </motion.div>
        </main>

        <footer className="h-8 bg-indigo-600 flex items-center px-6 justify-between text-[10px] font-bold text-indigo-100 uppercase tracking-widest z-10">
          <div className="flex items-center gap-4">
             <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_5px_#fff]"></span> REC: 01:24:05</span>
             <span className="opacity-40">|</span>
             <span>Bitrate: 8.4 Mbps</span>
          </div>
          <div className="flex items-center gap-4">
             <span className="hidden sm:inline">Latency: 34ms</span>
             <span>148 participants connected</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

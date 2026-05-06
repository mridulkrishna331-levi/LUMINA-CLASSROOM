import { useAppContext } from '../context/AppContext';
import { User, Mail, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function StudentList() {
  const { students } = useAppContext();

  return (
    <div className="bg-app-bg/20 rounded-2xl border border-app-border overflow-hidden flex flex-col h-full">
      <div className="p-3 border-b border-app-border flex items-center justify-between">
        <h3 className="text-[10px] font-bold text-app-muted uppercase tracking-[0.2em] italic">
          Active Students ({students.length})
        </h3>
        <span className="text-[10px] text-indigo-400 font-bold cursor-pointer hover:text-indigo-300 transition-colors">View All</span>
      </div>
      
      <div className="flex-1 overflow-x-auto p-4 scrollbar-thin">
        <div className="flex gap-4">
          {students.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`flex-shrink-0 w-24 h-24 bg-app-surface border rounded-xl p-3 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group ${
                student.isOnline ? 'border-app-border hover:border-indigo-500/50' : 'border-dashed border-app-border opacity-50'
              }`}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-app-bg rounded-full flex items-center justify-center text-indigo-400 font-bold text-xs ring-2 ring-app-border group-hover:ring-indigo-500/30 transition-all">
                  {student.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                {student.isOnline && (
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-app-surface shadow-[0_0_5px_#10b981]"></div>
                )}
              </div>
              
              <span className={`text-[10px] font-medium truncate w-full text-center ${student.isOnline ? 'text-app-text' : 'text-app-muted'}`}>
                {student.name.split(' ')[0]} {student.name.split(' ')[1]?.[0]}.
              </span>
            </motion.div>
          ))}
          <div className="flex-shrink-0 w-24 h-24 bg-app-surface/20 border border-dashed border-app-border rounded-xl p-3 flex flex-col items-center justify-center gap-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-app-muted text-sm font-light">+4</div>
            <span className="text-[10px] text-app-muted font-bold uppercase tracking-widest">More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorUI({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center space-y-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl">
      <div className="p-4 bg-indigo-500/10 rounded-full">
        <AlertCircle className="w-10 h-10 text-indigo-400" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white uppercase italic tracking-tight">System Interruption</h3>
        <p className="text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">{message}</p>
      </div>
      <button 
        onClick={() => window.location.reload()}
        className="flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-white hover:text-indigo-600 transition-all shadow-xl shadow-indigo-600/20"
      >
        <RefreshCw size={14} />
        <span>Re-initialize</span>
      </button>
    </div>
  );
}

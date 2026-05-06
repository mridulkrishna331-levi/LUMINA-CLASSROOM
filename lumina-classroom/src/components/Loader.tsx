import { Loader2 } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-6">
      <div className="relative">
        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
        <div className="absolute inset-0 w-12 h-12 bg-indigo-500 blur-xl opacity-20 animate-pulse"></div>
      </div>
      <p className="text-slate-500 animate-pulse font-bold uppercase tracking-[0.2em] text-[10px]">Syncing Digital Assets...</p>
    </div>
  );
}

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Toast: React.FC = () => {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[320px] pointer-events-none animate-pop-in">
      <div className="flex items-center gap-2.5 bg-[#24193A]/95 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl shadow-xl border border-white/10">
        <CheckCircle2 className="w-4 h-4 text-[#C4B5FD] shrink-0" />
        <p className="text-xs font-medium leading-snug">{toast.message}</p>
      </div>
    </div>
  );
};

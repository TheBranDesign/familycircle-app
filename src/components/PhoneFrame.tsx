import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  darkStatusBar?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children, darkStatusBar = false }) => {
  return (
    <div className="min-h-screen w-full sm:flex sm:items-center sm:justify-center sm:p-4 md:p-6 bg-[#FAF7F2] sm:bg-[radial-gradient(ellipse_at_top_left,_#efe6fb_0%,_#faf7f2_45%,_#f3ecfa_100%)] relative overflow-hidden">
      {/* Subtle decorative ambient blobs on desktop only */}
      <div className="hidden sm:block pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-300/20 blur-3xl" />
      <div className="hidden sm:block pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-200/25 blur-3xl" />

      {/* Realistic Smartphone Mockup on Desktop (sm+), Full-Screen on Mobile (<sm) */}
      <div
        className="
          w-full h-[100dvh]
          sm:w-[392px] sm:h-[min(844px,92vh)]
          sm:rounded-[50px] sm:p-[11px]
          sm:bg-gradient-to-b sm:from-[#2d243b] sm:via-[#1c1626] sm:to-[#282036]
          sm:shadow-[0_32px_80px_-16px_rgba(44,24,78,0.38),0_0_0_1px_rgba(255,255,255,0.22)_inset]
          relative flex flex-col shrink-0
        "
      >
        {/* Hardware side buttons (desktop mockup only) */}
        <div className="hidden sm:block absolute -left-[3px] top-[118px] w-[3px] h-8 bg-[#3b304d] rounded-l-sm" />
        <div className="hidden sm:block absolute -left-[3px] top-[168px] w-[3px] h-14 bg-[#3b304d] rounded-l-sm" />
        <div className="hidden sm:block absolute -left-[3px] top-[236px] w-[3px] h-14 bg-[#3b304d] rounded-l-sm" />
        <div className="hidden sm:block absolute -right-[3px] top-[186px] w-[3px] h-20 bg-[#3b304d] rounded-r-sm" />

        {/* Inner Screen */}
        <div className="w-full h-full bg-[#FAF7F2] sm:rounded-[40px] overflow-hidden relative flex flex-col">
          {/* Status Bar + Dynamic Island (visible on desktop mockup; subtle safe-area on mobile) */}
          <div
            className={`hidden sm:flex items-center justify-between px-7 pt-3 pb-1.5 z-40 shrink-0 select-none ${
              darkStatusBar ? 'text-white' : 'text-[#24193a]'
            }`}
          >
            <span className="text-[13px] font-bold tracking-tight">9:41</span>

            {/* Dynamic Island Camera Pill */}
            <div className="w-[104px] h-[28px] bg-[#110d18] rounded-full flex items-center justify-end pr-2.5 shadow-inner">
              <div className="w-2.5 h-2.5 rounded-full bg-[#241b35] ring-1 ring-white/10 flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-indigo-400/60" />
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
              <BatteryFull className="w-4 h-4 stroke-[2.2]" />
            </div>
          </div>

          {/* App Viewport */}
          <div className="flex-1 min-h-0 relative flex flex-col overflow-hidden">
            {children}
          </div>

          {/* Home Indicator Bar (desktop mockup) */}
          <div className="hidden sm:flex items-center justify-center py-1.5 bg-transparent pointer-events-none z-50 shrink-0">
            <div
              className={`w-32 h-1 rounded-full ${
                darkStatusBar ? 'bg-white/40' : 'bg-[#24193a]/20'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Heart, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WelcomeScreen: React.FC = () => {
  const { state, loginDemo } = useApp();
  const [entering, setEntering] = useState(false);
  const belinda = state.members.find((m) => m.id === 'belinda') || state.members[0];

  const handleEnter = () => {
    setEntering(true);
    setTimeout(() => {
      loginDemo();
    }, 380);
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-[#FAF7F2] via-[#F4EEFC] to-[#EAE0FA] px-6 py-4 overflow-y-auto no-scrollbar relative">
      {/* Decorative soft orbs */}
      <div className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#C4B5FD]/30 blur-2xl" />
      <div className="pointer-events-none absolute top-1/2 -left-12 w-36 h-36 rounded-full bg-[#FDE68A]/35 blur-2xl" />

      {/* Brand Header */}
      <div className="relative z-10 flex flex-col items-center text-center pt-1">
        <div className="w-14 h-14 rounded-[20px] bg-gradient-to-br from-[#7C4DFF] to-[#5B2EC4] shadow-[0_14px_30px_-8px_rgba(109,63,224,0.5)] flex items-center justify-center mb-3">
          <Heart className="w-7 h-7 text-white fill-white/25" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#E6DCF5] text-[11px] font-semibold text-[#6D3FE0] mb-2 shadow-sm">
          <Sparkles className="w-3 h-3" />
          Private Family Sanctuary
        </span>
        <h1 className="font-serif-display text-[28px] leading-[1.15] font-semibold text-[#24193A]">
          FamilyCircle
        </h1>
        <p className="text-xs text-[#6E5F8A] mt-1 max-w-[250px]">
          Where the Thompson &amp; Bennett family shares moments, memories, and everyday love.
        </p>
      </div>

      {/* Personalized Belinda Card */}
      <div className="relative z-10 my-3 bg-white/85 backdrop-blur-xl rounded-[26px] p-4 border border-white shadow-[0_18px_40px_-14px_rgba(74,47,128,0.16)]">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-2.5">
            <img
              src={belinda.avatar}
              alt={belinda.name}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-[#EFE8FC] shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-[#7C4DFF] to-[#5B2EC4] text-white flex items-center justify-center ring-2 ring-white shadow">
              <Heart className="w-3.5 h-3.5 fill-white" />
            </span>
          </div>

          <p className="text-[11px] font-bold uppercase tracking-widest text-[#7C4DFF]">
            Personal Circle
          </p>
          <h2 className="font-serif-display text-2xl font-semibold text-[#24193A] mt-1">
            Welcome Home, Belinda!
          </h2>
          <p className="text-xs text-[#6E5F8A] mt-1.5 leading-relaxed">
            Your family shared <strong>3 new updates</strong> and <strong>2 messages</strong> while you were away.
          </p>

          {/* Family Avatar Stack */}
          <div className="flex items-center justify-center mt-4 -space-x-2.5">
            {state.members.slice(1, 7).map((member) => (
              <img
                key={member.id}
                src={member.avatar}
                alt={member.firstName}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
            ))}
            <div className="w-9 h-9 rounded-full bg-[#EFE8FC] text-[#5B2EC4] text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
              +{Math.max(0, state.members.length - 6)}
            </div>
          </div>
          <p className="text-[11px] text-[#8C7FA3] mt-2">
            {state.members.length} family members connected
          </p>
        </div>
      </div>

      {/* Demo Login CTA */}
      <div className="relative z-10 space-y-3 pb-1">
        <button
          type="button"
          onClick={handleEnter}
          disabled={entering}
          className="
            w-full py-4 px-5 rounded-2xl
            bg-gradient-to-r from-[#7C4DFF] via-[#6D3FE0] to-[#5B2EC4]
            text-white font-bold text-sm
            shadow-[0_14px_28px_-8px_rgba(109,63,224,0.55)]
            flex items-center justify-center gap-2
            hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer
          "
        >
          {entering ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Opening Your Circle...
            </span>
          ) : (
            <>
              <span>Enter FamilyCircle as Belinda</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7A6C94]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#7C4DFF]" />
          <span>Instant demo access • No password required</span>
        </div>
      </div>
    </div>
  );
};

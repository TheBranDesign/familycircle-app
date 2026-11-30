import React from 'react';
import { Home, Users, Image, MessageCircle, User, Plus } from 'lucide-react';
import type { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenComposer: () => void;
  unreadChatCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenComposer,
  unreadChatCount,
}) => {
  const leftTabs: { id: TabId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'family', label: 'Family', icon: Users },
  ];

  const rightTabs: { id: TabId; label: string; icon: typeof Home }[] = [
    { id: 'photos', label: 'Photos', icon: Image },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const renderTab = (tab: { id: TabId; label: string; icon: typeof Home }) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => onSelectTab(tab.id)}
        className={`relative flex flex-col items-center justify-center gap-0.5 px-2.5 py-1.5 rounded-2xl transition-all duration-200 cursor-pointer ${
          isActive
            ? 'text-[#6D3FE0]'
            : 'text-[#8C7FA3] hover:text-[#4F3E6E]'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all duration-200 ${
            isActive ? 'bg-[#EFE8FC] scale-105' : 'bg-transparent'
          }`}
        >
          <Icon className={`w-[19px] h-[19px] ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
        </div>
        <span className={`text-[10px] tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
          {tab.label}
        </span>
        {tab.id === 'chat' && unreadChatCount > 0 && (
          <span className="absolute top-1 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#E86A8D] text-white text-[9px] font-bold flex items-center justify-center shadow-sm">
            {unreadChatCount}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="relative z-20 shrink-0 px-3 pb-2 pt-1 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/95 to-transparent">
      {/* Floating Action Button for New Post */}
      <button
        type="button"
        onClick={onOpenComposer}
        aria-label="Create new family post"
        className="
          absolute -top-14 right-4 z-30
          w-12 h-12 rounded-2xl
          bg-gradient-to-br from-[#7C4DFF] to-[#5B2EC4]
          text-white shadow-[0_10px_24px_-4px_rgba(109,63,224,0.55)]
          flex items-center justify-center
          hover:scale-105 active:scale-95 transition-transform duration-200
          ring-4 ring-[#FAF7F2] cursor-pointer
        "
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

      {/* Glassmorphic Bottom Bar */}
      <nav
        aria-label="Primary mobile navigation"
        className="flex items-center justify-around bg-white/90 backdrop-blur-xl border border-[#ECE4F6] rounded-[26px] px-2 py-1.5 shadow-[0_8px_30px_-8px_rgba(74,47,128,0.14)]"
      >
        {leftTabs.map(renderTab)}
        {rightTabs.map(renderTab)}
      </nav>
    </div>
  );
};

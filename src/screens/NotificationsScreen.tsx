import React from 'react';
import {
  ArrowLeft,
  Bell,
  Heart,
  MessageCircle,
  Cake,
  Newspaper,
  CheckCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { NotificationItem, SubScreenId, TabId } from '../types';

interface NotificationsScreenProps {
  onBack: () => void;
  onNavigateFromNotification: (tab?: TabId, subScreen?: SubScreenId) => void;
}

const NOTIF_ICONS: Record<NotificationItem['type'], { icon: typeof Bell; style: string }> = {
  post: { icon: Newspaper, style: 'bg-[#EFE8FC] text-[#6D3FE0]' },
  like: { icon: Heart, style: 'bg-rose-100 text-rose-500' },
  comment: { icon: MessageCircle, style: 'bg-amber-100 text-amber-600' },
  message: { icon: MessageCircle, style: 'bg-indigo-100 text-indigo-600' },
  birthday: { icon: Cake, style: 'bg-pink-100 text-pink-500' },
  event: { icon: Bell, style: 'bg-emerald-100 text-emerald-600' },
};

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  onBack,
  onNavigateFromNotification,
}) => {
  const { state, getMember, markNotificationRead, markAllNotificationsRead } = useApp();
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="flex-1 flex flex-col min-h-0 animate-screen-in">
      <div className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#ECE4F6] shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-2xl bg-white border border-[#ECE4F6] flex items-center justify-center text-[#4F3E6E] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-serif-display text-lg font-semibold text-[#24193A]">
              Notifications
            </h1>
            <p className="text-[11px] text-[#7A6C94]">
              {unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F3EEFA] text-[#6D3FE0] text-[11px] font-bold cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-2.5">
        {state.notifications.map((notif) => {
          const actor = getMember(notif.actorId);
          const meta = NOTIF_ICONS[notif.type];
          const Icon = meta.icon;

          return (
            <button
              key={notif.id}
              type="button"
              onClick={() => {
                markNotificationRead(notif.id);
                onNavigateFromNotification(notif.targetTab, notif.targetSubScreen);
              }}
              className={`w-full text-left rounded-[22px] p-3.5 border transition-all flex items-start gap-3 cursor-pointer ${
                notif.read
                  ? 'bg-white/75 border-[#ECE4F6]'
                  : 'bg-white border-[#D6C4F4] shadow-[0_8px_22px_-12px_rgba(109,63,224,0.22)]'
              }`}
            >
              <div className="relative shrink-0">
                <img
                  src={actor.avatar}
                  alt={actor.firstName}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <span
                  className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white ${meta.style}`}
                >
                  <Icon className="w-2.5 h-2.5" />
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#24193A] truncate">{notif.title}</p>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-[#7C4DFF] shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-[#5C4B7D] mt-0.5 leading-snug">
                  {notif.description}
                </p>
                <p className="text-[10px] text-[#9D8FB5] mt-1">{notif.timestamp}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

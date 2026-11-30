import React from 'react';
import {
  Bell,
  CalendarDays,
  BookOpen,
  Sparkles,
  Cake,
  ChevronRight,
  Heart,
  MessageCircle,
  Newspaper,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SubScreenId, TabId } from '../types';

interface HomeScreenProps {
  onNavigateTab: (tab: TabId) => void;
  onOpenSubScreen: (screen: SubScreenId, param?: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigateTab,
  onOpenSubScreen,
}) => {
  const { state, getMember, toggleLikePost } = useApp();
  const belinda = getMember('belinda');
  const unreadNotifs = state.notifications.filter((n) => !n.read).length;
  const recentPhotos = state.photos.slice(0, 5);
  const latestPost = state.posts[0];
  const latestAuthor = latestPost ? getMember(latestPost.authorId) : null;
  const pinnedNote = state.notes.find((n) => n.pinned) || state.notes[0];
  const groupChat = state.chats[0];
  const lastGroupMsg = groupChat?.messages[groupChat.messages.length - 1];
  const lastMsgSender = lastGroupMsg ? getMember(lastGroupMsg.senderId) : null;

  const upcomingBirthdays = state.events
    .filter((e) => e.category === 'Birthday')
    .slice(0, 2);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-6 space-y-5 animate-screen-in">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            className="relative shrink-0 cursor-pointer"
          >
            <img
              src={belinda.avatar}
              alt={belinda.name}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-[#E8DDF7] shadow-sm"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#FAF7F2]" />
          </button>
          <div>
            <p className="text-[11px] font-semibold text-[#7C4DFF] tracking-wide uppercase">
              Thompson Circle
            </p>
            <h1 className="font-serif-display text-[21px] leading-tight font-semibold text-[#24193A]">
              Good Morning, Belinda!
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenSubScreen('notifications')}
          aria-label="Open notifications"
          className="relative w-10 h-10 rounded-2xl bg-white border border-[#ECE4F6] shadow-sm flex items-center justify-center text-[#4F3E6E] hover:bg-[#F3EEFA] transition-colors cursor-pointer"
        >
          <Bell className="w-[18px] h-[18px]" />
          {unreadNotifs > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E86A8D] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#FAF7F2]">
              {unreadNotifs}
            </span>
          )}
        </button>
      </div>

      {/* Quick Hub Shortcuts */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onOpenSubScreen('feed')}
          className="bg-white/90 border border-[#ECE4F6] rounded-2xl p-3 flex flex-col items-start gap-2 shadow-[0_8px_20px_-10px_rgba(74,47,128,0.12)] hover:border-[#C4B5FD] transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-[#EFE8FC] text-[#6D3FE0] flex items-center justify-center">
            <Newspaper className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-[#24193A]">Family Feed</p>
            <p className="text-[10px] text-[#7A6C94]">{state.posts.length} updates</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenSubScreen('calendar')}
          className="bg-white/90 border border-[#ECE4F6] rounded-2xl p-3 flex flex-col items-start gap-2 shadow-[0_8px_20px_-10px_rgba(74,47,128,0.12)] hover:border-[#C4B5FD] transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-amber-100/80 text-amber-600 flex items-center justify-center">
            <CalendarDays className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-[#24193A]">Calendar</p>
            <p className="text-[10px] text-[#7A6C94]">{state.events.length} events</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenSubScreen('info')}
          className="bg-white/90 border border-[#ECE4F6] rounded-2xl p-3 flex flex-col items-start gap-2 shadow-[0_8px_20px_-10px_rgba(74,47,128,0.12)] hover:border-[#C4B5FD] transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-rose-100/80 text-rose-500 flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-[#24193A]">Family Info</p>
            <p className="text-[10px] text-[#7A6C94]">{state.notes.length} notes</p>
          </div>
        </button>
      </div>

      {/* Family Highlight Banner */}
      {pinnedNote && (
        <button
          type="button"
          onClick={() => onOpenSubScreen('info')}
          className="w-full text-left rounded-[24px] p-4 bg-gradient-to-br from-[#6D3FE0] via-[#7C4DFF] to-[#9B6BFF] text-white shadow-[0_14px_28px_-10px_rgba(109,63,224,0.5)] relative overflow-hidden cursor-pointer"
        >
          <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10 blur-xl" />
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              Family Highlight
            </span>
            <ChevronRight className="w-4 h-4 text-white/80" />
          </div>
          <h2 className="text-sm font-bold leading-snug">{pinnedNote.title}</h2>
          <p className="text-xs text-white/85 mt-1 line-clamp-2 leading-relaxed">
            {pinnedNote.content}
          </p>
        </button>
      )}

      {/* Recent Family Pictures */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-bold text-[#24193A]">Recent Family Pictures</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('photos')}
            className="text-xs font-semibold text-[#6D3FE0] flex items-center gap-0.5 cursor-pointer"
          >
            See all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {recentPhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onNavigateTab('photos')}
              className="relative w-28 h-32 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-white group cursor-pointer"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-2 text-left">
                <p className="text-[10px] font-medium text-white line-clamp-1">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Upcoming Birthdays */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-bold text-[#24193A]">Upcoming Birthdays</h2>
          <button
            type="button"
            onClick={() => onOpenSubScreen('calendar')}
            className="text-xs font-semibold text-[#6D3FE0] flex items-center gap-0.5 cursor-pointer"
          >
            Calendar <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-2">
          {upcomingBirthdays.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => onOpenSubScreen('calendar')}
              className="w-full flex items-center justify-between bg-white rounded-2xl p-3 border border-[#ECE4F6] shadow-sm hover:border-[#C4B5FD] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-100 to-amber-100 text-rose-500 flex items-center justify-center shrink-0">
                  <Cake className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#24193A]">{ev.title}</p>
                  <p className="text-[11px] text-[#7A6C94]">
                    {ev.date} • {ev.time}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F3EEFA] text-[#6D3FE0] text-[10px] font-bold">
                Celebrate
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Messages Preview */}
      {groupChat && lastGroupMsg && lastMsgSender && (
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold text-[#24193A]">Recent Messages</h2>
            <button
              type="button"
              onClick={() => onNavigateTab('chat')}
              className="text-xs font-semibold text-[#6D3FE0] flex items-center gap-0.5 cursor-pointer"
            >
              Open chat <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onOpenSubScreen('chat-thread', groupChat.id)}
            className="w-full flex items-center gap-3 bg-white rounded-2xl p-3.5 border border-[#ECE4F6] shadow-sm hover:border-[#C4B5FD] transition-all cursor-pointer text-left"
          >
            <img
              src={lastMsgSender.avatar}
              alt={lastMsgSender.firstName}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-[#EFE8FC] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#24193A] truncate">{groupChat.title}</p>
                <span className="text-[10px] text-[#8C7FA3]">{lastGroupMsg.timestamp}</span>
              </div>
              <p className="text-xs text-[#6E5F8A] truncate mt-0.5">
                <span className="font-semibold text-[#4F3E6E]">{lastMsgSender.firstName}:</span>{' '}
                {lastGroupMsg.text}
              </p>
            </div>
          </button>
        </div>
      )}

      {/* Latest Family Activity */}
      {latestPost && latestAuthor && (
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold text-[#24193A]">Latest Activity</h2>
            <button
              type="button"
              onClick={() => onOpenSubScreen('feed')}
              className="text-xs font-semibold text-[#6D3FE0] flex items-center gap-0.5 cursor-pointer"
            >
              Full feed <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-[24px] p-4 border border-[#ECE4F6] shadow-[0_10px_28px_-12px_rgba(74,47,128,0.14)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={latestAuthor.avatar}
                  alt={latestAuthor.name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-bold text-[#24193A]">{latestAuthor.name}</p>
                  <p className="text-[10px] text-[#8C7FA3]">
                    {latestPost.timestamp} • {latestPost.location}
                  </p>
                </div>
              </div>
              {latestPost.tag && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFA] text-[#6D3FE0] text-[10px] font-semibold">
                  {latestPost.tag}
                </span>
              )}
            </div>

            <p className="text-xs text-[#3A2D54] leading-relaxed">{latestPost.content}</p>

            {latestPost.image && (
              <img
                src={latestPost.image}
                alt="Family post"
                className="w-full h-40 object-cover rounded-2xl"
              />
            )}

            <div className="flex items-center justify-between pt-1 border-t border-[#F4EFFA]">
              <button
                type="button"
                onClick={() => toggleLikePost(latestPost.id)}
                className={`flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                  latestPost.likes.includes('belinda') ? 'text-[#E86A8D]' : 'text-[#7A6C94]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    latestPost.likes.includes('belinda') ? 'fill-[#E86A8D]' : ''
                  }`}
                />
                {latestPost.likes.length} {latestPost.likes.length === 1 ? 'Like' : 'Likes'}
              </button>
              <button
                type="button"
                onClick={() => onOpenSubScreen('feed')}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#7A6C94] hover:text-[#6D3FE0] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                {latestPost.comments.length}{' '}
                {latestPost.comments.length === 1 ? 'Comment' : 'Comments'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

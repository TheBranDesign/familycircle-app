import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Send, Users, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ChatScreenProps {
  initialChatId?: string | null;
  onClearInitialChat?: () => void;
  onThreadActiveChange?: (active: boolean) => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  initialChatId,
  onClearInitialChat,
  onThreadActiveChange,
}) => {
  const { state, getMember, sendMessage, markChatRead } = useApp();
  const [activeChatId, setActiveChatId] = useState<string | null>(initialChatId || null);
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onThreadActiveChange?.(Boolean(activeChatId));
  }, [activeChatId, onThreadActiveChange]);

  useEffect(() => {
    if (initialChatId) {
      setActiveChatId(initialChatId);
      markChatRead(initialChatId);
    }
  }, [initialChatId]);

  const activeChat = state.chats.find((c) => c.id === activeChatId) || null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages.length]);

  const handleOpenChat = (chatId: string) => {
    setActiveChatId(chatId);
    markChatRead(chatId);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat || !draft.trim()) return;
    sendMessage(activeChat.id, draft);
    setDraft('');
  };

  if (activeChat) {
    const otherId = activeChat.participantIds.find((id) => id !== 'belinda') || 'marcus';
    const otherMember = getMember(otherId);

    return (
      <div className="flex-1 flex flex-col min-h-0 bg-[#FAF7F2] animate-screen-in">
        {/* Thread Header */}
        <div className="px-4 pt-3 pb-3 bg-white/90 backdrop-blur-md border-b border-[#ECE4F6] flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveChatId(null);
              onClearInitialChat?.();
            }}
            className="w-9 h-9 rounded-2xl bg-[#FAF7F2] border border-[#ECE4F6] flex items-center justify-center text-[#4F3E6E] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {activeChat.isGroup ? (
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7C4DFF] to-[#5B2EC4] text-white flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
          ) : (
            <img
              src={otherMember.avatar}
              alt={otherMember.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#EFE8FC]"
            />
          )}

          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-[#24193A] truncate">{activeChat.title}</h2>
            <p className="text-[11px] text-[#7C4DFF]">
              {activeChat.isGroup
                ? `${activeChat.participantIds.length} family members`
                : otherMember.relationship}
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
          {activeChat.messages.map((msg) => {
            const isMe = msg.senderId === 'belinda';
            const sender = getMember(msg.senderId);

            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                {!isMe && (
                  <img
                    src={sender.avatar}
                    alt={sender.firstName}
                    className="w-7 h-7 rounded-full object-cover shrink-0 mb-1"
                  />
                )}
                <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                  {!isMe && activeChat.isGroup && (
                    <span className="text-[10px] font-semibold text-[#7A6C94] ml-1 mb-0.5">
                      {sender.firstName}
                    </span>
                  )}
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      isMe
                        ? 'bg-gradient-to-br from-[#7C4DFF] to-[#5B2EC4] text-white rounded-br-md'
                        : 'bg-white text-[#24193A] border border-[#ECE4F6] rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-[#9D8FB5] mt-1 px-1">{msg.timestamp}</span>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSend}
          className="px-3.5 py-2.5 bg-white border-t border-[#ECE4F6] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message ${activeChat.isGroup ? 'everyone' : otherMember.firstName}...`}
            className="flex-1 bg-[#F3EEFA]/70 border border-[#E8DDF7] rounded-2xl px-4 py-2.5 text-xs text-[#24193A] placeholder:text-[#9D8FB5] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Send message"
            className="w-10 h-10 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white flex items-center justify-center disabled:opacity-45 shadow-sm cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 animate-screen-in">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#ECE4F6] shrink-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C4DFF]">
          Private Family Messaging
        </p>
        <h1 className="font-serif-display text-[22px] font-semibold text-[#24193A]">
          Family Chat
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-2.5">
        {state.chats.map((chat) => {
          const lastMsg = chat.messages[chat.messages.length - 1];
          const lastSender = lastMsg ? getMember(lastMsg.senderId) : null;
          const otherId = chat.participantIds.find((id) => id !== 'belinda') || 'marcus';
          const otherMember = getMember(otherId);

          return (
            <button
              key={chat.id}
              type="button"
              onClick={() => handleOpenChat(chat.id)}
              className="w-full text-left bg-white rounded-[24px] p-3.5 border border-[#ECE4F6] shadow-[0_8px_22px_-12px_rgba(74,47,128,0.12)] hover:border-[#C4B5FD] transition-all flex items-center gap-3 cursor-pointer"
            >
              {chat.isGroup ? (
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C4DFF] to-[#5B2EC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Users className="w-5 h-5" />
                </div>
              ) : (
                <img
                  src={otherMember.avatar}
                  alt={otherMember.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#F3EEFA] shrink-0"
                />
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#24193A] truncate">{chat.title}</p>
                  <span className="text-[10px] text-[#8C7FA3] shrink-0">
                    {lastMsg?.timestamp}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className="text-xs text-[#6E5F8A] truncate">
                    {lastSender && (
                      <span className="font-semibold text-[#4F3E6E]">
                        {lastSender.id === 'belinda' ? 'You' : lastSender.firstName}:{' '}
                      </span>
                    )}
                    {lastMsg?.text}
                  </p>
                  {chat.unreadCount > 0 && (
                    <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#E86A8D] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}

        <div className="mt-4 rounded-2xl bg-[#F3EEFA]/80 border border-[#E8DDF7] p-3.5 flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#6D3FE0] shrink-0" />
          <p className="text-[11px] text-[#5C4B7D] leading-snug">
            Tip: Send any message in a thread to see a live demo reply from your family!
          </p>
        </div>
      </div>
    </div>
  );
};

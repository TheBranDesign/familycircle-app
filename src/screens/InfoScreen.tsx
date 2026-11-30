import React, { useState } from 'react';
import {
  ArrowLeft,
  Pin,
  Plus,
  Trash2,
  MapPin,
  Cake,
  X,
  BookHeart,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FamilyNote } from '../types';

interface InfoScreenProps {
  onBack: () => void;
}

export const InfoScreen: React.FC<InfoScreenProps> = ({ onBack }) => {
  const { state, addNote, deleteNote } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<FamilyNote['category']>('Shared Note');
  const [content, setContent] = useState('');

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addNote({
      title: title.trim(),
      category,
      content: content.trim(),
      updatedBy: 'Belinda Thompson',
    });
    setTitle('');
    setContent('');
    setShowModal(false);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 animate-screen-in">
      {/* Header */}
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
              Family Information
            </h1>
            <p className="text-[11px] text-[#7A6C94]">Notes, traditions &amp; directory</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#6D3FE0] text-white text-xs font-bold shadow-sm cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Note
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-5">
        {/* Shared Notes & Announcements */}
        <div className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#7A6C94]">
            Announcements &amp; Shared Notes
          </h2>

          {state.notes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-[22px] p-4 border border-[#ECE4F6] shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {note.pinned && <Pin className="w-3.5 h-3.5 text-[#6D3FE0] shrink-0" />}
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFA] text-[#6D3FE0] text-[10px] font-bold">
                    {note.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => deleteNote(note.id)}
                  aria-label="Delete note"
                  className="text-[#9D8FB5] hover:text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <h3 className="text-sm font-bold text-[#24193A]">{note.title}</h3>
              <p className="text-xs text-[#4A3B66] leading-relaxed">{note.content}</p>
              <p className="text-[10px] text-[#8C7FA3] pt-1 border-t border-[#F4EFFA]">
                Updated by {note.updatedBy} • {note.updatedAt}
              </p>
            </div>
          ))}
        </div>

        {/* Family Directory (privacy-safe: city & birthday only) */}
        <div className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#7A6C94] flex items-center gap-1.5">
            <BookHeart className="w-3.5 h-3.5 text-[#6D3FE0]" />
            Family Directory &amp; Birthdays
          </h2>

          <div className="bg-white rounded-[24px] border border-[#ECE4F6] divide-y divide-[#F4EFFA] overflow-hidden shadow-sm">
            {state.members.map((m) => (
              <div key={m.id} className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#24193A] truncate">{m.name}</p>
                    <p className="text-[10px] text-[#7A6C94] flex items-center gap-1 truncate">
                      <MapPin className="w-2.5 h-2.5 text-[#7C4DFF]" />
                      {m.location}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#ECE4F6] text-[10px] font-semibold text-[#5C4B7D] flex items-center gap-1 shrink-0">
                  <Cake className="w-3 h-3 text-rose-400" />
                  {m.birthday}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Note Modal */}
      {showModal && (
        <div className="absolute inset-0 z-50 bg-[#1B122C]/60 backdrop-blur-sm flex items-end justify-center animate-screen-in">
          <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-7 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#24193A]">Add Family Note</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-3">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title"
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FamilyNote['category'])}
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
              >
                <option value="Shared Note">Shared Note</option>
                <option value="Announcement">Announcement</option>
                <option value="Important Date">Important Date</option>
                <option value="Tradition">Tradition</option>
              </select>
              <textarea
                rows={3}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write details for everyone..."
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] resize-none"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Save Family Note
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

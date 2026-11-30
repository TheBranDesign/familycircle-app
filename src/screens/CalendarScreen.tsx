import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Calendar as CalendarIcon,
  MapPin,
  Clock,
  Trash2,
  X,
  Cake,
  Users,
  Heart,
  Utensils,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FamilyEvent } from '../types';

interface CalendarScreenProps {
  onBack: () => void;
}

const CATEGORY_STYLES: Record<
  FamilyEvent['category'],
  { bg: string; text: string; icon: typeof Cake }
> = {
  Birthday: { bg: 'bg-rose-100', text: 'text-rose-600', icon: Cake },
  Reunion: { bg: 'bg-[#EFE8FC]', text: 'text-[#6D3FE0]', icon: Users },
  Anniversary: { bg: 'bg-pink-100', text: 'text-pink-600', icon: Heart },
  Dinner: { bg: 'bg-amber-100', text: 'text-amber-700', icon: Utensils },
  Activity: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: Sparkles },
};

export const CalendarScreen: React.FC<CalendarScreenProps> = ({ onBack }) => {
  const { state, createEvent, deleteEvent } = useApp();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add event form
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-20');
  const [time, setTime] = useState('5:00 PM');
  const [category, setCategory] = useState<FamilyEvent['category']>('Activity');
  const [location, setLocation] = useState('Savannah, GA');
  const [notes, setNotes] = useState('');

  // December 2026 starts on Tuesday (index 2 if Sun=0) and has 31 days
  const daysInMonth = 31;
  const startOffset = 2; // Sun, Mon empty
  const dayNumbers = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const eventDays = new Set(
    state.events
      .filter((e) => e.date.startsWith('2026-12-'))
      .map((e) => parseInt(e.date.split('-')[2], 10))
  );

  const displayedEvents = selectedDay
    ? state.events.filter((e) => {
        const dayStr = String(selectedDay).padStart(2, '0');
        return e.date === `2026-12-${dayStr}`;
      })
    : state.events;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createEvent({
      title: title.trim(),
      date,
      time: time.trim() || '12:00 PM',
      category,
      location: location.trim() || 'Family Home',
      notes: notes.trim() || 'Looking forward to being together!',
      attendeeIds: ['belinda', 'marcus', 'clara', 'liam'],
    });
    setTitle('');
    setNotes('');
    setShowAddModal(false);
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
              Family Calendar
            </h1>
            <p className="text-[11px] text-[#7A6C94]">December 2026</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#6D3FE0] text-white text-xs font-bold shadow-sm cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Event
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
        {/* Monthly Calendar Card */}
        <div className="bg-white rounded-[26px] p-4 border border-[#ECE4F6] shadow-[0_10px_28px_-14px_rgba(74,47,128,0.14)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#24193A] flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-[#6D3FE0]" />
              December 2026
            </span>
            {selectedDay && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="text-[11px] font-semibold text-[#6D3FE0] cursor-pointer"
              >
                Show all ({state.events.length})
              </button>
            )}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={i} className="text-[10px] font-bold text-[#9D8FB5]">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: startOffset }).map((_, i) => (
              <div key={`empty-${i}`} className="h-8" />
            ))}
            {dayNumbers.map((day) => {
              const hasEvent = eventDays.has(day);
              const isSelected = selectedDay === day;
              const isToday = day === 1;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  className={`h-8 rounded-xl flex flex-col items-center justify-center relative text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#6D3FE0] text-white shadow-sm'
                      : isToday
                      ? 'bg-[#F3EEFA] text-[#6D3FE0] font-bold'
                      : 'text-[#24193A] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>{day}</span>
                  {hasEvent && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full absolute bottom-1 ${
                        isSelected ? 'bg-white' : 'bg-[#E86A8D]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events List */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#7A6C94] mb-2.5">
            {selectedDay ? `Events on Dec ${selectedDay}` : 'Upcoming Gatherings & Birthdays'}
          </h2>

          {displayedEvents.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center border border-[#ECE4F6]">
              <p className="text-xs font-semibold text-[#24193A]">No events on this day</p>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="mt-2 text-xs font-bold text-[#6D3FE0] cursor-pointer"
              >
                + Schedule something special
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {displayedEvents.map((ev) => {
                const style = CATEGORY_STYLES[ev.category];
                const Icon = style.icon;
                return (
                  <div
                    key={ev.id}
                    className="bg-white rounded-[22px] p-3.5 border border-[#ECE4F6] shadow-sm space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl ${style.bg} ${style.text} flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#7C4DFF]">
                            {ev.category}
                          </span>
                          <h3 className="text-xs font-bold text-[#24193A]">{ev.title}</h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteEvent(ev.id)}
                        aria-label="Delete event"
                        className="w-7 h-7 rounded-lg bg-[#FAF7F2] text-[#9D8FB5] hover:text-rose-500 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#5C4B7D] leading-snug">{ev.notes}</p>

                    <div className="flex items-center gap-3 text-[10px] text-[#8C7FA3] pt-1 border-t border-[#F4EFFA]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#7C4DFF]" />
                        {ev.date} • {ev.time}
                      </span>
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-[#7C4DFF] shrink-0" />
                        {ev.location}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 bg-[#1B122C]/60 backdrop-blur-sm flex items-end justify-center animate-screen-in">
          <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-7 shadow-2xl max-h-[88%] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#24193A]">New Family Event</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Event title (e.g., New Year's Eve Dinner)"
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3 py-2.5 text-xs text-[#24193A]"
                />
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="Time (e.g., 6:00 PM)"
                  className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3 py-2.5 text-xs text-[#24193A]"
                />
              </div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FamilyEvent['category'])}
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
              >
                <option value="Activity">Activity</option>
                <option value="Birthday">Birthday</option>
                <option value="Dinner">Dinner</option>
                <option value="Reunion">Reunion</option>
                <option value="Anniversary">Anniversary</option>
              </select>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
              />
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Details or what to bring..."
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] resize-none"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Add to Family Calendar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  MapPin,
  Cake,
  Edit3,
  Bell,
  Shield,
  LogOut,
  RotateCcw,
  Check,
  X,
  Heart,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserPreferences } from '../types';

export const ProfileScreen: React.FC = () => {
  const {
    state,
    getMember,
    updateBelindaProfile,
    updatePreferences,
    logout,
    resetDemoData,
  } = useApp();

  const belinda = getMember('belinda');
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(belinda.name);
  const [location, setLocation] = useState(belinda.location);
  const [statusText, setStatusText] = useState(belinda.statusText || '');
  const [bio, setBio] = useState(belinda.bio);
  const [favoriteMemory, setFavoriteMemory] = useState(belinda.favoriteMemory);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBelindaProfile({
      name: name.trim() || 'Belinda Thompson',
      firstName: (name.trim() || 'Belinda Thompson').split(' ')[0],
      location: location.trim() || 'Savannah, GA',
      statusText: statusText.trim(),
      bio: bio.trim(),
      favoriteMemory: favoriteMemory.trim(),
    });
    setEditing(false);
  };

  const togglePref = (key: keyof UserPreferences) => {
    updatePreferences({ [key]: !state.preferences[key] });
  };

  const prefRows: { key: keyof UserPreferences; label: string; desc: string }[] = [
    {
      key: 'pushNotifications',
      label: 'Family Activity Alerts',
      desc: 'Notify when someone shares a post or photo',
    },
    {
      key: 'birthdayReminders',
      label: 'Birthday Reminders',
      desc: '7-day & morning-of celebration reminders',
    },
    {
      key: 'photoUploadAlerts',
      label: 'New Gallery Uploads',
      desc: 'Alerts when new album memories are added',
    },
    {
      key: 'privateCircleOnly',
      label: 'Private Circle Protection',
      desc: 'Only invited Thompson & Bennett members can view',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-6 space-y-4 animate-screen-in">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-white via-[#FAF7F2] to-[#F3EEFA] rounded-[28px] p-5 border border-[#ECE4F6] shadow-[0_12px_30px_-14px_rgba(74,47,128,0.16)] relative">
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E8DDF7] text-[11px] font-bold text-[#6D3FE0] shadow-sm hover:bg-[#F3EEFA] cursor-pointer"
        >
          <Edit3 className="w-3 h-3" />
          Edit
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <img
              src={belinda.avatar}
              alt={belinda.name}
              className="w-22 h-22 rounded-[26px] object-cover ring-4 ring-white shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#6D3FE0] text-white flex items-center justify-center ring-2 ring-white">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
          </div>

          <h1 className="font-serif-display text-xl font-semibold text-[#24193A] mt-3">
            {belinda.name}
          </h1>
          <p className="text-xs font-semibold text-[#7C4DFF]">{belinda.relationship}</p>

          {belinda.statusText && (
            <p className="mt-2 px-3 py-1 rounded-full bg-white/90 border border-[#ECE4F6] text-[11px] text-[#5C4B7D]">
              {belinda.statusText}
            </p>
          )}

          <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-[#7A6C94]">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#7C4DFF]" />
              {belinda.location}
            </span>
            <span className="flex items-center gap-1">
              <Cake className="w-3.5 h-3.5 text-rose-400" />
              {belinda.birthday}
            </span>
          </div>
        </div>
      </div>

      {/* Bio & Favorite Memory */}
      <div className="bg-white rounded-[24px] p-4 border border-[#ECE4F6] space-y-3 shadow-sm">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C7FA3]">
            About Belinda
          </p>
          <p className="text-xs text-[#3A2D54] leading-relaxed mt-1">{belinda.bio}</p>
        </div>
        <div className="pt-2.5 border-t border-[#F4EFFA]">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6D3FE0] flex items-center gap-1">
            <Heart className="w-3 h-3 fill-[#6D3FE0]" /> Favorite Family Memory
          </p>
          <p className="text-xs text-[#3A2D54] leading-relaxed mt-1">
            {belinda.favoriteMemory}
          </p>
        </div>
      </div>

      {/* Preferences & Privacy */}
      <div className="bg-white rounded-[24px] p-4 border border-[#ECE4F6] space-y-3 shadow-sm">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#6D3FE0]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#24193A]">
            Preferences &amp; Privacy
          </h2>
        </div>

        <div className="divide-y divide-[#F4EFFA]">
          {prefRows.map((row) => {
            const enabled = state.preferences[row.key];
            return (
              <div key={row.key} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#24193A]">{row.label}</p>
                  <p className="text-[10px] text-[#8C7FA3]">{row.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  onClick={() => togglePref(row.key)}
                  className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
                    enabled ? 'bg-[#6D3FE0]' : 'bg-[#DFD5EE]'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      enabled ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Account Actions */}
      <div className="bg-white rounded-[24px] p-3 border border-[#ECE4F6] space-y-1.5 shadow-sm">
        <div className="px-2 py-1.5 flex items-center gap-2 text-[11px] text-[#7A6C94]">
          <Shield className="w-3.5 h-3.5 text-[#6D3FE0]" />
          <span>Signed in as Belinda Thompson (Private Demo)</span>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FAF7F2] text-xs font-semibold text-[#4F3E6E] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-[#7C4DFF]" />
            Reset Demo Content
          </span>
        </button>

        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-rose-50 text-xs font-semibold text-rose-600 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <LogOut className="w-4 h-4" />
            Return to Welcome Screen
          </span>
        </button>
      </div>

      {/* Edit Profile Modal */}
      {editing && (
        <div className="absolute inset-0 z-50 bg-[#1B122C]/45 backdrop-blur-sm flex items-end justify-center animate-screen-in">
          <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-7 shadow-2xl max-h-[88%] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#24193A]">Edit Profile</h3>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-[#7A6C94]">
                  Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1 rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#7A6C94]">
                  Current Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full mt-1 rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#7A6C94]">
                  Status Note
                </label>
                <input
                  type="text"
                  value={statusText}
                  onChange={(e) => setStatusText(e.target.value)}
                  className="w-full mt-1 rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#7A6C94]">Bio</label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full mt-1 rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#7A6C94]">
                  Favorite Family Memory
                </label>
                <textarea
                  rows={2}
                  value={favoriteMemory}
                  onChange={(e) => setFavoriteMemory(e.target.value)}
                  className="w-full mt-1 rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  UserPlus,
  MapPin,
  Cake,
  Sparkles,
  MessageCircle,
  X,
  Heart,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FamilyMember } from '../types';

interface FamilyScreenProps {
  onMessageMember: (memberId: string) => void;
}

const AVATAR_CHOICES = [
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
];

export const FamilyScreen: React.FC<FamilyScreenProps> = ({ onMessageMember }) => {
  const { state, addMember } = useApp();
  const [search, setSearch] = useState('');
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Member Form
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [roleBadge, setRoleBadge] = useState('Family Star');
  const [location, setLocation] = useState('Savannah, GA');
  const [birthday, setBirthday] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState(AVATAR_CHOICES[0]);

  const filteredMembers = state.members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.relationship.toLowerCase().includes(search.toLowerCase()) ||
      m.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !relationship.trim()) return;
    const firstName = name.trim().split(' ')[0];
    addMember({
      name: name.trim(),
      firstName,
      relationship: relationship.trim(),
      roleBadge: roleBadge.trim() || 'Family Member',
      avatar,
      location: location.trim() || 'Savannah, GA',
      birthday: birthday.trim() || 'May 10',
      bio: bio.trim() || 'Excited to stay connected in the Thompson FamilyCircle!',
      favoriteMemory: 'Every Sunday afternoon spent together.',
      statusText: 'Just joined FamilyCircle ✨',
    });
    setName('');
    setRelationship('');
    setBirthday('');
    setBio('');
    setShowAddModal(false);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 animate-screen-in">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#ECE4F6] shrink-0 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C4DFF]">
              {state.members.length} Loved Ones
            </p>
            <h1 className="font-serif-display text-[22px] font-semibold text-[#24193A]">
              Family Circle
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold shadow-sm hover:brightness-105 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Add Member
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-white border border-[#E8DDF7] rounded-2xl px-3.5 py-2 shadow-sm">
          <Search className="w-4 h-4 text-[#9D8FB5]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search family by name, role, or city..."
            className="w-full bg-transparent text-xs text-[#24193A] placeholder:text-[#9D8FB5] focus:outline-none"
          />
        </div>
      </div>

      {/* Member Cards */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        {filteredMembers.map((member) => (
          <button
            key={member.id}
            type="button"
            onClick={() => setSelectedMember(member)}
            className="w-full text-left bg-white rounded-[24px] p-3.5 border border-[#ECE4F6] shadow-[0_8px_22px_-12px_rgba(74,47,128,0.14)] hover:border-[#C4B5FD] transition-all flex items-center gap-3.5 cursor-pointer"
          >
            <div className="relative shrink-0">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#F3EEFA]"
              />
              {member.isCurrentUser && (
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#6D3FE0] text-white text-[9px] font-bold ring-2 ring-white">
                  You
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#24193A] truncate">{member.name}</p>
                <span className="px-2 py-0.5 rounded-full bg-[#F3EEFA] text-[#6D3FE0] text-[10px] font-semibold shrink-0">
                  {member.roleBadge}
                </span>
              </div>
              <p className="text-xs font-medium text-[#7C4DFF] mt-0.5">{member.relationship}</p>
              <div className="flex items-center gap-3 mt-1 text-[11px] text-[#8C7FA3]">
                <span className="flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" />
                  {member.location}
                </span>
                <span className="flex items-center gap-1 shrink-0">
                  <Cake className="w-3 h-3" />
                  {member.birthday}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Member Detail Sheet */}
      {selectedMember && (
        <div className="absolute inset-0 z-50 bg-[#1B122C]/60 backdrop-blur-sm flex items-end justify-center animate-screen-in">
          <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-6 shadow-2xl max-h-[88%] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-[#F3EEFA] text-[#6D3FE0] text-[11px] font-bold">
                {selectedMember.roleBadge}
              </span>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col items-center text-center">
              <img
                src={selectedMember.avatar}
                alt={selectedMember.name}
                className="w-24 h-24 rounded-[28px] object-cover ring-4 ring-[#EFE8FC] shadow-md mb-3"
              />
              <h2 className="font-serif-display text-xl font-semibold text-[#24193A]">
                {selectedMember.name}
              </h2>
              <p className="text-xs font-semibold text-[#7C4DFF] mt-0.5">
                {selectedMember.relationship}
              </p>

              {selectedMember.statusText && (
                <div className="mt-3 px-3.5 py-2 rounded-2xl bg-[#F3EEFA]/80 text-xs text-[#4F3E6E] italic">
                  “{selectedMember.statusText}”
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 my-4">
              <div className="bg-white rounded-2xl p-3 border border-[#ECE4F6]">
                <p className="text-[10px] font-bold uppercase text-[#8C7FA3]">Location</p>
                <p className="text-xs font-semibold text-[#24193A] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7C4DFF]" />
                  {selectedMember.location}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-3 border border-[#ECE4F6]">
                <p className="text-[10px] font-bold uppercase text-[#8C7FA3]">Birthday</p>
                <p className="text-xs font-semibold text-[#24193A] mt-0.5 flex items-center gap-1">
                  <Cake className="w-3.5 h-3.5 text-rose-500" />
                  {selectedMember.birthday}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-3.5 border border-[#ECE4F6]">
                <p className="text-[10px] font-bold uppercase text-[#8C7FA3] mb-1">About</p>
                <p className="text-xs text-[#3A2D54] leading-relaxed">{selectedMember.bio}</p>
              </div>

              <div className="bg-gradient-to-br from-[#F3EEFA] to-[#FAF7F2] rounded-2xl p-3.5 border border-[#E8DDF7]">
                <p className="text-[10px] font-bold uppercase text-[#6D3FE0] mb-1 flex items-center gap-1">
                  <Heart className="w-3 h-3 fill-[#6D3FE0]" /> Favorite Family Memory
                </p>
                <p className="text-xs text-[#3A2D54] leading-relaxed">
                  {selectedMember.favoriteMemory}
                </p>
              </div>
            </div>

            {!selectedMember.isCurrentUser && (
              <button
                type="button"
                onClick={() => {
                  const id = selectedMember.id;
                  setSelectedMember(null);
                  onMessageMember(id);
                }}
                className="w-full mt-4 py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Send Message to {selectedMember.firstName}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Add Family Member Modal */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 bg-[#1B122C]/65 backdrop-blur-sm flex items-end justify-center animate-screen-in">
          <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-7 shadow-2xl max-h-[90%] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#7C4DFF]" />
                <h3 className="text-sm font-bold text-[#24193A]">Add Family Member</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-3">
              <div>
                <p className="text-[11px] font-semibold text-[#5C4B7D] mb-1.5">Choose Portrait</p>
                <div className="flex items-center gap-2.5">
                  {AVATAR_CHOICES.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setAvatar(url)}
                      className={`rounded-2xl p-0.5 transition-all cursor-pointer ${
                        avatar === url ? 'ring-2 ring-[#6D3FE0] scale-105' : 'opacity-70'
                      }`}
                    >
                      <img src={url} alt="Avatar option" className="w-12 h-12 rounded-xl object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name (e.g., Hannah Thompson)"
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="Relationship"
                  className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
                />
                <input
                  type="text"
                  value={roleBadge}
                  onChange={(e) => setRoleBadge(e.target.value)}
                  placeholder="Fun Badge (e.g., Chef)"
                  className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, State"
                  className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
                />
                <input
                  type="text"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  placeholder="Birthday (e.g., May 14)"
                  className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
                />
              </div>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Short bio or favorite hobby..."
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30 resize-none"
              />

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Invite to FamilyCircle
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

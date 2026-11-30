import React, { useRef, useState } from 'react';
import { X, ImagePlus, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PostComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated?: () => void;
}

const SAMPLE_TAGS = ['Family Update', 'Sunday Dinner', 'Memory', 'Milestone', 'Weekend'];

export const PostComposerModal: React.FC<PostComposerModalProps> = ({
  isOpen,
  onClose,
  onPostCreated,
}) => {
  const { createPost, getMember } = useApp();
  const belinda = getMember('belinda');
  const [content, setContent] = useState('');
  const [location, setLocation] = useState('Savannah, GA');
  const [tag, setTag] = useState('Family Update');
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !imagePreview) return;
    createPost(
      content.trim() || 'Shared a new family moment 💜',
      imagePreview,
      location.trim() || 'Savannah, GA',
      tag
    );
    setContent('');
    setImagePreview(undefined);
    onClose();
    onPostCreated?.();
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#1B122C]/45 backdrop-blur-sm flex items-end justify-center animate-screen-in">
      <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-7 shadow-2xl border-t border-white/60 max-h-[88%] overflow-y-auto no-scrollbar">
        <div className="w-10 h-1 rounded-full bg-[#DFD5EE] mx-auto mb-4" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <img
              src={belinda.avatar}
              alt={belinda.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#E8DDF7]"
            />
            <div>
              <h3 className="text-sm font-bold text-[#24193A]">Share with FamilyCircle</h3>
              <p className="text-[11px] text-[#7A6C94]">Visible only to the Thompson Circle</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center hover:bg-[#E8DDF7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            placeholder="What's happening in your day, Belinda?"
            className="w-full rounded-2xl bg-[#FAF7F2] border border-[#E8DDF7] p-3.5 text-sm text-[#24193A] placeholder:text-[#9D8FB5] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30 resize-none"
          />

          {imagePreview && (
            <div className="relative rounded-2xl overflow-hidden border border-[#E8DDF7]">
              <img
                src={imagePreview}
                alt="Upload preview"
                className="w-full h-44 object-cover"
              />
              <button
                type="button"
                onClick={() => setImagePreview(undefined)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Tag selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#7C4DFF] shrink-0 mr-1" />
            {SAMPLE_TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  tag === t
                    ? 'bg-[#6D3FE0] text-white shadow-sm'
                    : 'bg-[#F3EEFA] text-[#655485] hover:bg-[#E8DDF7]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2 bg-[#F3EEFA]/70 rounded-xl px-3 py-2 border border-[#E8DDF7]">
              <MapPin className="w-3.5 h-3.5 text-[#7C4DFF] shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Add location"
                className="w-full bg-transparent text-xs text-[#24193A] focus:outline-none"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F3EEFA] text-[#5B2EC4] text-xs font-semibold hover:bg-[#E8DDF7] cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              Photo
            </button>
          </div>

          <button
            type="submit"
            disabled={!content.trim() && !imagePreview}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-sm font-bold shadow-[0_10px_22px_-6px_rgba(109,63,224,0.5)] disabled:opacity-45 hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
          >
            Share Post
          </button>
        </form>
      </div>
    </div>
  );
};

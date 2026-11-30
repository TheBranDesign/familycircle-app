import React, { useRef, useState } from 'react';
import { Upload, Heart, X, FolderHeart, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FamilyPhoto } from '../types';

const ALBUMS: Array<'All' | FamilyPhoto['album']> = [
  'All',
  'Holiday Gatherings',
  'Sunday Dinners',
  'Family Trips',
  'Everyday Joy',
];

export const PhotosScreen: React.FC = () => {
  const { state, getMember, addPhoto, likePhoto } = useApp();
  const [selectedAlbum, setSelectedAlbum] = useState<'All' | FamilyPhoto['album']>('All');
  const [viewerPhoto, setViewerPhoto] = useState<FamilyPhoto | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploadAlbum, setUploadAlbum] = useState<FamilyPhoto['album']>('Everyday Joy');
  const fileRef = useRef<HTMLInputElement>(null);

  const filteredPhotos =
    selectedAlbum === 'All'
      ? state.photos
      : state.photos.filter((p) => p.album === selectedAlbum);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadPreview) return;
    addPhoto({
      url: uploadPreview,
      caption: uploadCaption.trim() || 'A special moment with the Thompsons',
      album: uploadAlbum,
      uploadedById: 'belinda',
      date: 'Today',
    });
    setUploadPreview(null);
    setUploadCaption('');
  };

  const activeViewerPhoto = viewerPhoto
    ? state.photos.find((p) => p.id === viewerPhoto.id) || viewerPhoto
    : null;

  return (
    <div className="flex-1 flex flex-col min-h-0 animate-screen-in">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#ECE4F6] shrink-0 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C4DFF]">
              {state.photos.length} Shared Memories
            </p>
            <h1 className="font-serif-display text-[22px] font-semibold text-[#24193A]">
              Family Gallery
            </h1>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold shadow-sm hover:brightness-105 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload
          </button>
        </div>

        {/* Album Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {ALBUMS.map((album) => (
            <button
              key={album}
              type="button"
              onClick={() => setSelectedAlbum(album)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedAlbum === album
                  ? 'bg-[#6D3FE0] text-white shadow-sm'
                  : 'bg-white text-[#5C4B7D] border border-[#E8DDF7]'
              }`}
            >
              {album}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
        {filteredPhotos.length === 0 ? (
          <div className="bg-white rounded-[28px] p-8 text-center border border-[#ECE4F6] mt-4">
            <FolderHeart className="w-10 h-10 text-[#9D8FB5] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#24193A]">No photos in this album yet</p>
            <p className="text-xs text-[#7A6C94] mt-1">
              Tap Upload to add a cherished memory.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filteredPhotos.map((photo, idx) => {
              const uploader = getMember(photo.uploadedById);
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setViewerPhoto(photo)}
                  className={`relative rounded-2xl overflow-hidden bg-white border border-white shadow-sm group cursor-pointer ${
                    idx === 0 ? 'col-span-2 h-48' : 'h-40'
                  }`}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-2.5 text-left">
                    <p className="text-[11px] font-semibold text-white line-clamp-1">
                      {photo.caption}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-white/80 mt-0.5">
                      <span>by {uploader.firstName}</span>
                      <span className="flex items-center gap-0.5">
                        <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                        {photo.likes}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Upload Preview Modal */}
      {uploadPreview && (
        <div className="absolute inset-0 z-50 bg-[#1B122C]/55 backdrop-blur-sm flex items-end justify-center animate-screen-in">
          <div className="w-full bg-[#FFFDF9] rounded-t-[32px] p-5 pb-7 shadow-2xl max-h-[90%] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#7C4DFF]" />
                <h3 className="text-sm font-bold text-[#24193A]">Preview &amp; Save Photo</h3>
              </div>
              <button
                type="button"
                onClick={() => setUploadPreview(null)}
                className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#5C4B7D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmUpload} className="space-y-3">
              <img
                src={uploadPreview}
                alt="Upload preview"
                className="w-full h-52 object-cover rounded-2xl border border-[#E8DDF7]"
              />
              <input
                type="text"
                value={uploadCaption}
                onChange={(e) => setUploadCaption(e.target.value)}
                placeholder="Add a caption for your family..."
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
              />
              <select
                value={uploadAlbum}
                onChange={(e) => setUploadAlbum(e.target.value as FamilyPhoto['album'])}
                className="w-full rounded-xl bg-white border border-[#E8DDF7] px-3.5 py-2.5 text-xs text-[#24193A] focus:outline-none"
              >
                {ALBUMS.filter((a) => a !== 'All').map((a) => (
                  <option key={a} value={a}>
                    Album: {a}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7C4DFF] to-[#5B2EC4] text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Save to Family Gallery
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Full-Screen Photo Viewer */}
      {activeViewerPhoto && (
        <div className="absolute inset-0 z-50 bg-[#120C1E] text-white flex flex-col justify-between animate-pop-in">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold">
              {activeViewerPhoto.album}
            </span>
            <button
              type="button"
              onClick={() => setViewerPhoto(null)}
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center px-3 overflow-hidden">
            <img
              src={activeViewerPhoto.url}
              alt={activeViewerPhoto.caption}
              className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>

          <div className="p-5 bg-gradient-to-t from-black/80 to-transparent space-y-2">
            <p className="text-sm font-semibold leading-snug">{activeViewerPhoto.caption}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={getMember(activeViewerPhoto.uploadedById).avatar}
                  alt="Uploader"
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-white/40"
                />
                <div className="text-[11px] text-white/80">
                  <span>{getMember(activeViewerPhoto.uploadedById).name}</span>
                  <span className="mx-1.5">•</span>
                  <span>{activeViewerPhoto.date}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => likePhoto(activeViewerPhoto.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
                {activeViewerPhoto.likes}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

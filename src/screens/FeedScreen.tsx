import React, { useState } from 'react';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Send,
  Pencil,
  Trash2,
  MapPin,
  Plus,
  Check,
  X,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface FeedScreenProps {
  onBack: () => void;
  onOpenComposer: () => void;
}

export const FeedScreen: React.FC<FeedScreenProps> = ({ onBack, onOpenComposer }) => {
  const { state, getMember, toggleLikePost, addComment, editPost, deletePost } = useApp();
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [justLikedId, setJustLikedId] = useState<string | null>(null);

  const handleLike = (postId: string) => {
    setJustLikedId(postId);
    toggleLikePost(postId);
    setTimeout(() => setJustLikedId(null), 400);
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[postId] || '';
    if (!text.trim()) return;
    addComment(postId, text);
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const startEdit = (postId: string, currentContent: string) => {
    setEditingPostId(postId);
    setEditText(currentContent);
  };

  const saveEdit = (postId: string) => {
    if (!editText.trim()) return;
    editPost(postId, editText.trim());
    setEditingPostId(null);
    setEditText('');
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 animate-screen-in">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#ECE4F6] shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-2xl bg-white border border-[#ECE4F6] flex items-center justify-center text-[#4F3E6E] hover:bg-[#F3EEFA] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-serif-display text-lg font-semibold text-[#24193A]">
              Family Feed
            </h1>
            <p className="text-[11px] text-[#7A6C94]">Moments from your circle</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenComposer}
          className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#6D3FE0] text-white text-xs font-bold shadow-sm hover:brightness-105 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Post
        </button>
      </div>

      {/* Posts List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
        {state.posts.length === 0 ? (
          <div className="bg-white rounded-[28px] p-8 text-center border border-[#ECE4F6] mt-6">
            <div className="w-12 h-12 rounded-2xl bg-[#F3EEFA] text-[#6D3FE0] flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-[#24193A]">No family updates yet</h3>
            <p className="text-xs text-[#7A6C94] mt-1 mb-4">
              Be the first to share a warm update or photo with the Thompsons.
            </p>
            <button
              type="button"
              onClick={onOpenComposer}
              className="px-4 py-2.5 rounded-xl bg-[#6D3FE0] text-white text-xs font-bold cursor-pointer"
            >
              Create First Post
            </button>
          </div>
        ) : (
          state.posts.map((post) => {
            const author = getMember(post.authorId);
            const isBelinda = post.authorId === 'belinda';
            const isLiked = post.likes.includes('belinda');
            const isEditing = editingPostId === post.id;

            return (
              <article
                key={post.id}
                className="bg-white rounded-[24px] p-4 border border-[#ECE4F6] shadow-[0_10px_28px_-14px_rgba(74,47,128,0.14)] space-y-3"
              >
                {/* Author Row */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={author.avatar}
                      alt={author.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-[#F3EEFA]"
                    />
                    <div>
                      <div className="flex items-center flex-wrap gap-1.5">
                        <p className="text-xs font-bold text-[#24193A] whitespace-nowrap">{author.name}</p>
                        {post.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-[#F3EEFA] text-[#6D3FE0] text-[9px] font-bold whitespace-nowrap">
                            {post.tag}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#8C7FA3] mt-0.5">
                        <span>{post.timestamp}</span>
                        {post.location && (
                          <>
                            <span>•</span>
                            <MapPin className="w-2.5 h-2.5 inline" />
                            <span>{post.location}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {isBelinda && !isEditing && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(post.id, post.content)}
                        aria-label="Edit post"
                        className="w-7 h-7 rounded-lg bg-[#FAF7F2] text-[#655485] hover:bg-[#EFE8FC] flex items-center justify-center cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePost(post.id)}
                        aria-label="Delete post"
                        className="w-7 h-7 rounded-lg bg-[#FAF7F2] text-rose-500 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Content or Edit Mode */}
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      rows={3}
                      className="w-full rounded-xl bg-[#FAF7F2] border border-[#D8C8F2] p-2.5 text-xs text-[#24193A] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPostId(null)}
                        className="px-3 py-1.5 rounded-lg bg-[#F3EEFA] text-[#5C4B7D] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3 h-3" /> Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEdit(post.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#6D3FE0] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3 h-3" /> Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-[13px] text-[#33264B] leading-relaxed">{post.content}</p>
                )}

                {post.image && (
                  <img
                    src={post.image}
                    alt="Post attachment"
                    className="w-full h-48 object-cover rounded-2xl border border-[#F3EEFA]"
                  />
                )}

                {/* Engagement Bar */}
                <div className="flex items-center justify-between pt-2 border-t border-[#F4EFFA]">
                  <button
                    type="button"
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      isLiked ? 'text-[#E86A8D]' : 'text-[#7A6C94] hover:text-[#E86A8D]'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isLiked ? 'fill-[#E86A8D]' : ''} ${
                        justLikedId === post.id ? 'animate-heartbeat' : ''
                      }`}
                    />
                    <span>{post.likes.length}</span>
                    <span className="font-medium">
                      {post.likes.length === 1 ? 'Like' : 'Likes'}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7A6C94]">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments.length}</span>
                    <span className="font-medium">
                      {post.comments.length === 1 ? 'Comment' : 'Comments'}
                    </span>
                  </div>
                </div>

                {/* Comments */}
                {post.comments.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {post.comments.map((c) => {
                      const commenter = getMember(c.authorId);
                      return (
                        <div
                          key={c.id}
                          className="flex items-start gap-2 bg-[#FAF7F2] rounded-2xl p-2.5"
                        >
                          <img
                            src={commenter.avatar}
                            alt={commenter.firstName}
                            className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[11px] font-bold text-[#24193A]">
                                {commenter.firstName}
                              </p>
                              <span className="text-[9px] text-[#9D8FB5]">{c.timestamp}</span>
                            </div>
                            <p className="text-[11px] text-[#4A3B66] leading-snug mt-0.5">
                              {c.text}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Add Comment */}
                <form onSubmit={(e) => handleAddComment(post.id, e)} className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ''}
                    onChange={(e) =>
                      setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                    }
                    placeholder="Write a sweet reply..."
                    className="flex-1 bg-[#F3EEFA]/65 border border-[#E8DDF7] rounded-xl px-3 py-2 text-xs text-[#24193A] placeholder:text-[#9D8FB5] focus:outline-none focus:ring-2 focus:ring-[#7C4DFF]/30"
                  />
                  <button
                    type="submit"
                    aria-label="Send comment"
                    className="w-8 h-8 rounded-xl bg-[#6D3FE0] text-white flex items-center justify-center shrink-0 hover:brightness-105 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};

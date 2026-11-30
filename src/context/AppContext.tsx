import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_APP_STATE } from '../data/seedData';
import type {
  AppState,
  FamilyEvent,
  FamilyMember,
  FamilyNote,
  FamilyPhoto,
  FamilyPost,
  UserPreferences,
} from '../types';

const STORAGE_KEY = 'familycircle_belinda_v1';

interface ToastState {
  id: number;
  message: string;
}

interface AppContextValue {
  state: AppState;
  toast: ToastState | null;
  showToast: (message: string) => void;
  loginDemo: () => void;
  logout: () => void;
  resetDemoData: () => void;
  createPost: (content: string, image?: string, location?: string, tag?: string) => void;
  editPost: (postId: string, content: string) => void;
  deletePost: (postId: string) => void;
  toggleLikePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  addMember: (member: Omit<FamilyMember, 'id'>) => void;
  addPhoto: (photo: Omit<FamilyPhoto, 'id' | 'likes'>) => void;
  likePhoto: (photoId: string) => void;
  sendMessage: (chatId: string, text: string) => void;
  markChatRead: (chatId: string) => void;
  createEvent: (event: Omit<FamilyEvent, 'id'>) => void;
  deleteEvent: (eventId: string) => void;
  addNote: (note: Omit<FamilyNote, 'id' | 'updatedAt'>) => void;
  deleteNote: (noteId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateBelindaProfile: (updates: Partial<FamilyMember>) => void;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  getMember: (id: string) => FamilyMember;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as AppState;
      }
    } catch {
      // Fallback to initial state
    }
    return INITIAL_APP_STATE;
  });

  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors for large base64 images
    }
  }, [state]);

  const showToast = (message: string) => {
    setToast({ id: Date.now(), message });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const getMember = (id: string): FamilyMember => {
    return (
      state.members.find((m) => m.id === id) || {
        id: 'unknown',
        name: 'Family Member',
        firstName: 'Family',
        relationship: 'Relative',
        roleBadge: 'Member',
        avatar: INITIAL_APP_STATE.members[0].avatar,
        location: 'Savannah, GA',
        birthday: 'Jan 1',
        bio: '',
        favoriteMemory: '',
      }
    );
  };

  const loginDemo = () => {
    setState((prev) => ({ ...prev, isAuthenticated: true }));
    showToast('Welcome Home, Belinda!');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...INITIAL_APP_STATE, isAuthenticated: true });
    showToast('Demo data refreshed');
  };

  const createPost = (content: string, image?: string, location?: string, tag?: string) => {
    const newPost: FamilyPost = {
      id: `post-${Date.now()}`,
      authorId: 'belinda',
      content,
      image,
      location: location || 'Savannah, GA',
      timestamp: 'Just now',
      tag: tag || 'Family Update',
      likes: [],
      comments: [],
    };
    setState((prev) => ({ ...prev, posts: [newPost, ...prev.posts] }));
    showToast('Post shared with your family circle');
  };

  const editPost = (postId: string, content: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === postId ? { ...p, content } : p)),
    }));
    showToast('Post updated');
  };

  const deletePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }));
    showToast('Post removed');
  };

  const toggleLikePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== postId) return p;
        const liked = p.likes.includes('belinda');
        return {
          ...p,
          likes: liked ? p.likes.filter((id) => id !== 'belinda') : [...p.likes, 'belinda'],
        };
      }),
    }));
  };

  const addComment = (postId: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorId: 'belinda',
                  text: text.trim(),
                  timestamp: 'Just now',
                },
              ],
            }
          : p
      ),
    }));
    showToast('Comment added');
  };

  const addMember = (member: Omit<FamilyMember, 'id'>) => {
    const newMember: FamilyMember = {
      ...member,
      id: `member-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      members: [...prev.members, newMember],
    }));
    showToast(`${member.firstName} added to your Family Circle`);
  };

  const addPhoto = (photo: Omit<FamilyPhoto, 'id' | 'likes'>) => {
    const newPhoto: FamilyPhoto = {
      ...photo,
      id: `ph-${Date.now()}`,
      likes: 1,
    };
    setState((prev) => ({
      ...prev,
      photos: [newPhoto, ...prev.photos],
    }));
    showToast('Photo added to the family gallery');
  };

  const likePhoto = (photoId: string) => {
    setState((prev) => ({
      ...prev,
      photos: prev.photos.map((ph) =>
        ph.id === photoId ? { ...ph, likes: ph.likes + 1 } : ph
      ),
    }));
  };

  const sendMessage = (chatId: string, text: string) => {
    if (!text.trim()) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const msgId = `m-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              unreadCount: 0,
              messages: [
                ...c.messages,
                {
                  id: msgId,
                  senderId: 'belinda',
                  text: text.trim(),
                  timestamp: nowTime,
                },
              ],
            }
          : c
      ),
    }));

    // Subtle realistic demo reply
    const targetChat = state.chats.find((c) => c.id === chatId);
    if (targetChat) {
      const responderId =
        targetChat.participantIds.find((id) => id !== 'belinda') || 'marcus';
      const replies = [
        'Love that! See you soon 💜',
        'Sounds wonderful, Belinda!',
        'Count us in! Just let us know what to bring.',
        'So sweet — can’t wait for everyone to be together!',
      ];
      const replyText = replies[Math.floor(Math.random() * replies.length)];
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          chats: prev.chats.map((c) =>
            c.id === chatId
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      id: `m-reply-${Date.now()}`,
                      senderId: responderId,
                      text: replyText,
                      timestamp: new Date().toLocaleTimeString([], {
                        hour: 'numeric',
                        minute: '2-digit',
                      }),
                    },
                  ],
                }
              : c
          ),
        }));
      }, 1100);
    }
  };

  const markChatRead = (chatId: string) => {
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c)),
    }));
  };

  const createEvent = (event: Omit<FamilyEvent, 'id'>) => {
    const newEvent: FamilyEvent = {
      ...event,
      id: `ev-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      events: [...prev.events, newEvent].sort((a, b) => a.date.localeCompare(b.date)),
    }));
    showToast(`Event "${event.title}" added to calendar`);
  };

  const deleteEvent = (eventId: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== eventId),
    }));
    showToast('Event removed');
  };

  const addNote = (note: Omit<FamilyNote, 'id' | 'updatedAt'>) => {
    const newNote: FamilyNote = {
      ...note,
      id: `n-${Date.now()}`,
      updatedAt: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      notes: [newNote, ...prev.notes],
    }));
    showToast('Family note saved');
  };

  const deleteNote = (noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
    showToast('Note deleted');
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('All notifications marked as read');
  };

  const updateBelindaProfile = (updates: Partial<FamilyMember>) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === 'belinda' ? { ...m, ...updates } : m)),
    }));
    showToast('Profile updated');
  };

  const updatePreferences = (updates: Partial<UserPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...updates },
    }));
  };

  return (
    <AppContext.Provider
      value={{
        state,
        toast,
        showToast,
        loginDemo,
        logout,
        resetDemoData,
        createPost,
        editPost,
        deletePost,
        toggleLikePost,
        addComment,
        addMember,
        addPhoto,
        likePhoto,
        sendMessage,
        markChatRead,
        createEvent,
        deleteEvent,
        addNote,
        deleteNote,
        markNotificationRead,
        markAllNotificationsRead,
        updateBelindaProfile,
        updatePreferences,
        getMember,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};

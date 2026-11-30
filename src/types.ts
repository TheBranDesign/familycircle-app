export type TabId = 'home' | 'family' | 'photos' | 'chat' | 'profile';

export type SubScreenId =
  | 'none'
  | 'feed'
  | 'calendar'
  | 'info'
  | 'notifications'
  | 'member-detail'
  | 'chat-thread';

export interface FamilyMember {
  id: string;
  name: string;
  firstName: string;
  relationship: string;
  roleBadge: string;
  avatar: string;
  location: string;
  birthday: string; // e.g., "Dec 14"
  bio: string;
  favoriteMemory: string;
  isCurrentUser?: boolean;
  statusText?: string;
}

export interface PostComment {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
}

export interface FamilyPost {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  location?: string;
  timestamp: string;
  likes: string[]; // member IDs
  comments: PostComment[];
  tag?: string;
}

export interface FamilyPhoto {
  id: string;
  url: string;
  caption: string;
  album: 'Holiday Gatherings' | 'Sunday Dinners' | 'Family Trips' | 'Everyday Joy';
  uploadedById: string;
  date: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  title: string;
  isGroup: boolean;
  participantIds: string[];
  avatar?: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface FamilyEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  category: 'Birthday' | 'Reunion' | 'Anniversary' | 'Dinner' | 'Activity';
  location: string;
  notes: string;
  attendeeIds: string[];
}

export interface FamilyNote {
  id: string;
  title: string;
  category: 'Announcement' | 'Shared Note' | 'Important Date' | 'Tradition';
  content: string;
  updatedBy: string;
  updatedAt: string;
  pinned?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'post' | 'like' | 'comment' | 'message' | 'birthday' | 'event';
  actorId: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  targetTab?: TabId;
  targetSubScreen?: SubScreenId;
}

export interface UserPreferences {
  pushNotifications: boolean;
  birthdayReminders: boolean;
  photoUploadAlerts: boolean;
  chatPreviews: boolean;
  weeklyDigest: boolean;
  privateCircleOnly: boolean;
}

export interface AppState {
  isAuthenticated: boolean;
  members: FamilyMember[];
  posts: FamilyPost[];
  photos: FamilyPhoto[];
  chats: ChatThread[];
  events: FamilyEvent[];
  notes: FamilyNote[];
  notifications: NotificationItem[];
  preferences: UserPreferences;
}

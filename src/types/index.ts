export type User = {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  username: string;
  status?: string;
  online?: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
  outgoing: boolean;
  read?: boolean;
  image?: string;
};

export type Chat = {
  id: string;
  type: 'private' | 'group' | 'channel';
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  pinned?: boolean;
  muted?: boolean;
  members?: string[];
  description?: string;
  subscribers?: number;
  publicLink?: string;
};

export type SharedMedia = {
  id: string;
  chatId: string;
  type: 'media' | 'file' | 'link';
  title: string;
  url?: string;
  image?: string;
  size?: string;
  date: string;
};

export type ThemeMode = 'light' | 'dark';

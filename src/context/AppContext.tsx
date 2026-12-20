import React, { createContext, useContext, useMemo, useState } from 'react';
import { Chat, Message, ThemeMode, User } from '../types';
import { INITIAL_CHATS, INITIAL_MESSAGES, CURRENT_USER, CONTACTS } from '../data/mockData';
import { ACCENTS, buildTheme, Theme } from '../theme/theme';

type AppContextType = {
  currentUser: User;
  contacts: User[];
  chats: Chat[];
  messages: Message[];
  theme: Theme;
  mode: ThemeMode;
  accentKey: keyof typeof ACCENTS;
  fontSize: number;
  setMode: (m: ThemeMode) => void;
  setAccent: (a: keyof typeof ACCENTS) => void;
  setFontSize: (s: number) => void;
  addMessage: (m: Message) => void;
  addChat: (c: Chat) => void;
  updateChat: (id: string, patch: Partial<Chat>) => void;
  markRead: (chatId: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [mode, setMode] = useState<ThemeMode>('light');
  const [accentKey, setAccentKey] = useState<keyof typeof ACCENTS>('blue');
  const [fontSize, setFontSize] = useState(15);

  const theme = useMemo(
    () => buildTheme(mode, ACCENTS[accentKey], fontSize),
    [mode, accentKey, fontSize]
  );

  const addMessage = (m: Message) => setMessages(prev => [...prev, m]);

  const addChat = (c: Chat) => setChats(prev => [c, ...prev]);

  const updateChat = (id: string, patch: Partial<Chat>) =>
    setChats(prev => prev.map(c => (c.id === id ? { ...c, ...patch } : c)));

  const markRead = (chatId: string) =>
    setChats(prev => prev.map(c => (c.id === chatId ? { ...c, unread: 0 } : c)));

  const value: AppContextType = {
    currentUser: CURRENT_USER,
    contacts: CONTACTS,
    chats,
    messages,
    theme,
    mode,
    accentKey,
    fontSize,
    setMode,
    setAccent: setAccentKey,
    setFontSize,
    addMessage,
    addChat,
    updateChat,
    markRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

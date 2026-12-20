import { User, Chat, Message, SharedMedia } from '../types';

export const CURRENT_USER: User = {
  id: 'me',
  name: 'Raed Rasheed',
  avatar: 'https://i.pravatar.cc/150?img=12',
  phone: '+962 7 9000 1234',
  username: '@raed_rasheed',
};

export const CONTACTS: User[] = [
  { id: 'u1', name: 'Ahmad Ali', avatar: 'https://i.pravatar.cc/150?img=1', phone: '+962 7 9111 1111', username: '@ahmad', online: true, status: 'online' },
  { id: 'u2', name: 'Sara Hassan', avatar: 'https://i.pravatar.cc/150?img=5', phone: '+962 7 9222 2222', username: '@sara', online: false, status: 'last seen recently' },
  { id: 'u3', name: 'Omar Khaled', avatar: 'https://i.pravatar.cc/150?img=3', phone: '+962 7 9333 3333', username: '@omar', online: true, status: 'online' },
  { id: 'u4', name: 'Lina Youssef', avatar: 'https://i.pravatar.cc/150?img=9', phone: '+962 7 9444 4444', username: '@lina', online: false, status: 'last seen today' },
];

export const INITIAL_CHATS: Chat[] = [
  { id: 'c1', type: 'private', name: 'Ahmad Ali', avatar: CONTACTS[0].avatar, lastMessage: 'See you tomorrow!', time: '10:45', unread: 2, pinned: true, members: ['u1'] },
  { id: 'c2', type: 'private', name: 'Sara Hassan', avatar: CONTACTS[1].avatar, lastMessage: 'Thanks!', time: '09:30', unread: 0, muted: true, members: ['u2'] },
  { id: 'c3', type: 'group', name: 'React Native Study', avatar: 'https://i.pravatar.cc/150?img=20', lastMessage: 'Omar: Great work!', time: 'Yesterday', unread: 5, members: ['u1', 'u2', 'u3'], description: 'Group for RN students.' },
  { id: 'c4', type: 'channel', name: 'Tech News', avatar: 'https://i.pravatar.cc/150?img=30', lastMessage: 'New update released', time: 'Mon', unread: 0, subscribers: 1240, publicLink: 't.me/technews', description: 'Daily tech updates.' },
];

export const INITIAL_MESSAGES: Message[] = [
  { id: 'm1', chatId: 'c1', senderId: 'u1', text: 'Hello Raed!', timestamp: '10:40', outgoing: false },
  { id: 'm2', chatId: 'c1', senderId: 'me', text: 'Hi Ahmad, how are you?', timestamp: '10:42', outgoing: true, read: true },
  { id: 'm3', chatId: 'c1', senderId: 'u1', text: 'See you tomorrow!', timestamp: '10:45', outgoing: false },
  { id: 'm4', chatId: 'c3', senderId: 'u3', text: 'Great work everyone!', timestamp: 'Yesterday', outgoing: false },
  { id: 'm5', chatId: 'c4', senderId: 'c4', text: 'New update released today.', timestamp: 'Mon', outgoing: false },
];

export const SHARED_MEDIA: SharedMedia[] = [
  { id: 's1', chatId: 'c1', type: 'media', title: 'Photo 1', image: 'https://picsum.photos/400/300?random=1', date: '10:40' },
  { id: 's2', chatId: 'c1', type: 'media', title: 'Photo 2', image: 'https://picsum.photos/400/300?random=2', date: '10:41' },
  { id: 's3', chatId: 'c1', type: 'file', title: 'Project.pdf', size: '1.2 MB', date: '10:42' },
  { id: 's4', chatId: 'c1', type: 'link', title: 'React Native Docs', url: 'https://reactnative.dev', date: '10:43' },
];

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Chat } from '../types';
import { useApp } from '../context/AppContext';
import { Avatar } from './Avatar';

export function ChatListItem({ chat, onPress }: { chat: Chat; onPress: () => void }) {
  const { theme } = useApp();
  return (
    <Pressable onPress={onPress} style={[styles.row, { borderBottomColor: theme.border }]}>
      <Avatar uri={chat.avatar} name={chat.name} size={54} />
      <View style={styles.middle}>
        <View style={styles.topRow}>
          <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
            {chat.pinned ? '📌 ' : ''}{chat.name}
            {chat.type === 'channel' ? ' 📢' : chat.type === 'group' ? ' 👥' : ''}
          </Text>
          <Text style={{ color: theme.secondaryText, fontSize: 12 }}>{chat.time}</Text>
        </View>
        <View style={styles.bottomRow}>
          <Text style={[styles.last, { color: theme.secondaryText }]} numberOfLines={1}>
            {chat.lastMessage}
          </Text>
          {chat.muted ? <Text style={{ color: theme.secondaryText }}>🔇</Text> : null}
          {chat.unread > 0 ? (
            <View style={[styles.badge, { backgroundColor: theme.accent }]}>
              <Text style={styles.badgeText}>{chat.unread}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  middle: { flex: 1, marginLeft: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  name: { fontSize: 16, fontWeight: '600', flex: 1, marginRight: 8 },
  last: { fontSize: 14, flex: 1, marginRight: 8 },
  badge: { minWidth: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});

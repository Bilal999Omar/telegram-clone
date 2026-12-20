import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { ChatListItem } from '../components/ChatListItem';

export default function ChatListScreen({ navigation }: any) {
  const { chats, theme, markRead } = useApp();

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Telegram</Text>
        <Pressable onPress={() => navigation.navigate('Search')}>
          <Text style={{ fontSize: 20 }}>🔍</Text>
        </Pressable>
      </View>

      <FlatList
        data={chats}
        keyExtractor={c => c.id}
        renderItem={({ item }) => (
          <ChatListItem
            chat={item}
            onPress={() => {
              markRead(item.id);
              if (item.type === 'private') navigation.navigate('PrivateChat', { chatId: item.id });
              else if (item.type === 'group') navigation.navigate('GroupChat', { chatId: item.id });
              else navigation.navigate('ChannelFeed', { chatId: item.id });
            }}
          />
        )}
      />

      <Pressable
        style={[styles.fab, { backgroundColor: theme.accent }]}
        onPress={() => navigation.navigate('NewMessage')}
      >
        <Text style={{ color: '#fff', fontSize: 26, lineHeight: 28 }}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 20, fontWeight: '700' },
  fab: { position: 'absolute', right: 20, bottom: 24, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', elevation: 4 },
});

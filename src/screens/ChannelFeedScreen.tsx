import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function ChannelFeedScreen({ route, navigation }: any) {
  const { chatId } = route.params;
  const { chats, messages, theme } = useApp();
  const chat = chats.find(c => c.id === chatId);
  const posts = messages.filter(m => m.chatId === chatId);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Pressable
        style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}
        onPress={() => navigation.navigate('ChannelInformation', { chatId })}
      >
        <Avatar uri={chat?.avatar} name={chat?.name || 'C'} size={36} />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '600' }}>{chat?.name}</Text>
          <Text style={{ color: theme.secondaryText, fontSize: 12 }}>{chat?.subscribers} subscribers</Text>
        </View>
      </Pressable>

      <FlatList
        data={posts}
        keyExtractor={p => p.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <View style={[styles.post, { backgroundColor: theme.surface }]}>
            {item.image ? <Image source={{ uri: item.image }} style={{ width: '100%', height: 180, borderRadius: 8, marginBottom: 8 }} /> : null}
            <Text style={{ color: theme.text, fontSize: theme.fontSize }}>{item.text}</Text>
            <Text style={{ color: theme.secondaryText, fontSize: 12, marginTop: 8 }}>
              {item.timestamp} · 👁 120 · 👍 15
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  post: { padding: 14, borderRadius: 12, marginBottom: 12 },
});

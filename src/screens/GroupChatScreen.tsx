import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { MessageBubble } from '../components/MessageBubble';
import { Avatar } from '../components/Avatar';
import { Message } from '../types';

export default function GroupChatScreen({ route, navigation }: any) {
  const { chatId } = route.params;
  const { chats, contacts, messages, addMessage, updateChat, theme } = useApp();
  const chat = chats.find(c => c.id === chatId);
  const chatMessages = messages.filter(m => m.chatId === chatId);
  const [text, setText] = useState('');

  const send = () => {
    if (!text.trim()) return;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const trimmed = text.trim();
    const msg: Message = {
      id: 'm' + Date.now(), chatId, senderId: 'me', text: trimmed,
      timestamp,
      outgoing: true,
    };
    addMessage(msg);
    updateChat(chatId, { lastMessage: `You: ${trimmed}`, time: timestamp });
    setText('');
  };

  const senderName = (id: string) => contacts.find(c => c.id === id)?.name || (id === 'me' ? 'You' : 'Member');

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Pressable
        style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}
        onPress={() => navigation.navigate('GroupInformation', { chatId })}
      >
        <Avatar uri={chat?.avatar} name={chat?.name || 'G'} size={36} />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '600' }}>{chat?.name}</Text>
          <Text style={{ color: theme.secondaryText, fontSize: 12 }}>{chat?.members?.length || 0} members</Text>
        </View>
      </Pressable>

      <FlatList
        data={chatMessages}
        keyExtractor={m => m.id}
        renderItem={({ item }) => (
          <MessageBubble message={item} senderName={item.outgoing ? undefined : senderName(item.senderId)} />
        )}
        contentContainerStyle={{ paddingVertical: 12 }}
      />

      <View style={[styles.inputRow, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder="Message group..."
          placeholderTextColor={theme.secondaryText}
          value={text}
          onChangeText={setText}
        />
        <Pressable style={[styles.send, { backgroundColor: theme.accent }]} onPress={send}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  inputRow: { flexDirection: 'row', padding: 8, alignItems: 'center', borderTopWidth: 1 },
  input: { flex: 1, paddingHorizontal: 12, fontSize: 15 },
  send: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
});

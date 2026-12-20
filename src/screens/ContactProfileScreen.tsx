import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';
import { Chat } from '../types';

export default function ContactProfileScreen({ route, navigation }: any) {
  const { contactId } = route.params;
  const { chats, contacts, addChat, theme } = useApp();
  const contact = contacts.find(c => c.id === contactId);

  if (!contact) return <Text style={{ color: theme.text, padding: 20 }}>Not found</Text>;

  const existingChat = chats.find(c => c.type === 'private' && c.members?.includes(contact.id));

  const openChat = () => {
    if (existingChat) {
      navigation.navigate('PrivateChat', { chatId: existingChat.id });
      return;
    }
    const newChat: Chat = {
      id: 'c_' + contact.id + '_' + Date.now(),
      type: 'private',
      name: contact.name,
      avatar: contact.avatar,
      lastMessage: '',
      time: 'now',
      unread: 0,
      members: [contact.id],
    };
    addChat(newChat);
    navigation.navigate('PrivateChat', { chatId: newChat.id });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.top, { backgroundColor: theme.surface }]}>
        <Avatar uri={contact.avatar} name={contact.name} size={90} />
        <Text style={[styles.name, { color: theme.text }]}>{contact.name}</Text>
        <Text style={{ color: theme.secondaryText, fontSize: 14 }}>{contact.username}</Text>
      </View>

      <View style={{ padding: 16 }}>
        <Text style={{ color: theme.secondaryText, fontSize: 12, marginBottom: 4 }}>PHONE</Text>
        <Text style={{ color: theme.text, fontSize: 16, marginBottom: 16 }}>{contact.phone}</Text>

        <Text style={{ color: theme.secondaryText, fontSize: 12, marginBottom: 4 }}>STATUS</Text>
        <Text style={{ color: theme.text, fontSize: 16, marginBottom: 16 }}>{contact.status}</Text>

        <Pressable
          style={[styles.btn, { backgroundColor: theme.accent }]}
          onPress={openChat}
        >
          <Text style={{ color: '#fff', fontWeight: '700' }}>Send Message</Text>
        </Pressable>

        <Pressable
          style={[styles.btnOutline, { borderColor: theme.accent }]}
          onPress={() => navigation.navigate('SharedMedia', { chatId: existingChat?.id ?? '', contactName: contact.name })}
        >
          <Text style={{ color: theme.accent, fontWeight: '700' }}>Shared Media</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'center', paddingVertical: 32 },
  name: { fontSize: 22, fontWeight: '700', marginTop: 12 },
  btn: { padding: 14, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  btnOutline: { padding: 14, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
});

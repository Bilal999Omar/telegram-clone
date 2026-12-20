import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Chat } from '../types';

export default function NewChannelScreen({ navigation }: any) {
  const { theme, addChat } = useApp();
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');
  const [desc, setDesc] = useState('');
  const [link, setLink] = useState('');

  const create = () => {
    const newChat: Chat = {
      id: 'ch' + Date.now(),
      type: 'channel',
      name: name.trim() || 'My Channel',
      avatar: photo.trim() || `https://i.pravatar.cc/150?u=ch${Date.now()}`,
      lastMessage: 'Channel created',
      time: 'now',
      unread: 0,
      subscribers: 1,
      description: desc,
      publicLink: link || 'mychannel',
    };
    addChat(newChat);
    navigation.navigate('MainTabs');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.label, { color: theme.secondaryText }]}>CHANNEL PHOTO URL</Text>
      <TextInput style={[styles.input, { color: theme.text, borderColor: theme.border }]} placeholder="https://..." placeholderTextColor={theme.secondaryText} value={photo} onChangeText={setPhoto} />
      <Text style={[styles.label, { color: theme.secondaryText }]}>CHANNEL NAME</Text>
      <TextInput style={[styles.input, { color: theme.text, borderColor: theme.border }]} placeholder="Name" placeholderTextColor={theme.secondaryText} value={name} onChangeText={setName} />
      <Text style={[styles.label, { color: theme.secondaryText }]}>DESCRIPTION</Text>
      <TextInput style={[styles.input, { color: theme.text, borderColor: theme.border }]} placeholder="Description" placeholderTextColor={theme.secondaryText} value={desc} onChangeText={setDesc} />
      <Text style={[styles.label, { color: theme.secondaryText }]}>PUBLIC LINK (t.me/...)</Text>
      <TextInput style={[styles.input, { color: theme.text, borderColor: theme.border }]} placeholder="mychannel" placeholderTextColor={theme.secondaryText} value={link} onChangeText={setLink} />

      <TouchableOpacity style={[styles.btn, { backgroundColor: theme.accent }]} onPress={create}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>Create Channel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 40 },
  label: { fontSize: 12, marginBottom: 6, marginTop: 12 },
  input: { borderWidth: 1, borderRadius: 10, padding: 14, fontSize: 16 },
  btn: { marginTop: 24, padding: 16, borderRadius: 12, alignItems: 'center' },
});

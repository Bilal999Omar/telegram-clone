import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Chat } from '../types';

export default function NewGroupDetailsScreen({ route, navigation }: any) {
  const { members } = route.params;
  const { theme, addChat } = useApp();
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');

  const create = () => {
    const newChat: Chat = {
      id: 'g' + Date.now(),
      type: 'group',
      name: name.trim() || 'New Group',
      avatar: photo || `https://i.pravatar.cc/150?u=${Date.now()}`,
      lastMessage: 'Group created',
      time: 'now',
      unread: 0,
      members,
    };
    addChat(newChat);
    navigation.navigate('MainTabs');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.label, { color: theme.secondaryText }]}>GROUP PHOTO URL</Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        placeholder="https://..."
        placeholderTextColor={theme.secondaryText}
        value={photo}
        onChangeText={setPhoto}
      />
      <Text style={[styles.label, { color: theme.secondaryText }]}>GROUP NAME</Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        placeholder="Enter group name"
        placeholderTextColor={theme.secondaryText}
        value={name}
        onChangeText={setName}
      />
      <Text style={{ color: theme.secondaryText, marginTop: 12 }}>Selected: {members.length} members</Text>
      <TouchableOpacity style={[styles.btn, { backgroundColor: theme.accent }]} onPress={create}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>Create Group</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 40 },
  label: { fontSize: 12, marginBottom: 6, marginTop: 16 },
  input: { borderWidth: 1, borderRadius: 10, padding: 14, fontSize: 16 },
  btn: { marginTop: 24, padding: 16, borderRadius: 12, alignItems: 'center' },
});

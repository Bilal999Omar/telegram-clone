import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, SectionList, Pressable } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function GlobalSearchScreen({ navigation }: any) {
  const { chats, contacts, theme } = useApp();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const chatResults = chats.filter(c => c.name.toLowerCase().includes(q));
  const contactResults = contacts.filter(c => c.name.toLowerCase().includes(q));

  const sections = [
    { title: 'Chats', data: chatResults.map(c => ({ ...c, kind: 'chat' })) },
    { title: 'Contacts', data: contactResults.map(c => ({ ...c, kind: 'contact' })) },
  ].filter(s => s.data.length > 0);

  if (!q) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <TextInput
          autoFocus
          style={[styles.input, { color: theme.text, borderColor: theme.border }]}
          placeholder="Search chats and contacts..."
          placeholderTextColor={theme.secondaryText}
          value={query}
          onChangeText={setQuery}
        />
        <Text style={{ color: theme.secondaryText, textAlign: 'center', marginTop: 40 }}>
          Start typing to search...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <TextInput
        autoFocus
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        placeholder="Search chats and contacts..."
        placeholderTextColor={theme.secondaryText}
        value={query}
        onChangeText={setQuery}
      />
      <SectionList
        sections={sections}
        keyExtractor={(item: any, i) => item.id + i}
        renderSectionHeader={({ section }) => (
          <Text style={{ color: theme.accent, fontWeight: '700', marginTop: 12, marginBottom: 4 }}>{section.title}</Text>
        )}
        renderItem={({ item }: any) => (
          <Pressable
            style={[styles.item, { borderBottomColor: theme.border }]}
            onPress={() => {
              if (item.kind === 'chat') {
                if (item.type === 'private') navigation.navigate('PrivateChat', { chatId: item.id });
                else if (item.type === 'group') navigation.navigate('GroupChat', { chatId: item.id });
                else navigation.navigate('ChannelFeed', { chatId: item.id });
              } else {
                navigation.navigate('ContactProfile', { contactId: item.id });
              }
            }}
          >
            <Avatar uri={item.avatar} name={item.name} size={40} />
            <Text style={{ color: theme.text, marginLeft: 12, fontSize: 16 }}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 60 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 12 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
});

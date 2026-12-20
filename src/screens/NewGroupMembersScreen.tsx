import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function NewGroupMembersScreen({ navigation }: any) {
  const { contacts, theme } = useApp();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

  const filtered = contacts.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        placeholder="Search contacts..."
        placeholderTextColor={theme.secondaryText}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filtered}
        keyExtractor={c => c.id}
        renderItem={({ item }) => {
          const isSel = selected.includes(item.id);
          return (
            <Pressable
              style={[styles.row, { borderBottomColor: theme.border, backgroundColor: isSel ? theme.accent + '22' : 'transparent' }]}
              onPress={() => toggle(item.id)}
            >
              <Avatar uri={item.avatar} name={item.name} size={40} />
              <Text style={{ color: theme.text, marginLeft: 12, fontSize: 16, flex: 1 }}>{item.name}</Text>
              <Text style={{ color: theme.accent, fontSize: 18 }}>{isSel ? '✓' : ''}</Text>
            </Pressable>
          );
        }}
      />
      <Pressable
        disabled={selected.length === 0}
        style={[styles.next, { backgroundColor: selected.length ? theme.accent : theme.border }]}
        onPress={() => navigation.navigate('NewGroupDetails', { members: selected })}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Next ({selected.length})</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderRadius: 10, padding: 12, margin: 16, fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  next: { padding: 16, alignItems: 'center', margin: 16, borderRadius: 12 },
});

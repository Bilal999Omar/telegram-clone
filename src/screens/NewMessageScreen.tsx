import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function NewMessageScreen({ navigation }: any) {
  const { contacts, theme } = useApp();

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={styles.actions}>
        <Pressable style={[styles.action, { backgroundColor: theme.surface }]} onPress={() => navigation.navigate('NewGroupMembers')}>
          <Text style={{ color: theme.accent, fontSize: 16, fontWeight: '700' }}>+ New Group</Text>
        </Pressable>
        <Pressable style={[styles.action, { backgroundColor: theme.surface }]} onPress={() => navigation.navigate('NewChannel')}>
          <Text style={{ color: theme.accent, fontSize: 16, fontWeight: '700' }}>📢 New Channel</Text>
        </Pressable>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={c => c.id}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.row, { borderBottomColor: theme.border }]}
            onPress={() => navigation.navigate('ContactProfile', { contactId: item.id })}
          >
            <Avatar uri={item.avatar} name={item.name} size={44} />
            <Text style={{ color: theme.text, marginLeft: 12, fontSize: 16 }}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { padding: 16, gap: 8 },
  action: { padding: 14, borderRadius: 10, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: StyleSheet.hairlineWidth },
});

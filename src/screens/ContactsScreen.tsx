import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function ContactsScreen({ navigation }: any) {
  const { contacts, theme } = useApp();
  const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <FlatList
        data={sorted}
        keyExtractor={c => c.id}
        ListHeaderComponent={
          <Pressable
            style={[styles.newBtn, { backgroundColor: theme.accent }]}
            onPress={() => navigation.navigate('NewMessage')}
          >
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>+ New Contact</Text>
          </Pressable>
        }
        renderItem={({ item }) => (
          <Pressable
            style={[styles.row, { borderBottomColor: theme.border }]}
            onPress={() => navigation.navigate('ContactProfile', { contactId: item.id })}
          >
            <Avatar uri={item.avatar} name={item.name} size={46} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
              <Text style={{ color: item.online ? '#4CAF50' : theme.secondaryText, fontSize: 13 }}>
                {item.online ? 'online' : item.status}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  newBtn: { margin: 16, padding: 12, borderRadius: 10, alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: StyleSheet.hairlineWidth },
});

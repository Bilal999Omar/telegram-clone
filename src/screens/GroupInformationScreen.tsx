import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function GroupInformationScreen({ route }: any) {
  const { chatId } = route.params;
  const { chats, contacts, theme } = useApp();
  const chat = chats.find(c => c.id === chatId);
  const members = (chat?.members || []).map(id => contacts.find(c => c.id === id)).filter(Boolean);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={{ alignItems: 'center', padding: 24 }}>
        <Avatar uri={chat?.avatar} name={chat?.name || 'G'} size={80} />
        <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700', marginTop: 10 }}>{chat?.name}</Text>
        <Text style={{ color: theme.secondaryText, marginTop: 4 }}>{members.length} members</Text>
      </View>
      <Text style={{ color: theme.secondaryText, paddingHorizontal: 16, fontSize: 12 }}>MEMBERS</Text>
      <FlatList
        data={members}
        keyExtractor={(m: any) => m.id}
        renderItem={({ item }: any) => (
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Avatar uri={item.avatar} name={item.name} size={40} />
            <Text style={{ color: theme.text, marginLeft: 12, fontSize: 16 }}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: StyleSheet.hairlineWidth },
});

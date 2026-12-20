import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function ChannelInformationScreen({ route, navigation }: any) {
  const { chatId } = route.params;
  const { chats, theme } = useApp();
  const chat = chats.find(c => c.id === chatId);
  const [notify, setNotify] = useState(true);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={{ alignItems: 'center', padding: 24 }}>
        <Avatar uri={chat?.avatar} name={chat?.name || 'C'} size={90} />
        <Text style={{ color: theme.text, fontSize: 22, fontWeight: '700', marginTop: 10 }}>{chat?.name}</Text>
        <Text style={{ color: theme.secondaryText }}>{chat?.subscribers} subscribers</Text>
      </View>

      <View style={[styles.section, { backgroundColor: theme.surface }]}>
        <Text style={{ color: theme.secondaryText, fontSize: 12 }}>DESCRIPTION</Text>
        <Text style={{ color: theme.text, marginTop: 4 }}>{chat?.description}</Text>
      </View>

      <View style={[styles.section, { backgroundColor: theme.surface }]}>
        <Text style={{ color: theme.secondaryText, fontSize: 12 }}>PUBLIC LINK</Text>
        <Text style={{ color: theme.accent, marginTop: 4 }}>https://{chat?.publicLink}</Text>
      </View>

      <View style={[styles.section, styles.row, { backgroundColor: theme.surface }]}>
        <Text style={{ color: theme.text }}>Notifications</Text>
        <Switch value={notify} onValueChange={setNotify} />
      </View>

      <Pressable style={[styles.back, { backgroundColor: theme.accent }]} onPress={() => navigation.goBack()}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>Back to Feed</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  section: { padding: 16, marginTop: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  back: { margin: 16, padding: 14, borderRadius: 12, alignItems: 'center' },
});

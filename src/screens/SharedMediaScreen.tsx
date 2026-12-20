import React, { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { SHARED_MEDIA } from '../data/mockData';

export default function SharedMediaScreen({ route, navigation }: any) {
  const { chatId } = route.params || {};
  const { theme } = useApp();
  const [tab, setTab] = useState<'media' | 'file' | 'link'>('media');

  const data = SHARED_MEDIA.filter(m => (chatId !== undefined ? m.chatId === chatId : true) && m.type === tab);

  const tabs: { key: 'media' | 'file' | 'link'; label: string }[] = [
    { key: 'media', label: 'MEDIA' },
    { key: 'file', label: 'FILES' },
    { key: 'link', label: 'LINKS' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.tabs, { borderBottomColor: theme.border }]}>
        {tabs.map(t => (
          <Pressable key={t.key} onPress={() => setTab(t.key)} style={[styles.tab, tab === t.key && { borderBottomColor: theme.accent }]}>
            <Text style={{ color: tab === t.key ? theme.accent : theme.secondaryText, fontWeight: '700' }}>{t.label}</Text>
          </Pressable>
        ))}
      </View>

      {tab === 'media' ? (
        <FlatList
          data={data}
          numColumns={3}
          keyExtractor={i => i.id}
          ListEmptyComponent={
            <Text style={{ color: theme.secondaryText, textAlign: 'center', marginTop: 40 }}>No shared media yet.</Text>
          }
          renderItem={({ item }) => (
            <Pressable
              style={{ flex: 1 / 3, aspectRatio: 1, padding: 2 }}
              onPress={() => navigation.navigate('MediaViewer', { media: item, all: data })}
            >
              <Image source={{ uri: item.image }} style={{ width: '100%', height: '100%' }} />
            </Pressable>
          )}
        />
      ) : (
        <FlatList
          data={data}
          keyExtractor={i => i.id}
          ListEmptyComponent={
            <Text style={{ color: theme.secondaryText, textAlign: 'center', marginTop: 40 }}>No shared items yet.</Text>
          }
          renderItem={({ item }) => (
            <View style={[styles.listItem, { borderBottomColor: theme.border }]}>
              <Text style={{ color: theme.text, fontSize: 16 }}>{item.title}</Text>
              <Text style={{ color: theme.secondaryText, fontSize: 13 }}>{item.url || item.size}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', borderBottomWidth: 1 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 14, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  listItem: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth },
});

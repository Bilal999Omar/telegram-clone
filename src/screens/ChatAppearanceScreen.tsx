import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { ACCENTS } from '../theme/theme';
import { MessageBubble } from '../components/MessageBubble';

export default function ChatAppearanceScreen() {
  const { theme, mode, setMode, accentKey, setAccent, fontSize, setFontSize } = useApp();

  const previewOut = { id: 'p1', chatId: 'x', senderId: 'me', text: 'Hello preview!', timestamp: 'now', outgoing: true, read: true };
  const previewIn = { id: 'p2', chatId: 'x', senderId: 'x', text: 'Hi there!', timestamp: 'now', outgoing: false };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={{ padding: 16 }}>
        <Text style={{ color: theme.secondaryText, fontSize: 12, marginBottom: 8 }}>THEME MODE</Text>
        <View style={styles.row}>
          <Pressable onPress={() => setMode('light')} style={[styles.choice, { borderColor: mode === 'light' ? theme.accent : theme.border }]}>
            <Text style={{ color: theme.text }}>☀️ Light</Text>
          </Pressable>
          <Pressable onPress={() => setMode('dark')} style={[styles.choice, { borderColor: mode === 'dark' ? theme.accent : theme.border }]}>
            <Text style={{ color: theme.text }}>🌙 Dark</Text>
          </Pressable>
        </View>

        <Text style={{ color: theme.secondaryText, fontSize: 12, marginTop: 20, marginBottom: 8 }}>ACCENT COLOR</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {(Object.keys(ACCENTS) as (keyof typeof ACCENTS)[]).map(k => (
            <Pressable
              key={k}
              onPress={() => setAccent(k)}
              style={{
                width: 44, height: 44, borderRadius: 22, backgroundColor: ACCENTS[k],
                borderWidth: accentKey === k ? 3 : 0, borderColor: theme.text,
              }}
            />
          ))}
        </View>

        <Text style={{ color: theme.secondaryText, fontSize: 12, marginTop: 20, marginBottom: 8 }}>
          TEXT SIZE: {fontSize}px
        </Text>
        <View style={styles.row}>
          <Pressable style={[styles.sizeBtn, { backgroundColor: theme.surface }]} onPress={() => setFontSize(Math.max(12, fontSize - 1))}>
            <Text style={{ color: theme.text, fontSize: 18 }}>A-</Text>
          </Pressable>
          <Pressable style={[styles.sizeBtn, { backgroundColor: theme.surface }]} onPress={() => setFontSize(Math.min(22, fontSize + 1))}>
            <Text style={{ color: theme.text, fontSize: 18 }}>A+</Text>
          </Pressable>
        </View>

        <Text style={{ color: theme.secondaryText, fontSize: 12, marginTop: 24, marginBottom: 8 }}>PREVIEW</Text>
        <View style={[styles.preview, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <MessageBubble message={previewIn} />
          <MessageBubble message={previewOut} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  choice: { flex: 1, borderWidth: 2, borderRadius: 10, padding: 12, alignItems: 'center' },
  sizeBtn: { width: 50, height: 50, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  preview: { borderWidth: 1, borderRadius: 12, paddingVertical: 16 },
});

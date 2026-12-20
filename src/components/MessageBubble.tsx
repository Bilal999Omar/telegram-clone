import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Message } from '../types';
import { useApp } from '../context/AppContext';

export function MessageBubble({ message, senderName }: { message: Message; senderName?: string }) {
  const { theme } = useApp();
  return (
    <View style={[styles.row, { justifyContent: message.outgoing ? 'flex-end' : 'flex-start' }]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: message.outgoing ? theme.bubbleOut : theme.bubbleIn,
            maxWidth: '78%',
          },
        ]}
      >
        {!message.outgoing && senderName ? (
          <Text style={[styles.sender, { color: theme.accent }]}>{senderName}</Text>
        ) : null}
        {message.image ? (
          <Image source={{ uri: message.image }} style={{ width: 200, height: 140, borderRadius: 8, marginBottom: 4 }} />
        ) : null}
        <Text style={{ color: message.outgoing ? '#FFFFFF' : theme.text, fontSize: theme.fontSize }}>
          {message.text}
        </Text>
        <View style={styles.metaRow}>
          <Text style={{ color: message.outgoing ? '#FFFFFF99' : theme.secondaryText, fontSize: 11 }}>
            {message.timestamp}
          </Text>
          {message.outgoing ? (
            <Text style={{ color: message.read ? '#4FC3F7' : '#FFFFFF99', fontSize: 11, marginLeft: 4 }}>
              {message.read ? '✓✓' : '✓'}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 12, marginVertical: 3 },
  bubble: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  sender: { fontSize: 12, fontWeight: '700', marginBottom: 2 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 2 },
});

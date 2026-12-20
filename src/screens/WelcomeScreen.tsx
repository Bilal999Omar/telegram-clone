import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';

export default function WelcomeScreen({ navigation }: any) {
  const { theme } = useApp();
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={styles.logo}>✈️</Text>
      <Text style={[styles.title, { color: theme.text }]}>Telegram</Text>
      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        Fast. Secure. Powerful.
      </Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.accent }]}
        onPress={() => navigation.navigate('PhoneNumber')}
      >
        <Text style={styles.buttonText}>Start Messaging</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  logo: { fontSize: 80 },
  title: { fontSize: 32, fontWeight: '700', marginTop: 16 },
  subtitle: { fontSize: 15, marginTop: 8, marginBottom: 40 },
  button: { paddingHorizontal: 32, paddingVertical: 14, borderRadius: 24, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

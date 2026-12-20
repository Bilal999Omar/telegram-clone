import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';

export function Avatar({ uri, name, size = 48 }: { uri?: string; name: string; size?: number }) {
  const { theme } = useApp();
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2, backgroundColor: theme.accent + '33' }]}>
      {uri ? (
        <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <Text style={{ fontSize: size * 0.4, fontWeight: '700', color: theme.accent }}>
          {name.charAt(0).toUpperCase()}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
});

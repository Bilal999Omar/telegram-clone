import React, { useState } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';

const { width, height } = Dimensions.get('window');

export default function MediaViewerScreen({ route, navigation }: any) {
  const { media, all } = route.params;
  const { theme } = useApp();
  const [index, setIndex] = useState(all.findIndex((m: any) => m.id === media.id));
  const current = all[index];

  return (
    <View style={styles.container}>
      <Image source={{ uri: current.image }} style={styles.image} resizeMode="contain" />
      <View style={styles.controls}>
        <Pressable disabled={index === 0} onPress={() => setIndex(index - 1)}>
          <Text style={{ color: index === 0 ? '#555' : '#fff', fontSize: 30 }}>‹</Text>
        </Pressable>
        <Text style={{ color: '#fff' }}>{index + 1} / {all.length}</Text>
        <Pressable disabled={index === all.length - 1} onPress={() => setIndex(index + 1)}>
          <Text style={{ color: index === all.length - 1 ? '#555' : '#fff', fontSize: 30 }}>›</Text>
        </Pressable>
      </View>
      <View style={styles.meta}>
        <Text style={{ color: '#fff', fontWeight: '600' }}>{current.title}</Text>
        <Text style={{ color: '#aaa' }}>{current.date}</Text>
      </View>
      <Pressable style={styles.close} onPress={() => navigation.goBack()}>
        <Text style={{ color: '#fff', fontSize: 24 }}>X</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center' },
  image: { width, height: height * 0.7 },
  controls: { position: 'absolute', bottom: 100, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 24 },
  meta: { position: 'absolute', bottom: 30, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  close: { position: 'absolute', top: 50, right: 20 },
});

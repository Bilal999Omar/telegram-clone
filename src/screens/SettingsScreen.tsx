import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export default function SettingsScreen({ navigation }: any) {
  const { currentUser, theme } = useApp();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.profile, { backgroundColor: theme.surface }]}>
        <Avatar uri={currentUser.avatar} name={currentUser.name} size={70} />
        <View style={{ marginLeft: 16 }}>
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>{currentUser.name}</Text>
          <Text style={{ color: theme.secondaryText }}>{currentUser.phone}</Text>
          <Text style={{ color: theme.accent }}>{currentUser.username}</Text>
        </View>
      </View>

      <Pressable style={[styles.item, { borderBottomColor: theme.border }]} onPress={() => navigation.navigate('ChatAppearance')}>
        <Text style={{ color: theme.text, fontSize: 16 }}>🎨 Chat Appearance</Text>
      </Pressable>
      <View style={[styles.item, { borderBottomColor: theme.border }]}>
        <Text style={{ color: theme.text, fontSize: 16 }}>🔔 Notifications</Text>
      </View>
      <View style={[styles.item, { borderBottomColor: theme.border }]}>
        <Text style={{ color: theme.text, fontSize: 16 }}>🔒 Privacy & Security</Text>
      </View>
      <View style={[styles.item, { borderBottomColor: theme.border }]}>
        <Text style={{ color: theme.text, fontSize: 16 }}>📁 Data and Storage</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  item: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth },
});

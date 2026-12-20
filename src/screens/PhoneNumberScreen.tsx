import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Modal, FlatList, Pressable } from 'react-native';
import { useApp } from '../context/AppContext';

const COUNTRIES = [
  { code: 'JO', dial: '+962', name: 'Jordan' },
  { code: 'SA', dial: '+966', name: 'Saudi Arabia' },
  { code: 'EG', dial: '+20', name: 'Egypt' },
  { code: 'US', dial: '+1', name: 'United States' },
];

export default function PhoneNumberScreen({ navigation }: any) {
  const { theme } = useApp();
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [phone, setPhone] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Your Phone Number</Text>
      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        Please confirm your country code and enter your phone number.
      </Text>

      <TouchableOpacity
        style={[styles.countryPicker, { borderColor: theme.border }]}
        onPress={() => setShowPicker(true)}
      >
        <Text style={{ color: theme.text, fontSize: 16 }}>{country.name} ({country.dial})</Text>
        <Text style={{ color: theme.secondaryText }}>▼</Text>
      </TouchableOpacity>

      <View style={styles.phoneRow}>
        <View style={[styles.dialBox, { borderColor: theme.border }]}>
          <Text style={{ color: theme.text, fontSize: 16 }}>{country.dial}</Text>
        </View>
        <TextInput
          style={[styles.input, { color: theme.text, borderColor: theme.border }]}
          placeholder="Phone number"
          placeholderTextColor={theme.secondaryText}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity
        disabled={phone.length < 6}
        style={[styles.button, { backgroundColor: phone.length < 6 ? theme.border : theme.accent }]}
        onPress={() => navigation.navigate('VerificationCode', { phone: country.dial + phone })}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <Modal visible={showPicker} animationType="slide">
        <FlatList
          data={COUNTRIES}
          keyExtractor={i => i.code}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.countryItem, { borderBottomColor: theme.border }]}
              onPress={() => { setCountry(item); setShowPicker(false); }}
            >
              <Text style={{ color: theme.text, fontSize: 16 }}>{item.name}</Text>
              <Text style={{ color: theme.secondaryText }}>{item.dial}</Text>
            </Pressable>
          )}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 8, marginBottom: 24 },
  countryPicker: { borderWidth: 1, borderRadius: 10, padding: 14, flexDirection: 'row', justifyContent: 'space-between' },
  phoneRow: { flexDirection: 'row', marginTop: 12 },
  dialBox: { borderWidth: 1, borderRadius: 10, padding: 14, marginRight: 8 },
  input: { flex: 1, borderWidth: 1, borderRadius: 10, padding: 14, fontSize: 16 },
  button: { marginTop: 24, padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  countryItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 18, borderBottomWidth: 1 },
});

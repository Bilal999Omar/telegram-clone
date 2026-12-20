import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';

export default function VerificationCodeScreen({ route, navigation }: any) {
  const { theme } = useApp();
  const { phone } = route.params;
  const [code, setCode] = useState('');

  const handleContinue = () => {
    if (code === '12345') {
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } else {
      alert('Invalid code. Use 12345 for demo.');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Verification Code</Text>
      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        We sent an SMS with the code to {phone}
      </Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        placeholder="Enter code (12345)"
        placeholderTextColor={theme.secondaryText}
        keyboardType="number-pad"
        maxLength={5}
        value={code}
        onChangeText={setCode}
      />
      <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent }]} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => alert('Demo code is 12345')}>
        <Text style={[styles.hint, { color: theme.accent }]}>Resend code</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 8, marginBottom: 24 },
  input: { borderWidth: 1, borderRadius: 10, padding: 16, fontSize: 20, textAlign: 'center', letterSpacing: 8 },
  button: { marginTop: 24, padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  hint: { textAlign: 'center', marginTop: 16 },
});

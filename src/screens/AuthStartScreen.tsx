import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import {createApiClient} from '../api/client';

const AuthStartScreen = ({navigation}: any) => {
  const [purpose, setPurpose] = useState<'REGISTER' | 'LOGIN'>('LOGIN');
  const [channel, setChannel] = useState<'EMAIL' | 'PHONE'>('EMAIL');
  const [destination, setDestination] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleRequest = async () => {
    try {
      setError('');
      const payload: any = {purpose, channel, destination};
      if (purpose === 'REGISTER') {
        payload.name = name;
      }
      const response = await createApiClient().post('/api/auth/otp/request', payload);
      navigation.navigate('Otp', {challengeId: response.data.challengeId});
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to request OTP');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to SwiftCart</Text>
      <View style={styles.toggleRow}>
        <TouchableOpacity style={[styles.toggle, purpose === 'LOGIN' && styles.toggleActive]} onPress={() => setPurpose('LOGIN')}>
          <Text style={styles.toggleText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggle, purpose === 'REGISTER' && styles.toggleActive]} onPress={() => setPurpose('REGISTER')}>
          <Text style={styles.toggleText}>Register</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.toggleRow}>
        <TouchableOpacity style={[styles.toggle, channel === 'EMAIL' && styles.toggleActive]} onPress={() => setChannel('EMAIL')}>
          <Text style={styles.toggleText}>Email</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggle, channel === 'PHONE' && styles.toggleActive]} onPress={() => setChannel('PHONE')}>
          <Text style={styles.toggleText}>Phone</Text>
        </TouchableOpacity>
      </View>
      {purpose === 'REGISTER' && (
        <TextInput
          placeholder="Name"
          placeholderTextColor="#6b6b6b"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      )}
      <TextInput
        placeholder={channel === 'EMAIL' ? 'Email address' : 'Phone number'}
        value={destination}
        onChangeText={setDestination}
        keyboardType={channel === 'EMAIL' ? 'email-address' : 'phone-pad'}
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={handleRequest}>
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#f8f7ff'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 24, color: '#2b2b2b'},
  toggleRow: {flexDirection: 'row', marginBottom: 16, gap: 12},
  toggle: {flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#ded9ff', alignItems: 'center'},
  toggleActive: {backgroundColor: '#6f5ef7'},
  toggleText: {color: '#1f1f1f', fontWeight: '600'},
  input: {backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#ecebff'},
  button: {backgroundColor: '#1f8a70', padding: 14, borderRadius: 14, alignItems: 'center', marginTop: 8},
  buttonText: {color: '#fff', fontWeight: '700'},
  error: {color: '#c92a2a', marginBottom: 8}
});

export default AuthStartScreen;
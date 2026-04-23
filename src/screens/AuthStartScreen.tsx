import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Image
          source={{uri: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'}}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.heading}>{purpose === 'LOGIN' ? 'Sign in' : 'Create account'}</Text>
        <View style={styles.segmented}>
          <TouchableOpacity
            style={[styles.segment, purpose === 'LOGIN' && styles.segmentActive]}
            onPress={() => setPurpose('LOGIN')}>
            <Text style={[styles.segmentText, purpose === 'LOGIN' && styles.segmentTextActive]}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segment, purpose === 'REGISTER' && styles.segmentActive]}
            onPress={() => setPurpose('REGISTER')}>
            <Text style={[styles.segmentText, purpose === 'REGISTER' && styles.segmentTextActive]}>Register</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.segmented}>
          <TouchableOpacity
            style={[styles.segment, channel === 'EMAIL' && styles.segmentActive]}
            onPress={() => setChannel('EMAIL')}>
            <Text style={[styles.segmentText, channel === 'EMAIL' && styles.segmentTextActive]}>Email</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segment, channel === 'PHONE' && styles.segmentActive]}
            onPress={() => setChannel('PHONE')}>
            <Text style={[styles.segmentText, channel === 'PHONE' && styles.segmentTextActive]}>Phone</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          {purpose === 'REGISTER' && (
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Your name</Text>
              <TextInput
                placeholder="Enter full name"
                placeholderTextColor="#8b8b8b"
                value={name}
                onChangeText={setName}
                style={styles.input}
              />
            </View>
          )}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>{channel === 'EMAIL' ? 'Email' : 'Phone number'}</Text>
            <TextInput
              placeholder={channel === 'EMAIL' ? 'you@example.com' : '+91 98765 43210'}
              placeholderTextColor="#8b8b8b"
              value={destination}
              onChangeText={setDestination}
              keyboardType={channel === 'EMAIL' ? 'email-address' : 'phone-pad'}
              style={styles.input}
            />
          </View>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <TouchableOpacity style={styles.primaryButton} onPress={handleRequest}>
            <Text style={styles.primaryText}>Continue</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.disclaimer}>
          By continuing, you agree to Demo App's Conditions of Use and Privacy Notice.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f3f3f3'},
  content: {padding: 24, paddingBottom: 40},
  logo: {width: 140, height: 44, alignSelf: 'center', marginBottom: 24},
  heading: {fontSize: 26, fontWeight: '700', color: '#111', marginBottom: 16},
  segmented: {flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 4, marginBottom: 16},
  segment: {flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center'},
  segmentActive: {backgroundColor: '#ff9900'},
  segmentText: {fontWeight: '600', color: '#333'},
  segmentTextActive: {color: '#111'},
  card: {backgroundColor: '#fff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2},
  fieldGroup: {marginBottom: 12},
  label: {fontWeight: '600', color: '#333', marginBottom: 6},
  input: {backgroundColor: '#fafafa', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#e0e0e0'},
  primaryButton: {backgroundColor: '#ff9900', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 6},
  primaryText: {fontWeight: '700', color: '#111'},
  error: {color: '#b00020', marginBottom: 8},
  disclaimer: {marginTop: 18, fontSize: 12, color: '#555', lineHeight: 18}
});

export default AuthStartScreen;
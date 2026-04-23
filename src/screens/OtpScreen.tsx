import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import {createApiClient} from '../api/client';
import {useAuth} from '../state/AuthContext';

const OtpScreen = ({route, navigation}: any) => {
  const {challengeId} = route.params;
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const {saveToken} = useAuth();

  const handleVerify = async () => {
    try {
      setError('');
      const response = await createApiClient().post('/api/auth/otp/verify', {challengeId, otp});
      await saveToken(response.data.token);
      navigation.reset({index: 0, routes: [{name: 'App'}]});
    } catch (err: any) {
      setError(err?.response?.data?.message || 'OTP verification failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>
      <Text style={styles.subtitle}>We sent a 6-digit code</Text>
      <TextInput
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        placeholder="123456"
        style={styles.input}
        maxLength={6}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Resend OTP</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f5f3ff'},
  title: {fontSize: 26, fontWeight: '700', marginBottom: 8},
  subtitle: {fontSize: 16, color: '#555', marginBottom: 16},
  input: {backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 12, fontSize: 18, textAlign: 'center'},
  button: {backgroundColor: '#6f5ef7', padding: 14, borderRadius: 14, alignItems: 'center'},
  buttonText: {color: '#fff', fontWeight: '700'},
  link: {marginTop: 16, textAlign: 'center', color: '#1f8a70', fontWeight: '600'},
  error: {color: '#c92a2a', marginBottom: 8}
});

export default OtpScreen;
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const HomeHeader = ({userName}: {userName?: string | null}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hi {userName || 'there'},</Text>
      <Text style={styles.subtitle}>Find fresh picks delivered fast</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {marginBottom: 16},
  greeting: {fontSize: 22, fontWeight: '700'},
  subtitle: {fontSize: 14, color: '#666', marginTop: 4}
});

export default HomeHeader;
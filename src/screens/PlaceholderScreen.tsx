import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const PlaceholderScreen = ({route}: any) => (
  <View style={styles.container}>
    <Text style={styles.title}>{route.name}</Text>
    <Text style={styles.subtitle}>Coming soon</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  title: {fontSize: 24, fontWeight: '700'},
  subtitle: {fontSize: 16, color: '#777', marginTop: 8}
});

export default PlaceholderScreen;
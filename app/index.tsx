import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AuthStartScreen from '../src/screens/AuthStartScreen';
import OtpScreen from '../src/screens/OtpScreen';
import HomeScreen from '../src/screens/HomeScreen';
import PlaceholderScreen from '../src/screens/PlaceholderScreen';
import {AuthProvider, useAuth} from '../src/state/AuthContext';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const AppTabs = () => (
  <Tabs.Navigator screenOptions={{headerShown: false}}>
    <Tabs.Screen name="Home" component={HomeScreen} />
    <Tabs.Screen name="You" component={PlaceholderScreen} />
    <Tabs.Screen name="Wallet" component={PlaceholderScreen} />
    <Tabs.Screen name="Cart" component={PlaceholderScreen} />
    <Tabs.Screen name="Menu" component={PlaceholderScreen} />
  </Tabs.Navigator>
);

const RootNavigator = () => {
  const {token} = useAuth();
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {token ? (
        <Stack.Screen name="App" component={AppTabs} />
      ) : (
        <>
          <Stack.Screen name="AuthStart" component={AuthStartScreen} />
          <Stack.Screen name="Otp" component={OtpScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

const App = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  </GestureHandlerRootView>
);

export default App;
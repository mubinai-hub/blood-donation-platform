import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView, StatusBar } from 'react-native';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import DonorListScreen from './src/screens/DonorListScreen';
import RequestScreen from './src/screens/RequestScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'রক্তসাথী' }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen}
            options={{ title: 'রেজিস্ট্রেশন' }}
          />
          <Stack.Screen 
            name="DonorList" 
            component={DonorListScreen}
            options={{ title: 'রক্তদাতা খুঁজুন' }}
          />
          <Stack.Screen 
            name="Request" 
            component={RequestScreen}
            options={{ title: 'রক্তের আবেদন' }}
          />
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
}
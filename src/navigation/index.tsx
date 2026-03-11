import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import DailyPulseScreen from '../screens/DailyPulseScreen';
import WorkshopScreen from '../screens/WorkshopScreen';
import RouteScreen from '../screens/RouteScreen';
import MapPathScreen from '../screens/MapPathScreen';
import CardScreen from '../screens/CardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Stack.Screen
        name="DailyPulse"
        component={DailyPulseScreen}
        options={{ title: 'Pulso diario' }}
      />
      <Stack.Screen
        name="Workshop"
        component={WorkshopScreen}
        options={{ title: 'Taller del espacio' }}
      />
      <Stack.Screen name="Route" component={RouteScreen} options={{ title: 'Ruta' }} />
      <Stack.Screen name="MapPath" component={MapPathScreen} options={{ title: 'Ruta del mapa' }} />
      <Stack.Screen name="Card" component={CardScreen} options={{ title: 'Carta' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;

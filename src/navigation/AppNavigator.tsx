import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/Home";
import FundamentalsScreen from "../screens/Fundamentals";
import CompassIntroScreen from "../screens/CompassIntro";
import SpacesScreen from "../screens/Spaces";
import AboutScreen from "../screens/About";

export type RootStackParamList = {
  Home: undefined;
  Fundamentals: undefined;
  CompassIntro: undefined;
  Spaces: undefined;
  About: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerTitleAlign: "center" }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Inicio" }} />
        <Stack.Screen name="Fundamentals" component={FundamentalsScreen} options={{ title: "Fundamentos" }} />
        <Stack.Screen name="CompassIntro" component={CompassIntroScreen} options={{ title: "Orientar mi espacio" }} />
        <Stack.Screen name="Spaces" component={SpacesScreen} options={{ title: "Cápsulas" }} />
        <Stack.Screen name="About" component={AboutScreen} options={{ title: "Acerca de" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

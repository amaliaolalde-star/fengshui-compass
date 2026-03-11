import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import HomeScreen from "./src/screens/Home";
import FundamentalsScreen from "./src/screens/Fundamentals";
import SpacesScreen from "./src/screens/Spaces";
import AboutScreen from "./src/screens/About";

type Screen = "home" | "fundamentals" | "spaces" | "about" | "compass";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: "#F7F4EF" }}>
      {screen === "home" ? (
        <HomeScreen onGo={(s) => setScreen(s)} />
      ) : screen === "fundamentals" ? (
        <FundamentalsScreen onBack={() => setScreen("home")} />
      ) : screen === "spaces" ? (
        <SpacesScreen onBack={() => setScreen("home")} />
      ) : screen === "about" ? (
        <AboutScreen onBack={() => setScreen("home")} />
      ) : (
        // Placeholder: en el siguiente paso reinsertamos tu brújula real aquí
        <AboutScreen onBack={() => setScreen("home")} />
      )}
    </SafeAreaView>
  );
}

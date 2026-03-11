import React from "react";
import { View, Text, Pressable } from "react-native";

export default function HomeScreen({
  onGo,
}: {
  onGo: (screen: "fundamentals" | "spaces" | "about" | "compass") => void;
}) {
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Feng Shui — Flujo Consciente</Text>
      <Text style={{ fontSize: 15, opacity: 0.75 }}>
        Observa tu espacio. Comprende su flujo. Ajusta con conciencia.
      </Text>

      <Card label="Fundamentos" onPress={() => onGo("fundamentals")} />
      <Card label="Orientar mi espacio 🧭" onPress={() => onGo("compass")} />
      <Card label="Cápsulas por espacio" onPress={() => onGo("spaces")} />
      <Card label="Acerca de / Postura" onPress={() => onGo("about")} />
    </View>
  );
}

function Card({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        padding: 16,
        borderRadius: 16,
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#E7E0D8",
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Text style={{ fontSize: 16, fontWeight: "600" }}>{label}</Text>
    </Pressable>
  );
}

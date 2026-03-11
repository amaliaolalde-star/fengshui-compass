import React from "react";
import { View, Text, Pressable } from "react-native";

export default function AboutScreen({ onBack }: { onBack: () => void }) {
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Acerca de / Postura</Text>
      <Text style={{ fontSize: 16, lineHeight: 22, opacity: 0.85 }}>
        Esta app no predice ni decide por ti. Es educativa: orienta y enseña a observar el flujo del espacio.
        La experiencia personal es la referencia final.
      </Text>
      <Pressable onPress={onBack}>
        <Text style={{ fontSize: 16 }}>← Volver</Text>
      </Pressable>
    </View>
  );
}

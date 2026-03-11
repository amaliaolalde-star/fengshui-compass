import React from "react";
import { View, Text, Pressable } from "react-native";

export default function SpacesScreen({ onBack }: { onBack: () => void }) {
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Cápsulas por espacio</Text>
      <Text style={{ fontSize: 16, lineHeight: 22, opacity: 0.85 }}>
        Entrada · Sala · Recámara · Cocina · Oficina · Jardín
      </Text>
      <Pressable onPress={onBack}>
        <Text style={{ fontSize: 16 }}>← Volver</Text>
      </Pressable>
    </View>
  );
}

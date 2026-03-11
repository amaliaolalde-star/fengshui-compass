import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CompassIntroScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Orientar mi espacio 🧭</Text>
      <Text style={styles.p}>
        La brújula aquí no decide por ti: solo te orienta. Apunta tu teléfono hacia la puerta,
        la cama o tu escritorio para ubicar la dirección y luego observa cómo se siente esa orientación.
      </Text>
      <Text style={styles.p}>(En la siguiente versión activamos la brújula en vivo.)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F7F4EF", gap: 12 },
  h1: { fontSize: 22, fontWeight: "700" },
  p: { fontSize: 16, lineHeight: 22, opacity: 0.85 },
});

import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";

export default function FundamentalsScreen({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView
      contentContainerStyle={{
        paddingBottom: 24,
        gap: 14,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.h1}>Fundamentos</Text>
      <Text style={styles.lead}>
        Una guía clara, no dogmática. La brújula aquí es una herramienta de orientación, no de destino.
      </Text>

      <Section title="🧭 La orientación como dato real">
        <Card>
          <Text style={styles.p}>
            En esta aplicación, la brújula no es un oráculo ni un mecanismo de predicción.
            Es un instrumento físico que revela una dirección real en el espacio.
          </Text>
        </Card>
      </Section>

      <Section title="🌿 Tradición, sin determinismo">
        <Card>
          <Text style={styles.p}>
            En tradiciones como el Feng Shui, la orientación y la disposición del entorno se consideran
            factores relevantes para la armonía del espacio.
          </Text>
          <Text style={styles.p}>
            Aquí lo abordamos sin reglas absolutas y sin promesas automáticas: lo importante es la
            observación y el ajuste consciente.
          </Text>
        </Card>
      </Section>

      <Section title="👁️ La brújula como práctica de observación">
        <Card>
          <Text style={styles.p}>
            Cuando orientas tu cama, tu escritorio o la entrada de tu casa, no estás “activando magia”:
            estás tomando conciencia de tu posición en el espacio. Esa conciencia cambia cómo percibes
            el entorno.
          </Text>
          <Divider />
          <Text style={styles.pStrong}>La dirección es un dato objetivo.</Text>
          <Text style={styles.pStrong}>Tu experiencia es el verdadero indicador.</Text>
        </Card>
      </Section>

      <Section title="✅ Preguntas guía">
        <Card>
          <Bullet>¿Me siento más estable en esta orientación?</Bullet>
          <Bullet>¿Estoy más alerta o más relajada?</Bullet>
          <Bullet>¿Esta disposición favorece mi descanso o mi concentración?</Bullet>
          <Bullet>¿Qué pequeño cambio quiero probar hoy?</Bullet>
        </Card>
      </Section>

      <Section title="✨ Cierre">
        <Card>
          <Text style={styles.p}>
            No hay respuestas universales. Hay experimentación, observación y ajuste.
          </Text>
          <Text style={styles.p}>
            Orientar el espacio es, en el fondo, orientarte a ti misma.
          </Text>
          <Divider />
          <Text style={styles.quote}>
            La brújula muestra el norte.{"\n"}Tú eliges el sentido.
          </Text>
        </Card>
      </Section>

      <Pressable onPress={onBack} style={{ marginTop: 4 }}>
        <Text style={styles.back}>← Volver</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.h2}>{title}</Text>
      {children}
    </View>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <View
      style={{
        padding: 16,
        borderRadius: 16,
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#E7E0D8",
        gap: 10,
      }}
    >
      {children}
    </View>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
      <Text style={{ fontSize: 16, lineHeight: 22, marginTop: 1 }}>•</Text>
      <Text style={styles.p}>{children}</Text>
    </View>
  );
}

function Divider() {
  return (
    <View
      style={{
        height: 1,
        backgroundColor: "#EFE7DD",
        marginVertical: 4,
      }}
    />
  );
}

const styles = {
  h1: { fontSize: 24, fontWeight: "800" as const },
  lead: { fontSize: 15, lineHeight: 20, opacity: 0.75 },

  h2: { fontSize: 17, fontWeight: "700" as const },

  p: { fontSize: 16, lineHeight: 22, opacity: 0.85 },
  pStrong: { fontSize: 16, lineHeight: 22, fontWeight: "700" as const, opacity: 0.9 },

  quote: { fontSize: 16, lineHeight: 22, fontWeight: "700" as const, opacity: 0.95 },

  back: { fontSize: 16, fontWeight: "600" as const },
};
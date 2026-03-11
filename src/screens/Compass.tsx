import React, { useEffect, useState, useRef } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import { Magnetometer } from "expo-sensors";

type Target = "Puerta" | "Cama" | "Escritorio" | "Otro";
type Mode = "A" | "B" | "C";

function headingFromMagnetometer(x: number, y: number) {
  const angle = Math.atan2(y, x);
  const deg = (angle * 180) / Math.PI;
  return (deg + 360 - 90 ) % 360;
}

function cardinalLabel(deg: number) {
  if (deg >= 315 || deg < 45) return "NORTE";
  if (deg < 135) return "ESTE";
  if (deg < 225) return "SUR";
  return "OESTE";
}

export default function CompassScreen({ onBack }: { onBack: () => void }) {
  const [heading, setHeading] = useState<number>(0);
  const [target, setTarget] = useState<Target>("Puerta");
  const [mode, setMode] = useState<Mode>("A");

  useEffect(() => {
    let sub: any;
    Magnetometer.setUpdateInterval(200);

    sub = Magnetometer.addListener((data) => {
      const { x, y } = data;
      const h = headingFromMagnetometer(x ?? 0, y ?? 0);
      setHeading(h);
    });

    return () => sub && sub.remove();
  }, []);

  const deg = heading;
  

  // Animated rotation value and simple exponential smoothing to reduce jitter
  const rotation = useRef(new Animated.Value(0)).current;
  const smoothedRef = useRef<number>(deg);
  const [displayDeg, setDisplayDeg] = useState<number>(Math.round(deg));

  useEffect(() => {
    const from = smoothedRef.current;
    let to = deg;
    // compute shortest delta between angles (handles wrap-around)
    let delta = ((to - from + 540) % 360) - 180;
    const alpha = 0.18; // smoothing factor (0..1)
    const next = (from + alpha * delta + 360) % 360;
    smoothedRef.current = next;

    Animated.timing(rotation, {
      toValue: next,
      duration: 220,
      useNativeDriver: true,
    }).start();

    setDisplayDeg(Math.round(next));
  }, [deg, rotation]);

  return (
  <View style={{ flex: 1, padding: 20 }}>

    <Pressable onPress={onBack}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Orientar mi espacio 🧭</Text>
    </Pressable>

<Text style={{ fontSize: 15, opacity: 0.75, lineHeight: 20, marginTop: 8 }}>
  La brújula aquí no decide por ti: solo te orienta. Si la lectura se ve inestable, mueve el
  teléfono haciendo un “8” suave para calibrar.
</Text>
<View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 10 }}>
  {(["Puerta", "Cama", "Escritorio", "Otro"] as Target[]).map((t) => (
    <Pressable
      key={t}
      onPress={() => setTarget(t)}
      style={({ pressed }) => ({
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: t === target ? "#C9B99D" : "#E7E0D8",
        backgroundColor: t === target ? "#FFF7EA" : "white",
        opacity: pressed ? 0.7 : 1,
        marginRight: 10,
        marginTop: 10,
      })}
    >
      <Text style={{ fontSize: 14, fontWeight: "600" }}>{t}</Text>
    </Pressable>
  ))}
</View>
<View style={{ flexDirection: "row", marginTop: 10 }}>
  {(["A", "B", "C"] as Mode[]).map((m) => (
    <Pressable
      key={m}
      onPress={() => setMode(m)}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#E7E0D8",
        backgroundColor: mode === m ? "black" : "white",
        marginRight: 10,
      }}
    >
      <Text style={{ color: mode === m ? "white" : "black" }}>{m}</Text>
    </Pressable>
  ))}
</View>
<View
  style={{
    marginTop: 12,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E7E0D8",
    
  }}
>
  <Text style={{ fontSize: 14, opacity: 0.7 }}>
   Objeto observado: {target}
  </Text>

  {/* Círculo + aguja */}
  <View
    style={{
      width: 220,
      height: 220,
      borderRadius: 110,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {/* Dial rotatorio (gira) */}
    <Animated.View
      style={{
        position: "absolute",
        width: 220,
        height: 220,
        borderRadius: 110,
        justifyContent: "center",
        alignItems: "center",
        transform: [
          {
            rotate: rotation.interpolate({
              inputRange: [0, 360],
              outputRange: ["0deg", "360deg"],
            }),
          },
        ],
      }}
    >
      <View
        style={{
          width: 220,
          height: 220,
          borderRadius: 110,
          borderWidth: 1,
          borderColor: "#E7E0D8",
        }}
      />
      <Text style={{ position: "absolute", top: 6, fontSize: 13, opacity: 0.6 }}>N</Text>
      <Text style={{ position: "absolute", right: 8, fontSize: 13, opacity: 0.6 }}>E</Text>
      <Text style={{ position: "absolute", bottom: 6, fontSize: 13, opacity: 0.6 }}>S</Text>
      <Text style={{ position: "absolute", left: 8, fontSize: 13, opacity: 0.6 }}>O</Text>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "black", position: "absolute" }} />
    </Animated.View>

    {/* Aguja fija (ahora el dial gira) */}
    <View>
      {/* punta */}
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: 6,
          borderRightWidth: 6,
          borderBottomWidth: 12,
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderBottomColor: "black",
          alignSelf: "center",
        }}
      />
      {/* cuerpo */}
      <View style={{ width: 3, height: 100, backgroundColor: "black", alignSelf: "center" }} />
      <Text style={{ fontSize: 10, marginTop: 2, textAlign: "center", opacity: 0.6 }}>
       FR
      </Text>
    </View>
  </View>
    <Text style={{ fontSize: 20, fontWeight: "800", textAlign: "center" }}>
      {cardinalLabel(displayDeg)}
    </Text>
    <Text style={{ fontSize: 18, opacity: 0.85, textAlign: "center", marginTop: 2 }}>
      {heading == null ? "--" : `${displayDeg}°`}
    </Text>

    {mode === "B" && (
      <Text style={{ marginTop: 14, fontSize: 14, opacity: 0.75, lineHeight: 20, textAlign: "center" }}>
        Observa cómo se siente tu cuerpo mirando en esta dirección. ¿El espacio se abre o se contrae?
      </Text>
    )}
  </View>
</View>
  );
}
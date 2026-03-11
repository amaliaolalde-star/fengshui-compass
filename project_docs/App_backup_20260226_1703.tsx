import React, { useMemo, useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, Pressable, SafeAreaView, Animated, Easing } from "react-native";
import { StatusBar } from "expo-status-bar";
import Svg, { Circle, Line, Text as SvgText, Path, G } from "react-native-svg";
import { Magnetometer } from "expo-sensors";

type Screen =
  | "welcome"
  | "home"
  | "compass"
  | "confirm"
  | "cards"
  | "fundamentals"
  | "spaces"
  | "about";

type DeckCard = {
  id: string;
  title: string;
  body: string;
  micro: string;
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [intention, setIntention] = useState<IntentionKey | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />

      {screen === "welcome" ? (
        <WelcomeScreen onEnter={() => setScreen("home")} />
      ) : screen === "home" ? (
        <HomeScreen
          onSelect={(i) => { setIntention(i); setScreen("compass"); }}
        />
      ) : screen === "compass" ? (
        <RealCompassScreen
          intention={intention!}
          onContinue={() => setScreen("confirm")}
          onBack={() => setScreen("home")}
        />
      ) : screen === "confirm" ? (
        <ConfirmScreen
          intention={intention!}
          onConfirm={() => setScreen("cards")}
          onBack={() => setScreen("home")}
        />
      ) : (
        <CardsScreen intention={intention} onBack={() => setScreen("home")} />
      )}
    </SafeAreaView>
  );
}

function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <View style={welcomeStyles.container}>
      <View style={welcomeStyles.topDecor} />

      <View style={welcomeStyles.content}>
        <View style={welcomeStyles.iconWrap}>
          <Text style={welcomeStyles.icon}>✨</Text>
        </View>

        <Text style={welcomeStyles.title}>Antes de{"\n"}mover nada</Text>
        <Text style={welcomeStyles.subtitle}>
          Una pausa breve para ordenar tu espacio… y tu energía.
        </Text>

        <View style={welcomeStyles.divider} />

        <View style={welcomeStyles.bodyCard}>
          <Text style={welcomeStyles.bodyLine}>
            Esta app no es para reorganizar tu casa.
          </Text>
          <Text style={[welcomeStyles.bodyLine, welcomeStyles.bodyEmphasis]}>
            Es para reorganizar tu dirección.
          </Text>
          <Text style={welcomeStyles.bodyLine}>
            Antes de cambiar objetos, cambiamos intención.
          </Text>

          <View style={welcomeStyles.innerDivider} />

          <Text style={welcomeStyles.bodyLine}>Elige cómo quieres sentirte hoy:</Text>
          <View style={welcomeStyles.intentionsRow}>
            {["Calma", "Dormir Mejor", "Claridad", "Energía"].map((i) => (
              <View key={i} style={welcomeStyles.intentionChip}>
                <Text style={welcomeStyles.intentionChipText}>{i}</Text>
              </View>
            ))}
          </View>

          <Text style={welcomeStyles.bodyLine}>Luego avanza paso a paso.</Text>

          <View style={welcomeStyles.innerDivider} />

          <Text style={welcomeStyles.closingLine}>No buscamos perfección.</Text>
          <Text style={[welcomeStyles.closingLine, welcomeStyles.closingEmphasis]}>
            Buscamos conciencia.
          </Text>
        </View>
      </View>

      <View style={welcomeStyles.footer}>
        <Pressable style={welcomeStyles.enterBtn} onPress={onEnter}>
          <Text style={welcomeStyles.enterBtnText}>Comenzar mi pausa</Text>
        </Pressable>
        <Text style={welcomeStyles.footerNote}>
          Sin dogma. Sin prisa. Solo conciencia aplicada.
        </Text>
      </View>

      <View style={welcomeStyles.bottomDecor} />
    </View>
  );
}

const welcomeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F5",
    paddingHorizontal: 24,
    paddingTop: 0,
    paddingBottom: 28,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  topDecor: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#D7E8DC",
    opacity: 0.5,
  },
  bottomDecor: {
    position: "absolute",
    bottom: -80,
    left: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#C8DDD0",
    opacity: 0.35,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingTop: 20,
  },
  iconWrap: {
    alignItems: "center",
    marginBottom: 12,
  },
  icon: {
    fontSize: 36,
  },
  title: {
    fontSize: 38,
    fontWeight: "900",
    color: "#1E2C26",
    textAlign: "center",
    lineHeight: 44,
    letterSpacing: 0.3,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#5C6F66",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#D7E3DC",
    marginBottom: 20,
  },
  bodyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
    gap: 6,
  },
  bodyLine: {
    fontSize: 14,
    lineHeight: 21,
    color: "#3D5047",
  },
  bodyEmphasis: {
    fontWeight: "800",
    color: "#1E2C26",
  },
  innerDivider: {
    height: 1,
    backgroundColor: "#EEF3F0",
    marginVertical: 8,
  },
  intentionsRow: {
    flexDirection: "row",
    gap: 8,
    marginVertical: 4,
    flexWrap: "wrap",
  },
  intentionChip: {
    backgroundColor: "#EEF3F0",
    borderWidth: 1,
    borderColor: "#C8DDD0",
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 12,
  },
  intentionChipText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2E3A34",
  },
  closingLine: {
    fontSize: 14,
    lineHeight: 21,
    color: "#3D5047",
    textAlign: "center",
  },
  closingEmphasis: {
    fontWeight: "900",
    color: "#1E2C26",
    fontSize: 15,
  },
  footer: {
    gap: 12,
    paddingTop: 16,
  },
  enterBtn: {
    backgroundColor: "#2E3A34",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  enterBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  footerNote: {
    textAlign: "center",
    color: "#7A8C84",
    fontSize: 12,
  },
});


// ─── SHARED PALETTE ──────────────────────────────────────────────────────────
const PALETTE = {
  Calma: {
    bg: "#F2F6F3",
    card: "#E8F0EB",
    accent: "#4E7C5F",
    accentLight: "#A8C9B4",
    text: "#1C3028",
    label: "Norte · Verde Salvia",
    symbol: "Regulamos el descanso antes de mover.",
    angle: -90,  // needle target in degrees (transform rotation, 0=right)
  },
  Claridad: {
    bg: "#F6F4EE",
    card: "#EDE9DC",
    accent: "#8A6D2F",
    accentLight: "#C9B07A",
    text: "#2C2210",
    label: "Este · Ámbar Suave",
    symbol: "Definimos dirección antes de actuar.",
    angle: 0,
  },
  Energía: {
    bg: "#F6EFEC",
    card: "#EDE0DB",
    accent: "#9B4A35",
    accentLight: "#D4917E",
    text: "#2C1510",
    label: "Sur · Terracota",
    symbol: "Activamos el flujo antes de cambiar.",
    angle: 90,
  },
} as const;

type IntentionKey = keyof typeof PALETTE;

// ─── LUXURY COMPASS ───────────────────────────────────────────────────────────
function LuxuryCompass({
  accentColor,
  needleRotation,
  size = 240,
}: {
  accentColor: string;
  needleRotation: Animated.Value;
  size?: number;
}) {
  const CX = size / 2;
  const CY = size / 2;
  const R_OUTER = size * 0.42;
  const R_MID   = size * 0.36;
  const R_INNER = size * 0.26;
  const R_TICK  = size * 0.40;

  const rotate = needleRotation.interpolate({
    inputRange: [-720, 720],
    outputRange: ["-720deg", "720deg"],
  });

  // 72 ticks at 5° intervals
  const ticks = (Array.from({ length: 72 }) as unknown[]).map((_, i: number) => {
    const deg = i * 5;
    const rad = (deg * Math.PI) / 180;
    const isCardinal = deg % 90 === 0;
    const isMajor    = deg % 45 === 0;
    const rOuter = R_TICK;
    const rInner = R_TICK - (isCardinal ? size * 0.07 : isMajor ? size * 0.045 : size * 0.025);
    return {
      x1: CX + rOuter * Math.cos(rad),
      y1: CY + rOuter * Math.sin(rad),
      x2: CX + rInner * Math.cos(rad),
      y2: CY + rInner * Math.sin(rad),
      stroke: isCardinal ? accentColor : isMajor ? "#9EB0A4" : "#C8D8D0",
      width: isCardinal ? 1.8 : isMajor ? 1.1 : 0.6,
    };
  });

  const cardinals = [
    { label: "N", subLabel: "Calma",   angle: -90 },
    { label: "E", subLabel: "Claridad",angle: 0   },
    { label: "S", subLabel: "Energía", angle: 90  },
    { label: "O", subLabel: "Vacío",   angle: 180 },
  ];

  const NEEDLE_L = R_INNER * 0.98;
  const NEEDLE_TAIL = R_INNER * 0.55;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      {/* Static SVG */}
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        {/* Outer faint ring */}
        <Circle cx={CX} cy={CY} r={R_OUTER + 4} stroke="#D4E4DA" strokeWidth="0.5" fill="none" />
        {/* Main ring */}
        <Circle cx={CX} cy={CY} r={R_OUTER} stroke="#B0C8BA" strokeWidth="1.2" fill="none" />
        {/* Mid ring dashed */}
        <Circle cx={CX} cy={CY} r={R_MID} stroke="#C8D8CC" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
        {/* Inner ring */}
        <Circle cx={CX} cy={CY} r={R_INNER} stroke="#B0C8BA" strokeWidth="0.8" fill="none" />
        {/* Center small ring */}
        <Circle cx={CX} cy={CY} r={size * 0.03} stroke="#8FAF98" strokeWidth="1" fill="#F2F6F3" />

        {/* Ticks */}
        {ticks.map((t, i) => (
          <Line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.stroke} strokeWidth={t.width} />
        ))}

        {/* Cardinal labels */}
        {cardinals.map(({ label, subLabel, angle }) => {
          const rad = (angle * Math.PI) / 180;
          const rL = R_OUTER + size * 0.075;
          const x = CX + rL * Math.cos(rad);
          const y = CY + rL * Math.sin(rad);
          return (
            <G key={label}>
              <SvgText x={x} y={y - 5} textAnchor="middle" fontSize={size * 0.052} fontWeight="700" fill={accentColor} letterSpacing="1">
                {label}
              </SvgText>
              <SvgText x={x} y={y + size * 0.035} textAnchor="middle" fontSize={size * 0.034} fill="#8FA898" letterSpacing="0.3">
                {subLabel}
              </SvgText>
            </G>
          );
        })}
      </Svg>

      {/* Animated needle */}
      <Animated.View
        style={{
          position: "absolute",
          width: size, height: size,
          alignItems: "center", justifyContent: "center",
          transform: [{ rotate }],
        }}
      >
        <Svg width={size} height={size}>
          {/* North pointer – accent color, elegant diamond */}
          <Path
            d={`M ${CX} ${CY - NEEDLE_L} L ${CX - size * 0.028} ${CY - size * 0.04} L ${CX} ${CY} L ${CX + size * 0.028} ${CY - size * 0.04} Z`}
            fill={accentColor}
          />
          {/* South tail – muted */}
          <Path
            d={`M ${CX} ${CY + NEEDLE_TAIL} L ${CX - size * 0.02} ${CY + size * 0.03} L ${CX} ${CY} L ${CX + size * 0.02} ${CY + size * 0.03} Z`}
            fill="#B8C8C0"
          />
          {/* Center cap */}
          <Circle cx={CX} cy={CY} r={size * 0.038} fill="#F8F5F0" stroke="#8FAF98" strokeWidth="1.4" />
          <Circle cx={CX} cy={CY} r={size * 0.014} fill={accentColor} />
        </Svg>
      </Animated.View>
    </View>
  );
}

// ─── HOME SCREEN – Selector de intención ─────────────────────────────────────
function HomeScreen({ onSelect }: { onSelect: (i: IntentionKey) => void }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1, duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  const options: { key: IntentionKey; icon: string }[] = [
    { key: "Calma",    icon: "🌿" },
    { key: "Claridad", icon: "☀️" },
    { key: "Energía",  icon: "⚡" },
  ];

  return (
    <Animated.View style={[hStyles.container, { opacity: fadeAnim }]}>
      {/* Decorative rings */}
      <View style={hStyles.bgRing1} />
      <View style={hStyles.bgRing2} />

      <View style={hStyles.topBlock}>
        <Text style={hStyles.eyebrow}>ANTES DE MOVER NADA</Text>
        <Text style={hStyles.title}>¿Cómo quieres{"\n"}sentirte hoy?</Text>
        <Text style={hStyles.subtitle}>
          Elige una dirección.{"\n"}La brújula hará el resto.
        </Text>
      </View>

      <View style={hStyles.cardsBlock}>
        {options.map(({ key, icon }, idx) => {
          const p = PALETTE[key];
          return (
            <Animated.View
              key={key}
              style={{ opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0,1], outputRange: [30, 0] }) }] }}
            >
              <Pressable
                style={({ pressed }: { pressed: boolean }) => [
                  hStyles.intentionCard,
                  { backgroundColor: p.card, borderColor: p.accentLight },
                  pressed && { transform: [{ scale: 0.97 }], opacity: 0.9 },
                ]}
                onPress={() => onSelect(key)}
              >
                {/* Color stripe left */}
                <View style={[hStyles.cardStripe, { backgroundColor: p.accent }]} />

                <View style={hStyles.cardInner}>
                  <Text style={hStyles.cardIcon}>{icon}</Text>
                  <View style={hStyles.cardTextBlock}>
                    <Text style={[hStyles.cardName, { color: p.text }]}>{key}</Text>
                    <Text style={[hStyles.cardLabel, { color: p.accent }]}>{p.label}</Text>
                  </View>
                  <View style={[hStyles.cardArrow, { borderColor: p.accentLight }]}>
                    <Text style={[hStyles.cardArrowText, { color: p.accent }]}>→</Text>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>

      <Text style={hStyles.footnote}>Sin dogma. Sin prisa. Solo conciencia aplicada.</Text>
    </Animated.View>
  );
}

const hStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3EE",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  bgRing1: {
    position: "absolute", top: -100, right: -80,
    width: 280, height: 280, borderRadius: 140,
    borderWidth: 1, borderColor: "#D8E4DC", opacity: 0.6,
  },
  bgRing2: {
    position: "absolute", bottom: -60, left: -60,
    width: 200, height: 200, borderRadius: 100,
    borderWidth: 1, borderColor: "#D8E4DC", opacity: 0.4,
  },
  topBlock: { marginTop: 12 },
  eyebrow: {
    fontSize: 10, fontWeight: "700", letterSpacing: 3,
    color: "#9AAD9E", marginBottom: 10,
  },
  title: {
    fontSize: 36, fontWeight: "900", color: "#1A2820",
    lineHeight: 42, letterSpacing: 0.2, marginBottom: 10,
  },
  subtitle: {
    fontSize: 14, color: "#6A8070", lineHeight: 21, letterSpacing: 0.1,
  },
  cardsBlock: { gap: 14, flex: 1, justifyContent: "center" },
  intentionCard: {
    borderRadius: 20, borderWidth: 1.5,
    flexDirection: "row", alignItems: "stretch",
    overflow: "hidden",
    shadowColor: "#000", shadowOpacity: 0.06,
    shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2,
  },
  cardStripe: { width: 4 },
  cardInner: {
    flex: 1, flexDirection: "row", alignItems: "center",
    paddingVertical: 18, paddingHorizontal: 16, gap: 14,
  },
  cardIcon: { fontSize: 28 },
  cardTextBlock: { flex: 1 },
  cardName: { fontSize: 20, fontWeight: "900", letterSpacing: 0.2, marginBottom: 2 },
  cardLabel: { fontSize: 11, fontWeight: "600", letterSpacing: 0.8, textTransform: "uppercase" },
  cardArrow: {
    width: 34, height: 34, borderRadius: 17,
    borderWidth: 1.5, alignItems: "center", justifyContent: "center",
  },
  cardArrowText: { fontSize: 16, fontWeight: "700" },
  footnote: { textAlign: "center", color: "#9AA89E", fontSize: 11, letterSpacing: 0.3 },
});

// ─── HELPERS ─────────────────────────────────────────────────────────────────

/** Convert raw magnetometer {x,y} to 0–360° heading (0 = North) */
function getHeading(x: number, y: number): number {
  let angle = Math.atan2(y, x) * (180 / Math.PI);
  angle = angle + 90; // rotate so that 0 = North
  if (angle < 0) angle += 360;
  if (angle >= 360) angle -= 360;
  return angle;
}

/** Cardinal name + suggestion from heading */
function headingInfo(heading: number, intention: IntentionKey): {
  cardinal: string;
  cardinalFull: string;
  facing: string;
  suggestion: string;
  matchesIntention: boolean;
} {
  const dirs = [
    { name: "N",  full: "Norte",    min: 337.5, max: 360 },
    { name: "N",  full: "Norte",    min: 0,     max: 22.5 },
    { name: "NE", full: "Noreste",  min: 22.5,  max: 67.5 },
    { name: "E",  full: "Este",     min: 67.5,  max: 112.5 },
    { name: "SE", full: "Sureste",  min: 112.5, max: 157.5 },
    { name: "S",  full: "Sur",      min: 157.5, max: 202.5 },
    { name: "SO", full: "Suroeste", min: 202.5, max: 247.5 },
    { name: "O",  full: "Oeste",    min: 247.5, max: 292.5 },
    { name: "NO", full: "Noroeste", min: 292.5, max: 337.5 },
  ];
  const match = dirs.find((d) => heading >= d.min && heading < d.max) ?? dirs[0];

  const intentionDir: Record<IntentionKey, string> = {
    Calma: "Norte",
    Claridad: "Este",
    Energía: "Sur",
  };
  const targetDir = intentionDir[intention];
  const matchesIntention = match.full === targetDir || match.full.startsWith(targetDir.substring(0, 3));

  const suggestions: Record<IntentionKey, string> = {
    Calma:    `Colócate hacia el Norte para regular el descanso`,
    Claridad: `Colócate hacia el Este para activar el enfoque`,
    Energía:  `Colócate hacia el Sur para despertar el movimiento`,
  };

  return {
    cardinal: match.name,
    cardinalFull: match.full,
    facing: `Estás mirando al ${match.full}`,
    suggestion: matchesIntention
      ? `✓ Orientado correctamente hacia ${match.full}`
      : suggestions[intention],
    matchesIntention,
  };
}

// ─── REAL COMPASS SCREEN ──────────────────────────────────────────────────────
function RealCompassScreen({
  intention,
  onContinue,
  onBack,
}: {
  intention: IntentionKey;
  onContinue: () => void;
  onBack: () => void;
}) {
  const p = PALETTE[intention];
  const [heading, setHeading] = useState<number | null>(null);
  const [available, setAvailable] = useState<boolean>(true);
  const [calibrating, setCalibrating] = useState(true);
  const needleAnim  = useRef(new Animated.Value(0)).current;
  const prevHeading = useRef(0);
  const fadeIn      = useRef(new Animated.Value(0)).current;
  // 0 = misaligned → 1 = aligned. Drives button opacity & ring glow.
  const alignAnim   = useRef(new Animated.Value(0)).current;
  const prevAligned = useRef(false);

  // Entrance fade
  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1, duration: 500,
      easing: Easing.out(Easing.quad), useNativeDriver: true,
    }).start();
  }, []);

  // Magnetometer subscription
  useEffect(() => {
    let sub: { remove: () => void } | null = null;
    let calibTimer: ReturnType<typeof setTimeout>;

    Magnetometer.isAvailableAsync().then((avail) => {
      if (!avail) {
        setAvailable(false);
        setCalibrating(false);
        return;
      }
      Magnetometer.setUpdateInterval(100);
      sub = Magnetometer.addListener(({ x, y }: { x: number; y: number }) => {
        const h = getHeading(x, y);
        setHeading(h);

        // Smooth needle: always take shortest path
        let diff = h - prevHeading.current;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        const next = prevHeading.current + diff;
        prevHeading.current = next;

        Animated.timing(needleAnim, {
          toValue: next,
          duration: 150,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }).start();

        // Alignment detection: is user within ±5° of their intention's cardinal?
        const targetAngle = PALETTE[intention].angle + 90; // angle field is needle rotation; +90 gives true heading
        let delta = Math.abs(h - targetAngle);
        if (delta > 180) delta = 360 - delta;
        const isAligned = delta <= 5;

        if (isAligned !== prevAligned.current) {
          prevAligned.current = isAligned;
          Animated.timing(alignAnim, {
            toValue: isAligned ? 1 : 0,
            duration: 600,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false, // false needed for color interpolation
          }).start();
        }
      });
      calibTimer = setTimeout(() => setCalibrating(false), 1500);
    });

    return () => {
      sub?.remove();
      clearTimeout(calibTimer);
    };
  }, []);

  const info = heading !== null ? headingInfo(heading, intention) : null;

  // Alignment-driven interpolations (useNativeDriver:false branch)
  const ringStroke = alignAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#B0C8BA", p.accent],
  });
  const ringOpacity = alignAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1],
  });
  const btnOpacity = alignAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 1],
  });

  const needleRotate = needleAnim.interpolate({
    inputRange: [-720, 720],
    outputRange: ["-720deg", "720deg"],
  });

  // The compass ring stays fixed; the needle rotates with device heading
  // We also rotate the whole dial opposite to heading so N always faces top
  const dialRotate = needleAnim.interpolate({
    inputRange: [-720, 720],
    outputRange: ["720deg", "-720deg"], // counter-rotate so labels stay oriented
  });

  const SIZE = 260;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const R_OUTER = SIZE * 0.42;
  const R_TICK  = SIZE * 0.40;
  const R_INNER = SIZE * 0.26;
  const NEEDLE_L = R_INNER * 0.98;
  const NEEDLE_TAIL = R_INNER * 0.55;

  const ticks72 = (Array.from({ length: 72 }) as unknown[]).map((_, i: number) => {
    const deg = i * 5;
    const rad = (deg * Math.PI) / 180;
    const isCardinal = deg % 90 === 0;
    const isMajor = deg % 45 === 0;
    const rInner = R_TICK - (isCardinal ? SIZE * 0.07 : isMajor ? SIZE * 0.045 : SIZE * 0.025);
    return {
      x1: CX + R_TICK * Math.cos(rad), y1: CY + R_TICK * Math.sin(rad),
      x2: CX + rInner * Math.cos(rad), y2: CY + rInner * Math.sin(rad),
      stroke: isCardinal ? p.accent : isMajor ? "#9EB0A4" : "#C8D8D0",
      w: isCardinal ? 2 : isMajor ? 1.1 : 0.6,
    };
  });

  const cardinals4 = [
    { l: "N", sub: "Calma",    a: -90 },
    { l: "E", sub: "Claridad", a: 0   },
    { l: "S", sub: "Energía",  a: 90  },
    { l: "O", sub: "Vacío",    a: 180 },
  ];

  return (
    <Animated.View style={[rStyles.container, { backgroundColor: p.bg, opacity: fadeIn }]}>
      <View style={rStyles.bgDecorA} />
      <View style={rStyles.bgDecorB} />

      {/* Header */}
      <View style={rStyles.header}>
        <Pressable onPress={onBack} style={rStyles.backBtn}>
          <Text style={[rStyles.backText, { color: p.accent }]}>← Cambiar</Text>
        </Pressable>
        <View style={[rStyles.badge, { borderColor: p.accentLight }]}>
          <Text style={[rStyles.badgeText, { color: p.accent }]}>Brújula Real</Text>
        </View>
      </View>

      {/* Title */}
      <View style={rStyles.titleBlock}>
        <Text style={[rStyles.eyebrow, { color: p.accentLight }]}>INTENCIÓN · {intention.toUpperCase()}</Text>
        <Text style={[rStyles.title, { color: p.text }]}>Orienta tu{"\n"}espacio</Text>
      </View>

      {/* Compass */}
      <View style={rStyles.compassWrap}>
        {/* Outer indicator ring stays fixed — "N" always at top via counter-rotation */}
        <View style={{ width: SIZE, height: SIZE, alignItems: "center", justifyContent: "center" }}>

          {/* Alignment glow ring — animated color, sits outside the rotating dial */}
          <Animated.View
            style={{
              position: "absolute",
              width: SIZE, height: SIZE,
              borderRadius: SIZE / 2,
              borderWidth: 2,
              borderColor: ringStroke,
              opacity: alignAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.9] }),
            }}
          />

          {/* Rotating dial (labels spin with device so they always face user) */}
          <Animated.View style={{ position: "absolute", width: SIZE, height: SIZE, transform: [{ rotate: dialRotate }] }}>
            <Svg width={SIZE} height={SIZE}>
              <Circle cx={CX} cy={CY} r={R_OUTER + 4} stroke="#D4E4DA" strokeWidth="0.5" fill="none" />
              <Circle cx={CX} cy={CY} r={R_OUTER} stroke="#B0C8BA" strokeWidth="1.2" fill="none" />
              <Circle cx={CX} cy={CY} r={SIZE * 0.36} stroke="#C8D8CC" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
              <Circle cx={CX} cy={CY} r={R_INNER} stroke="#B0C8BA" strokeWidth="0.8" fill="none" />
              {ticks72.map((t, i) => (
                <Line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.stroke} strokeWidth={t.w} />
              ))}
              {cardinals4.map(({ l, sub, a }) => {
                const rad = (a * Math.PI) / 180;
                const rL = R_OUTER + SIZE * 0.075;
                const x = CX + rL * Math.cos(rad);
                const y = CY + rL * Math.sin(rad);
                return (
                  <G key={l}>
                    <SvgText x={x} y={y - 5} textAnchor="middle" fontSize={SIZE * 0.052} fontWeight="700" fill={p.accent} letterSpacing="1">{l}</SvgText>
                    <SvgText x={x} y={y + SIZE * 0.035} textAnchor="middle" fontSize={SIZE * 0.032} fill="#8FA898" letterSpacing="0.3">{sub}</SvgText>
                  </G>
                );
              })}
            </Svg>
          </Animated.View>

          {/* Fixed North indicator triangle at top */}
          <View style={rStyles.northIndicator}>
            <View style={[rStyles.northTriangle, { borderBottomColor: p.accent }]} />
          </View>

          {/* Needle — fixed pointing North (device heading compensated by dial rotation) */}
          <Svg width={SIZE} height={SIZE} style={{ position: "absolute" }}>
            <Path
              d={`M ${CX} ${CY - NEEDLE_L} L ${CX - SIZE * 0.028} ${CY - SIZE * 0.04} L ${CX} ${CY} L ${CX + SIZE * 0.028} ${CY - SIZE * 0.04} Z`}
              fill={calibrating ? "#B8C8C0" : p.accent}
            />
            <Path
              d={`M ${CX} ${CY + NEEDLE_TAIL} L ${CX - SIZE * 0.02} ${CY + SIZE * 0.03} L ${CX} ${CY} L ${CX + SIZE * 0.02} ${CY + SIZE * 0.03} Z`}
              fill="#B8C8C0"
            />
            <Circle cx={CX} cy={CY} r={SIZE * 0.038} fill="#F8F5F0" stroke="#8FAF98" strokeWidth="1.4" />
            <Circle cx={CX} cy={CY} r={SIZE * 0.014} fill={calibrating ? "#B8C8C0" : p.accent} />
          </Svg>

          {/* Heading readout in center */}
          {!calibrating && heading !== null && (
            <View style={rStyles.headingBubble} pointerEvents="none">
              <Text style={[rStyles.headingDeg, { color: p.text }]}>{Math.round(heading)}°</Text>
            </View>
          )}
        </View>
      </View>

      {/* Status card */}
      <View style={[rStyles.statusCard, { backgroundColor: p.card, borderColor: info?.matchesIntention ? p.accent : p.accentLight }]}>
        {!available ? (
          <>
            <Text style={[rStyles.statusTitle, { color: p.text }]}>Sensor no disponible</Text>
            <Text style={[rStyles.statusBody, { color: p.accent }]}>Este dispositivo no tiene magnetómetro.</Text>
          </>
        ) : calibrating ? (
          <>
            <Text style={[rStyles.statusTitle, { color: p.text }]}>Calibrando…</Text>
            <Text style={[rStyles.statusBody, { color: p.accent }]}>Mueve el teléfono en forma de 8.</Text>
          </>
        ) : info ? (
          <>
            <Text style={[rStyles.statusFacing, { color: p.text }]}>{info.facing}</Text>
            <Text style={[
              rStyles.statusSuggestion,
              { color: info.matchesIntention ? p.accent : p.text, fontWeight: info.matchesIntention ? "700" : "400" }
            ]}>
              {info.suggestion}
            </Text>
          </>
        ) : null}
      </View>

      {/* CTA — opacity 70% until aligned, 100% when on target */}
      <Animated.View style={{ opacity: btnOpacity }}>
        <Pressable style={[rStyles.ctaBtn, { backgroundColor: p.accent }]} onPress={onContinue}>
          <Text style={rStyles.ctaText}>CONTINUAR →</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const rStyles = StyleSheet.create({
  container: {
    flex: 1, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 28,
    justifyContent: "space-between", overflow: "hidden",
  },
  bgDecorA: {
    position: "absolute", top: -80, right: -80,
    width: 260, height: 260, borderRadius: 130,
    borderWidth: 1, borderColor: "rgba(0,0,0,0.03)",
  },
  bgDecorB: {
    position: "absolute", bottom: -100, left: -80,
    width: 300, height: 300, borderRadius: 150,
    borderWidth: 1, borderColor: "rgba(0,0,0,0.02)",
  },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  backBtn: { paddingVertical: 8, paddingHorizontal: 4 },
  backText: { fontSize: 13, fontWeight: "700", letterSpacing: 0.3 },
  badge: {
    borderWidth: 1, paddingVertical: 5, paddingHorizontal: 14, borderRadius: 999,
  },
  badgeText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.8 },
  titleBlock: { marginTop: 4 },
  eyebrow: { fontSize: 10, fontWeight: "700", letterSpacing: 3, marginBottom: 4 },
  title: { fontSize: 30, fontWeight: "900", lineHeight: 36, letterSpacing: 0.2 },
  compassWrap: { alignItems: "center", justifyContent: "center" },
  northIndicator: {
    position: "absolute", top: 2, alignSelf: "center",
    alignItems: "center", zIndex: 10,
  },
  northTriangle: {
    width: 0, height: 0,
    borderLeftWidth: 6, borderRightWidth: 6, borderBottomWidth: 10,
    borderLeftColor: "transparent", borderRightColor: "transparent",
  },
  headingBubble: {
    position: "absolute",
    alignItems: "center", justifyContent: "center",
  },
  headingDeg: {
    fontSize: 15, fontWeight: "900", letterSpacing: 0.5,
  },
  statusCard: {
    borderWidth: 1.5, borderRadius: 20,
    paddingVertical: 16, paddingHorizontal: 20,
    gap: 6,
  },
  statusTitle: { fontSize: 15, fontWeight: "800", letterSpacing: 0.2 },
  statusBody: { fontSize: 13, lineHeight: 19, fontStyle: "italic" },
  statusFacing: { fontSize: 15, fontWeight: "800", letterSpacing: 0.2 },
  statusSuggestion: { fontSize: 13, lineHeight: 19, letterSpacing: 0.1 },
  ctaBtn: {
    borderRadius: 16, paddingVertical: 17, alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2,
  },
  ctaText: { color: "#FFF", fontSize: 14, fontWeight: "900", letterSpacing: 2 },
});

// ─── CONFIRM SCREEN – Dirección elegida + brújula ────────────────────────────
function ConfirmScreen({
  intention,
  onConfirm,
  onBack,
}: {
  intention: IntentionKey;
  onConfirm: () => void;
  onBack: () => void;
}) {
  const p = PALETTE[intention];
  const needleRot = useRef(new Animated.Value(-90)).current; // start pointing North
  const bgAnim    = useRef(new Animated.Value(0)).current;
  const fadeIn    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance fade
    Animated.timing(fadeIn, {
      toValue: 1, duration: 500,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();

    // Needle sweeps from North to target
    Animated.timing(needleRot, {
      toValue: p.angle,
      duration: 900,
      delay: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[cStyles.container, { backgroundColor: p.bg, opacity: fadeIn }]}>
      {/* Faint concentric circles in BG */}
      <View style={cStyles.bgDecorA} />
      <View style={cStyles.bgDecorB} />

      {/* Header */}
      <View style={cStyles.header}>
        <Pressable onPress={onBack} style={cStyles.backBtn}>
          <Text style={[cStyles.backText, { color: p.accent }]}>← Cambiar</Text>
        </Pressable>
        <View style={[cStyles.badge, { borderColor: p.accentLight }]}>
          <Text style={[cStyles.badgeText, { color: p.accent }]}>Dirección elegida</Text>
        </View>
      </View>

      {/* Title block */}
      <View style={cStyles.titleBlock}>
        <Text style={[cStyles.hasChosen, { color: p.accentLight }]}>Has elegido</Text>
        <Text style={[cStyles.intentionName, { color: p.text }]}>{intention}</Text>
        <Text style={[cStyles.orientamos, { color: p.accent }]}>
          Ahora orientamos tu espacio.
        </Text>
      </View>

      {/* Compass centrado */}
      <View style={cStyles.compassWrap}>
        <LuxuryCompass
          accentColor={p.accent}
          needleRotation={needleRot}
          size={260}
        />
      </View>

      {/* Symbolic message */}
      <View style={[cStyles.symbolBox, { backgroundColor: p.card, borderColor: p.accentLight }]}>
        <Text style={[cStyles.symbolText, { color: p.text }]}>{p.symbol}</Text>
      </View>

      {/* CTA */}
      <Pressable
        style={[cStyles.ctaBtn, { backgroundColor: p.accent }]}
        onPress={onConfirm}
      >
        <Text style={cStyles.ctaText}>COMENZAR RECORRIDO</Text>
      </Pressable>
    </Animated.View>
  );
}

const cStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 26,
    paddingTop: 12,
    paddingBottom: 32,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  bgDecorA: {
    position: "absolute", top: -80, right: -80,
    width: 260, height: 260, borderRadius: 130,
    borderWidth: 1, borderColor: "rgba(0,0,0,0.04)",
  },
  bgDecorB: {
    position: "absolute", bottom: -100, left: -80,
    width: 300, height: 300, borderRadius: 150,
    borderWidth: 1, borderColor: "rgba(0,0,0,0.03)",
  },
  header: {
    flexDirection: "row", alignItems: "center",
    justifyContent: "space-between", marginBottom: 4,
  },
  backBtn: { paddingVertical: 8, paddingHorizontal: 4 },
  backText: { fontSize: 13, fontWeight: "700", letterSpacing: 0.3 },
  badge: {
    borderWidth: 1, paddingVertical: 5, paddingHorizontal: 14,
    borderRadius: 999,
  },
  badgeText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.8, textTransform: "uppercase" },

  titleBlock: { alignItems: "center", marginTop: 4 },
  hasChosen: { fontSize: 12, fontWeight: "600", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 },
  intentionName: {
    fontSize: 42, fontWeight: "900", letterSpacing: 0.5,
    textAlign: "center", lineHeight: 46, marginBottom: 8,
  },
  orientamos: { fontSize: 14, fontWeight: "500", letterSpacing: 0.2, textAlign: "center" },

  compassWrap: { alignItems: "center", justifyContent: "center" },

  symbolBox: {
    borderWidth: 1, borderRadius: 18,
    paddingVertical: 16, paddingHorizontal: 22,
    alignItems: "center",
  },
  symbolText: {
    fontSize: 15, fontWeight: "600", lineHeight: 22,
    textAlign: "center", letterSpacing: 0.2, fontStyle: "italic",
  },

  ctaBtn: {
    borderRadius: 16, paddingVertical: 18,
    alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.12,
    shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  ctaText: {
    color: "#FFFFFF", fontSize: 14, fontWeight: "900",
    letterSpacing: 2, textTransform: "uppercase",
  },
});

// ─── CARDS SCREEN ─────────────────────────────────────────────────────────────
function CardsScreen({
  intention,
  onBack,
}: {
  intention: IntentionKey | null;
  onBack: () => void;
}) {
  const cards: DeckCard[] = useMemo(
    () => [
      {
        id: "pause",
        title: "1) Detente 10 segundos",
        body: "Sin mover nada, mira tu espacio. ¿Qué zona te llama primero?",
        micro: "Micro-acto: solo nómbrala en voz baja. Eso ya ordena la mente.",
      },
      {
        id: "breathe",
        title: "2) Respira",
        body: "Inhala lento… exhala más lento. ¿Tu cuerpo se relaja o se tensa?",
        micro: "Micro-acto: suelta hombros y mandíbula al exhalar.",
      },
      {
        id: "one",
        title: "3) Un solo movimiento",
        body: "Elige una acción mínima con intención. Solo una.",
        micro: "Ejemplos: abrir una ventana, enderezar un objeto, retirar un estorbo.",
      },
    ],
    []
  );

  const total = cards.length;
  const [index, setIndex] = useState(0);

  const canPrev = index > 0;
  const canNext = index < total - 1;

  const goPrev = () => {
    if (!canPrev) return;
    setIndex((v) => v - 1);
  };

  const goNext = () => {
    if (!canNext) {
      onBack();
      return;
    }
    setIndex((v) => v + 1);
  };

  const c = cards[index];

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Inicio</Text>
        </Pressable>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {index + 1}/{total}
          </Text>
        </View>
      </View>

      <View style={{ flex: 1, justifyContent: "center" }}>
        <View style={styles.cardLarge}>
          <Text style={styles.cardTitle}>Registro del espacio</Text>
          <Text style={styles.cardText}>
            Intención:{" "}
            <Text style={styles.inlineStrong}>
              {intention ?? "sin elegir"}
            </Text>
          </Text>

          <View style={styles.divider} />

          <Text style={styles.stepTitle}>{c.title}</Text>
          <Text style={styles.stepBody}>{c.body}</Text>

          <View style={styles.microBox}>
            <Text style={styles.microTitle}>Micro-acto</Text>
            <Text style={styles.microText}>{c.micro}</Text>
          </View>
        </View>
      </View>

      <View style={styles.navRow}>
        <Pressable
          onPress={goPrev}
          style={[styles.navBtn, !canPrev && styles.navBtnDisabled]}
          disabled={!canPrev}
        >
          <Text style={[styles.navText, !canPrev && styles.navTextDisabled]}>
            Anterior
          </Text>
        </Pressable>

        <Pressable onPress={goNext} style={styles.navBtnPrimary}>
          <Text style={styles.navTextPrimary}>
            {canNext ? "Siguiente" : "Terminar"}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>
        Hoy no buscamos perfección: buscamos dirección.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7F5" },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    justifyContent: "space-between",
  },

  header: { marginTop: 12 },
  title: {
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: 0.5,
    lineHeight: 40,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 6,
  },
  subtitle: { marginTop: 10, fontSize: 16, lineHeight: 22, color: "#5C6F66" },

  topRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: { paddingVertical: 8, paddingHorizontal: 10 },
  backText: { color: "#2E3A34", fontSize: 14, fontWeight: "800" },

  badge: {
    borderWidth: 1,
    borderColor: "#D7E3DC",
    backgroundColor: "#FFFFFF",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: { color: "#2E3A34", fontSize: 12, fontWeight: "900" },

  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    shadowColor: "black",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  cardLarge: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    shadowColor: "black",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2E3A34",
    marginBottom: 6,
  },
  cardText: { fontSize: 14, lineHeight: 20, color: "#5C6F66", marginBottom: 10 },
  inlineStrong: { color: "#2E3A34", fontWeight: "900" },

  divider: { height: 1, backgroundColor: "#EEF3F0", marginVertical: 12 },

  stepTitle: { fontSize: 16, fontWeight: "900", color: "#2E3A34", marginBottom: 6 },
  stepBody: { fontSize: 14, lineHeight: 20, color: "#5C6F66" },

  microBox: {
    marginTop: 14,
    borderWidth: 1,
    borderColor: "#D7E3DC",
    backgroundColor: "#F1F6F3",
    padding: 12,
    borderRadius: 14,
  },
  microTitle: { fontSize: 12, fontWeight: "900", color: "#2E3A34", marginBottom: 6 },
  microText: { fontSize: 13, lineHeight: 19, color: "#2E3A34" },

  pillsRow: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  stepsCol: { gap: 10, marginTop: 8 },
  stepRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  stepNum: { fontSize: 20 },
  stepLabel: { fontSize: 15, fontWeight: "700", color: "#2E3A34" },
  pill: {
    borderWidth: 1,
    borderColor: "#D7E3DC",
    backgroundColor: "#F1F6F3",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  pillActive: { backgroundColor: "#2E3A34", borderColor: "#2E3A34" },
  pillText: { color: "#2E3A34", fontSize: 14, fontWeight: "700" },
  pillTextActive: { color: "white" },

  button: {
    backgroundColor: "#6B8F71",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "800", letterSpacing: 0.2 },

  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  navBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D7E3DC",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  navBtnDisabled: { opacity: 0.5 },
  navText: { color: "#2E3A34", fontSize: 14, fontWeight: "900" },
  navTextDisabled: { color: "#2E3A34" },

  navBtnPrimary: {
    flex: 1,
    backgroundColor: "#2E3A34",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  navTextPrimary: { color: "white", fontSize: 14, fontWeight: "900" },

  footer: { textAlign: "center", color: "#7A8C84", fontSize: 12 },
});

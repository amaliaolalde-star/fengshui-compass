import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { cardMap } from '../data/cards';
import CardView from '../components/CardView';
import { theme } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/useAppStore';

const RouteScreen = ({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Route'>) => {
  const { cardIds, title, mode } = route.params;
  const [index, setIndex] = useState(0);
  const markMapComplete = useAppStore((state) => state.markMapComplete);

  const currentId = cardIds[index];
  const currentCard = currentId ? cardMap[currentId] : undefined;
  const total = cardIds.length;

  const progressLabel = useMemo(
    () => `Paso ${Math.min(index + 1, total)} de ${total}`,
    [index, total]
  );

  const handleAdvance = () => {
    if (currentId && mode === 'map') {
      markMapComplete(currentId);
    }
    if (index + 1 < total) {
      setIndex((prev) => prev + 1);
    } else {
      navigation.goBack();
    }
  };

  if (!currentCard) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No hay ruta disponible.</Text>
      </View>
    );
  }

return (
  <View style={styles.container}>
    <Text style={{ color: 'blue', fontSize: 18, marginBottom: 8 }}>
      ROUTE SCREEN ✅
    </Text>

    <Text style={styles.title}>{title}</Text>
    <Text style={styles.progress}>{progressLabel}</Text>

    <View style={{ flex: 1 }}>
      <CardView card={currentCard} />
    </View>

    <View style={styles.actions}>
      <TouchableOpacity
  style={styles.primaryButton}
  onPress={() => {
    console.log("✅ PRESIONADO");
    handleAdvance();
  }}
>
  <Text style={styles.primaryText}>
    {index + 1 < total ? 'Siguiente' : 'Listo'}
  </Text>
</TouchableOpacity>
    </View>
  </View>
);
  
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.text,
  },
  progress: {
    fontSize: 14,
    color: theme.colors.mutedText,
    marginBottom: theme.spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.md,
    gap: theme.spacing.md,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: theme.colors.text,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
  },
  secondaryText: {
    color: theme.colors.text,
    fontWeight: '600',
  },
});

export default RouteScreen;

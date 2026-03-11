import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { cardMap, mapPathIds } from '../data/cards';
import { theme } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/useAppStore';

const MapPathScreen = ({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'MapPath'>) => {
  const completed = useAppStore((state) => state.mapCompleted);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Ruta del mapa</Text>
      <Text style={styles.subtitle}>Sigue la ruta completa de aprendizaje, paso a paso.</Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() =>
          navigation.navigate('Route', {
            title: 'Ruta del mapa',
            cardIds: mapPathIds,
            mode: 'map',
          })
        }
      >
        <Text style={styles.primaryText}>Iniciar la ruta</Text>
      </TouchableOpacity>

      <View style={styles.list}>
        {mapPathIds.map((id, index) => {
          const card = cardMap[id];
          if (!card) {
            return null;
          }
          const isDone = completed.includes(id);
          return (
            <View key={id} style={styles.row}>
              <Text style={styles.step}>{index}</Text>
              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>{card.title}</Text>
                <Text style={styles.rowStatus}>{isDone ? 'Completado' : 'Pendiente'}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.mutedText,
  },
  primaryButton: {
    backgroundColor: theme.colors.text,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  list: {
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  step: {
    width: 32,
    height: 32,
    borderRadius: 16,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: theme.colors.mapPath,
    color: theme.colors.text,
    fontWeight: '600',
  },
  rowContent: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  rowStatus: {
    fontSize: 12,
    color: theme.colors.mutedText,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default MapPathScreen;

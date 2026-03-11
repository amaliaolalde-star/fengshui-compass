import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { strings } from '../strings';
import { getWorkshopRoute, WorkshopGoalId } from '../lib/recommender';
import { useAppStore } from '../store/useAppStore';
import type { RootStackParamList } from '../navigation/types';

const goals: { id: WorkshopGoalId; label: string; description: string }[] = [
  { id: 'sleep', label: strings.workshopGoals.sleep, description: 'Prepara señales de descanso.' },
  { id: 'work', label: strings.workshopGoals.work, description: 'Enfoca sin tensión.' },
  { id: 'calm', label: strings.workshopGoals.calm, description: 'Baja el ritmo del ambiente.' },
  { id: 'organize', label: strings.workshopGoals.organize, description: 'Haz espacio para el flujo.' },
  { id: 'receive', label: strings.workshopGoals.receive, description: 'Recibe visitas con suavidad.' },
];

const WorkshopScreen = ({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Workshop'>) => {
  const lifePath = useAppStore((state) => state.lifePath);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Elige un objetivo</Text>
      <Text style={styles.subtitle}>Armaremos una ruta simple de cartas.</Text>
      {goals.map((goal) => (
        <TouchableOpacity
          key={goal.id}
          style={styles.goalCard}
          onPress={() =>
            navigation.navigate('Route', {
              title: goal.label,
              cardIds: getWorkshopRoute(goal.id, lifePath),
              mode: 'workshop',
            })
          }
        >
          <Text style={styles.goalTitle}>{goal.label}</Text>
          <Text style={styles.goalDescription}>{goal.description}</Text>
        </TouchableOpacity>
      ))}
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
    marginBottom: theme.spacing.sm,
  },
  goalCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  goalDescription: {
    fontSize: 14,
    color: theme.colors.mutedText,
  },
});

export default WorkshopScreen;

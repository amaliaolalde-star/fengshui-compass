import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { strings } from '../strings';
import type { RootStackParamList } from '../navigation/types';

const HomeScreen = ({ navigation }: NativeStackScreenProps<RootStackParamList, 'Home'>) => (
  <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <Text style={styles.title}>Elige tu entrada</Text>
    <Text style={styles.subtitle}>Pasos cortos y tranquilos antes de mover nada.</Text>

    <ModeCard
      title={strings.modes.dailyPulse}
      description="1 a 2 cartas sugeridas según tu ritmo."
      color={theme.colors.dailyPulse}
      onPress={() => navigation.navigate('DailyPulse')}
    />
    <ModeCard
      title={strings.modes.workshop}
      description="Elige un objetivo y sigue una ruta corta."
      color={theme.colors.workshop}
      onPress={() => navigation.navigate('Workshop')}
    />
    <ModeCard
      title={strings.modes.mapPath}
      description="Recorre la ruta completa de aprendizaje en orden."
      color={theme.colors.mapPath}
      onPress={() => navigation.navigate('MapPath')}
    />

    <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
      <Text style={styles.profileText}>Perfil y ritmo</Text>
    </TouchableOpacity>
  </ScrollView>
);

const ModeCard = ({
  title,
  description,
  color,
  onPress,
}: {
  title: string;
  description: string;
  color: string;
  onPress: () => void;
}) => (
  <TouchableOpacity style={[styles.card, { borderColor: color }]} onPress={onPress}>
    <View style={[styles.cardAccent, { backgroundColor: color }]} />
    <View style={styles.cardBody}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </View>
  </TouchableOpacity>
);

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
    fontSize: 24,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.mutedText,
    marginBottom: theme.spacing.md,
  },
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    overflow: 'hidden',
  },
  cardAccent: {
    width: 8,
  },
  cardBody: {
    padding: theme.spacing.md,
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  cardDescription: {
    fontSize: 14,
    color: theme.colors.mutedText,
    lineHeight: 19,
  },
  profileButton: {
    marginTop: theme.spacing.lg,
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.text,
  },
  profileText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default HomeScreen;

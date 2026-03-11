import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { cardMap } from '../data/cards';
import CardView from '../components/CardView';
import { getDailyPulseCards } from '../lib/recommender';
import { useAppStore } from '../store/useAppStore';
import { theme } from '../theme';
import type { RootStackParamList } from '../navigation/types';

const DailyPulseScreen = ({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'DailyPulse'>) => {
  const lifePath = useAppStore((state) => state.lifePath);
  const preferenceTone = useAppStore((state) => state.preferenceTone);
  const history = useAppStore((state) => state.history);
  const addHistory = useAppStore((state) => state.addHistory);
  const lastRecorded = useRef<string>('');
  const [recommendedIds, setRecommendedIds] = useState<string[]>([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      const next = getDailyPulseCards({ lifePath, preferenceTone, history });
      setRecommendedIds(next);
    });
    return unsubscribe;
  }, [navigation, lifePath, preferenceTone, history]);

  useEffect(() => {
    const key = recommendedIds.join('|');
    if (recommendedIds.length > 0 && key !== lastRecorded.current) {
      addHistory(recommendedIds);
      lastRecorded.current = key;
    }
  }, [recommendedIds, addHistory]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tu pulso diario</Text>
      <Text style={styles.subtitle}>Un pequeño impulso para hoy. Toca una carta para profundizar.</Text>
      <View style={styles.list}>
        {recommendedIds.map((id) => {
          const card = cardMap[id];
          if (!card) {
            return null;
          }
          return (
            <TouchableOpacity
              key={id}
              onPress={() => navigation.navigate('Card', { cardId: id })}
            >
              <CardView card={card} />
            </TouchableOpacity>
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
  list: {
    gap: theme.spacing.md,
  },
});

export default DailyPulseScreen;

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Card } from '../data/cards';
import { theme } from '../theme';

const categoryLabels: Record<Card['category'], string> = {
  orientation: 'orientación',
  object: 'objeto',
  rhythm: 'ritmo',
};

const CardView = ({ card, showAction = true }: { card: Card; showAction?: boolean }) => (
  <View style={styles.card}>
    <View style={[styles.accent, { backgroundColor: card.accentColor }]} />
    <View style={styles.content}>
      <Text style={styles.title}>{card.title}</Text>
      {showAction ? <Text style={styles.action}>{card.shortActionText}</Text> : null}
      <Text style={styles.meta}>Categoría: {categoryLabels[card.category]}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  accent: {
    width: 10,
  },
  content: {
    flex: 1,
    padding: theme.spacing.md,
  },
  title: {
    fontSize: 18,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  action: {
    fontSize: 15,
    color: theme.colors.mutedText,
    marginBottom: theme.spacing.sm,
    lineHeight: 20,
  },
  meta: {
    fontSize: 12,
    color: theme.colors.mutedText,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default CardView;

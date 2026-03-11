import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { cardMap } from '../data/cards';
import CardView from '../components/CardView';
import { theme } from '../theme';
import type { RootStackParamList } from '../navigation/types';

const CardScreen = ({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Card'>) => {
  const card = cardMap[route.params.cardId];

  if (!card) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Carta no encontrada.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carta</Text>
      <CardView card={card} />
      <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.goBack()}>
        <Text style={styles.primaryText}>Volver</Text>
      </TouchableOpacity>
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
  primaryButton: {
    backgroundColor: theme.colors.text,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default CardScreen;

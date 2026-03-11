import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { calculateLifePath, parseDobString } from '../lib/numerology';
import { theme } from '../theme';
import { strings } from '../strings';
import { useAppStore } from '../store/useAppStore';
import type { RootStackParamList } from '../navigation/types';

const ProfileScreen = ({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Profile'>) => {
  const dob = useAppStore((state) => state.dob);
  const lifePath = useAppStore((state) => state.lifePath);
  const preferenceTone = useAppStore((state) => state.preferenceTone);
  const primarySpace = useAppStore((state) => state.primarySpace);
  const setDob = useAppStore((state) => state.setDob);
  const setLifePath = useAppStore((state) => state.setLifePath);
  const setPreferenceTone = useAppStore((state) => state.setPreferenceTone);
  const setPrimarySpace = useAppStore((state) => state.setPrimarySpace);

  const [dobInput, setDobInput] = useState(dob);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!dobInput) {
      setError('Ingresa una fecha de nacimiento.');
      return;
    }
    const parsed = parseDobString(dobInput);
    if (!parsed) {
      setError('Usa el formato AAAA-MM-DD.');
      return;
    }
    const value = calculateLifePath(parsed);
    setDob(dobInput);
    setLifePath(value);
    setError('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{strings.profile.title}</Text>

      <Text style={styles.label}>{strings.profile.dobLabel}</Text>
      <TextInput
        style={styles.input}
        placeholder="1988-04-25"
        placeholderTextColor={theme.colors.mutedText}
        value={dobInput}
        onChangeText={setDobInput}
        keyboardType="numbers-and-punctuation"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
        <Text style={styles.primaryText}>Guardar y calcular</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.label}>{strings.profile.lifePathLabel}</Text>
        <Text style={styles.value}>{lifePath ? lifePath : 'Sin definir'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{strings.profile.preferenceLabel}</Text>
        <View style={styles.toggleRow}>
          <ToggleButton
            label={strings.profile.gentle}
            isActive={preferenceTone === 'gentle'}
            onPress={() => setPreferenceTone('gentle')}
          />
          <ToggleButton
            label={strings.profile.active}
            isActive={preferenceTone === 'active'}
            onPress={() => setPreferenceTone('active')}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{strings.profile.primarySpaceLabel}</Text>
        <View style={styles.toggleRow}>
          {(['Dormitorio', 'Trabajo', 'Sala'] as const).map((space) => (
            <ToggleButton
              key={space}
              label={space}
              isActive={primarySpace === space}
              onPress={() => setPrimarySpace(space)}
            />
          ))}
        </View>
      </View>

      <Text style={styles.disclaimer}>{strings.profile.disclaimer}</Text>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.goBack()}>
        <Text style={styles.secondaryText}>Volver</Text>
      </TouchableOpacity>
    </View>
  );
};

const ToggleButton = ({
  label,
  isActive,
  onPress,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.toggle, isActive ? styles.toggleActive : null]}
  >
    <Text style={[styles.toggleText, isActive ? styles.toggleTextActive : null]}>{label}</Text>
  </TouchableOpacity>
);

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
  label: {
    fontSize: 14,
    color: theme.colors.mutedText,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.sm,
    color: theme.colors.text,
  },
  error: {
    color: '#B4534B',
    fontSize: 12,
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
  section: {
    gap: theme.spacing.xs,
  },
  value: {
    fontSize: 18,
    color: theme.colors.text,
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  toggle: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  toggleActive: {
    backgroundColor: theme.colors.text,
    borderColor: theme.colors.text,
  },
  toggleText: {
    color: theme.colors.text,
    fontSize: 13,
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  disclaimer: {
    fontSize: 12,
    color: theme.colors.mutedText,
    marginTop: theme.spacing.sm,
  },
  secondaryButton: {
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

export default ProfileScreen;

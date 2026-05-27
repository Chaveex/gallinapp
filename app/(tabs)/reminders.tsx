import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY } from '../../constants/tokens';
import MTitle from '../../components/memphis/MTitle';
import MShape from '../../components/memphis/MShape';

export default function RemindersScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 40 }]}>
      <MShape type="triangle" size={48} color={COLORS.teal} style={{ alignSelf: 'center', marginBottom: 16 }} />
      <MTitle style={{ textAlign: 'center' }}>RAPPELS</MTitle>
      <Text style={styles.subtitle}>Disponible en Phase 3 🔔</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper, alignItems: 'center', justifyContent: 'center' },
  subtitle: { ...TYPOGRAPHY.body, fontSize: 14, color: COLORS.muted, marginTop: 8 },
});

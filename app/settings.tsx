import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { COLORS, TYPOGRAPHY } from '../constants/tokens';
import MTitle from '../components/memphis/MTitle';
import MBtn from '../components/memphis/MBtn';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <MTitle size={28} style={{ paddingHorizontal: 16 }}>RÉGLAGES</MTitle>
      <Text style={styles.stub}>Disponible en Phase 3</Text>
      <MBtn label="← Retour" onPress={() => router.back()} variant="ghost" style={{ margin: 16 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper },
  stub: { ...TYPOGRAPHY.body, fontSize: 14, color: COLORS.muted, paddingHorizontal: 16, marginTop: 8 },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY } from '../../constants/tokens';
import MTitle from '../../components/memphis/MTitle';
import MShape from '../../components/memphis/MShape';
import MemphisHen from '../../components/memphis/MemphisHen';

export default function MeScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 40 }]}>
      <MemphisHen size={80} body={COLORS.teal} crest="pompon" accent={COLORS.pink} />
      <MTitle style={{ textAlign: 'center', marginTop: 16 }}>MOI</MTitle>
      <Text style={styles.subtitle}>Profil & expert poule{'\n'}Disponible en Phase 4 🐓</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper, alignItems: 'center', justifyContent: 'center' },
  subtitle: { ...TYPOGRAPHY.body, fontSize: 14, color: COLORS.muted, marginTop: 8, textAlign: 'center' },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY } from '../../constants/tokens';
import { useFlockStore } from '../../store/flockStore';
import MTitle from '../../components/memphis/MTitle';
import MMicro from '../../components/memphis/MMicro';
import MBtn from '../../components/memphis/MBtn';
import MProgressBar from '../../components/memphis/MProgressBar';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MemphisHen from '../../components/memphis/MemphisHen';

export default function AddStep1() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const flockName = useFlockStore((s) => s.flockName);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <MTerrainDots />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <MMicro size={12} bold color={COLORS.ink}>NOUVELLE POULE</MMicro>
          <MMicro size={12}>1 / 4</MMicro>
        </View>
        <MTitle size={22} style={{ marginTop: 4 }}>CHOISIR LE CHEPTEL</MTitle>
        <MProgressBar steps={4} current={1} />
      </View>

      {/* Contenu */}
      <View style={styles.content}>
        <MemphisHen size={100} body={COLORS.pink} crest="pompon" accent={COLORS.yellow} />
        <MTitle size={18} style={{ textAlign: 'center', marginTop: 16 }}>
          {flockName}
        </MTitle>
        <MMicro size={13} color={COLORS.ink} style={{ textAlign: 'center', marginTop: 6 }}>
          Tu vas ajouter une poule à ce cheptel.
        </MMicro>
      </View>

      {/* CTAs */}
      <View style={[styles.ctas, { paddingBottom: insets.bottom + 16 }]}>
        <MBtn label="← Annuler" onPress={() => router.back()} variant="ghost" style={{ flex: 1, marginRight: 8 }} />
        <MBtn
          label="Suivant →"
          onPress={() => router.push('/add/info')}
          color={COLORS.pink}
          style={{ flex: 2 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.tealLt },
  header: { paddingHorizontal: 20, paddingBottom: 12, zIndex: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, zIndex: 10 },
  ctas: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 12, zIndex: 10 },
});

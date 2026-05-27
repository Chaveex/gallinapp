import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY } from '../../constants/tokens';
import { useFlockStore } from '../../store/flockStore';
import MTitle from '../../components/memphis/MTitle';
import MChip from '../../components/memphis/MChip';
import MMicro from '../../components/memphis/MMicro';
import MCard from '../../components/memphis/MCard';

const TAG_COLOR = {
  ponte:  COLORS.yellow,
  santé:  COLORS.teal,
  humeur: COLORS.pink,
  autre:  COLORS.purpleLt,
};

export default function JournalScreen() {
  const insets = useSafeAreaInsets();
  const hens = useFlockStore((s) => s.hens);

  // Toutes les entrées, triées par date desc
  const allEntries = hens
    .flatMap((h) => h.journalEntries.map((e) => ({ ...e, henName: h.name })))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>JOURNAL</Text>
      <FlatList
        data={allEntries}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80, paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <MCard style={{ marginBottom: 8 }}>
            <View style={styles.row}>
              <MMicro size={11} style={{ width: 56 }}>{item.date.slice(5)}</MMicro>
              <View style={{ flex: 1 }}>
                <MMicro bold size={12} color={COLORS.ink}>{item.henName}</MMicro>
                <MMicro size={12} color={COLORS.ink}>{item.text}</MMicro>
              </View>
              <MChip
                label={item.tag}
                color={TAG_COLOR[item.tag] ?? COLORS.purpleLt}
                size="sm"
              />
            </View>
          </MCard>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Pas encore d'entrées dans le journal.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper },
  title: {
    ...TYPOGRAPHY.display,
    fontSize: 28,
    color: COLORS.ink,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 8,
  },
  empty: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 40,
  },
});

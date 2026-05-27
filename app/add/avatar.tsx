import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, BORDER, TYPOGRAPHY, SHADOW } from '../../constants/tokens';
import { useNewHenStore } from '../../store/newHenStore';
import { CrestType, PatternType } from '../../types';
import MProgressBar from '../../components/memphis/MProgressBar';
import MTitle from '../../components/memphis/MTitle';
import MMicro from '../../components/memphis/MMicro';
import MBtn from '../../components/memphis/MBtn';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MemphisHen from '../../components/memphis/MemphisHen';

type Category = 'crest' | 'pattern' | 'accent' | 'beak';

const CATEGORIES: { key: Category; label: string; icon: string }[] = [
  { key: 'crest',   label: 'Crête',    icon: '👑' },
  { key: 'pattern', label: 'Motif',    icon: '🎨' },
  { key: 'accent',  label: 'Accent',   icon: '✨' },
  { key: 'beak',    label: 'Bec',      icon: '🐦' },
];

const CREST_OPTIONS: CrestType[] = ['simple', 'mohawk', 'pompon', 'tuft'];
const PATTERN_OPTIONS: PatternType[] = [null, 'dots', 'stripes'];
const ACCENT_COLORS = [COLORS.pink, COLORS.yellow, COLORS.teal, COLORS.purple, COLORS.ink];
const BEAK_COLORS = [COLORS.yellow, COLORS.pink, COLORS.ink, '#ff8c00', '#e8d5a3'];

export default function AddAvatar() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useNewHenStore();
  const [activeCategory, setActiveCategory] = useState<Category>('crest');

  function randomize() {
    const crests: CrestType[] = ['simple', 'mohawk', 'pompon', 'tuft'];
    const patterns: PatternType[] = [null, 'dots', 'stripes'];
    store.setCrest(crests[Math.floor(Math.random() * crests.length)]);
    store.setPattern(patterns[Math.floor(Math.random() * patterns.length)]);
    store.setAccent(ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)]);
    store.setBeak(BEAK_COLORS[Math.floor(Math.random() * BEAK_COLORS.length)]);
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹</Text></TouchableOpacity>
          <MTitle size={18}>AVATAR</MTitle>
          <TouchableOpacity onPress={randomize} style={styles.randomBtn}>
            <Text style={styles.randomText}>🎲 RANDOM</Text>
          </TouchableOpacity>
        </View>
        <MProgressBar steps={4} current={3} />
      </View>

      {/* Hero preview */}
      <View style={styles.heroCanvas}>
        <MTerrainDots width={340} height={240} />
        <View style={styles.heroHen}>
          <MemphisHen
            size={160}
            body={store.color}
            crest={store.crest}
            beak={store.beak}
            pattern={store.pattern}
            accent={store.accent}
          />
        </View>
        <View style={styles.previewBadge}>
          <Text style={styles.previewText}>APERÇU</Text>
        </View>
      </View>

      {/* Tabs catégories */}
      <View style={styles.tabs}>
        {CATEGORIES.map((cat) => {
          const active = cat.key === activeCategory;
          return (
            <TouchableOpacity
              key={cat.key}
              onPress={() => setActiveCategory(cat.key)}
              style={[styles.tab, active && styles.tabActive]}
              activeOpacity={0.8}
            >
              <Text style={styles.tabIcon}>{cat.icon}</Text>
              <MMicro size={11} bold color={active ? COLORS.white : COLORS.ink}>
                {cat.label}
              </MMicro>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Options */}
      <ScrollView contentContainerStyle={styles.options}>
        {activeCategory === 'crest' && (
          <View style={styles.grid4}>
            {CREST_OPTIONS.map((opt) => {
              const active = store.crest === opt;
              return (
                <TouchableOpacity
                  key={opt}
                  onPress={() => store.setCrest(opt)}
                  style={[styles.optCard, active && styles.optCardActive]}
                >
                  <MemphisHen size={56} body={store.color} crest={opt} accent={store.accent} beak={store.beak} />
                  <MMicro size={10} bold={active}>{opt}</MMicro>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
        {activeCategory === 'pattern' && (
          <View style={styles.grid4}>
            {PATTERN_OPTIONS.map((opt) => {
              const active = store.pattern === opt;
              return (
                <TouchableOpacity
                  key={String(opt)}
                  onPress={() => store.setPattern(opt)}
                  style={[styles.optCard, active && styles.optCardActive]}
                >
                  <MemphisHen size={56} body={store.color} crest={store.crest} pattern={opt} accent={store.accent} />
                  <MMicro size={10} bold={active}>{opt === null ? 'aucun' : opt}</MMicro>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
        {activeCategory === 'accent' && (
          <View style={styles.grid4}>
            {ACCENT_COLORS.map((c) => {
              const active = store.accent === c;
              return (
                <TouchableOpacity
                  key={c}
                  onPress={() => store.setAccent(c)}
                  style={[styles.colorOption, { backgroundColor: c }, active && styles.colorOptionActive]}
                >
                  {active && <Text style={styles.colorCheck}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
        {activeCategory === 'beak' && (
          <View style={styles.grid4}>
            {BEAK_COLORS.map((c) => {
              const active = store.beak === c;
              return (
                <TouchableOpacity
                  key={c}
                  onPress={() => store.setBeak(c)}
                  style={[styles.colorOption, { backgroundColor: c }, active && styles.colorOptionActive]}
                >
                  {active && <Text style={styles.colorCheck}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* CTA */}
      <View style={[styles.ctas, { paddingBottom: insets.bottom + 16 }]}>
        <MBtn label="← Retour" onPress={() => router.back()} variant="ghost" style={{ flex: 1, marginRight: 8 }} />
        <MBtn label="Placer → " onPress={() => router.push('/add/place')} color={COLORS.pink} style={{ flex: 2 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper },
  header: { paddingHorizontal: 16, paddingBottom: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  back: { ...TYPOGRAPHY.display, fontSize: 28, color: COLORS.ink },
  randomBtn: {
    backgroundColor: COLORS.yellowLt,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
  },
  randomText: { ...TYPOGRAPHY.bodyBold, fontSize: 11, color: COLORS.ink },
  heroCanvas: {
    marginHorizontal: 16,
    height: 200,
    borderRadius: BORDER.radius.lg,
    backgroundColor: COLORS.tealLt,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ink,
    shadowOffset: { width: SHADOW.md.offset, height: SHADOW.md.offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
    marginBottom: 12,
  },
  heroHen: { zIndex: 5 },
  previewBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.pill,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 10,
  },
  previewText: { ...TYPOGRAPHY.bodyBold, fontSize: 9, color: COLORS.ink },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, gap: 6, marginBottom: 8 },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: BORDER.radius.md,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
  },
  tabActive: {
    backgroundColor: COLORS.pink,
    borderWidth: BORDER.widthThick,
    shadowColor: COLORS.ink,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  tabIcon: { fontSize: 16, marginBottom: 2 },
  options: { paddingHorizontal: 16, paddingBottom: 16 },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optCard: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: BORDER.radius.md,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ink,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  optCardActive: {
    borderWidth: 3,
    backgroundColor: COLORS.pinkLt,
    shadowColor: COLORS.pink,
    shadowOffset: { width: 3, height: 3 },
  },
  colorOption: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ink,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  colorOptionActive: {
    borderWidth: 3.5,
    shadowColor: COLORS.pink,
    shadowOffset: { width: 3, height: 3 },
  },
  colorCheck: { ...TYPOGRAPHY.bodyBold, fontSize: 18, color: COLORS.white },
  ctas: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 8 },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, BORDER, TYPOGRAPHY, SHADOW } from '../../constants/tokens';
import { useNewHenStore } from '../../store/newHenStore';
import { useFlockStore } from '../../store/flockStore';
import MProgressBar from '../../components/memphis/MProgressBar';
import MTitle from '../../components/memphis/MTitle';
import MMicro from '../../components/memphis/MMicro';
import MBtn from '../../components/memphis/MBtn';
import MCard from '../../components/memphis/MCard';
import MChip from '../../components/memphis/MChip';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MemphisHen from '../../components/memphis/MemphisHen';

const { width: SW } = Dimensions.get('window');

export default function AddPlace() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const newHen = useNewHenStore();
  const { addHen, hens } = useFlockStore();

  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  function handleTerrain(e: any) {
    const { locationX, locationY, target } = e.nativeEvent;
    // Convertir coords touch en % du terrain
    const tw = SW - 32;
    const th = 300;
    const x = Math.max(5, Math.min(95, (locationX / tw) * 100));
    const y = Math.max(5, Math.min(95, (locationY / th) * 100));
    setPosition({ x, y });
    newHen.setPosition({ x, y });
  }

  function handleConfirm() {
    if (!newHen.name.trim()) return;
    const pos = position ?? { x: 50 + Math.random() * 20 - 10, y: 50 + Math.random() * 20 - 10 };
    addHen({
      id: `hen-${Date.now()}`,
      name: newHen.name.trim(),
      breed: newHen.breed,
      color: newHen.color,
      crest: newHen.crest,
      beak: newHen.beak,
      pattern: newHen.pattern,
      accent: newHen.accent,
      age: newHen.age,
      eggs: 0,
      status: 'au repos',
      position: pos,
      journalEntries: [],
      addedAt: new Date().toISOString().split('T')[0],
    });
    newHen.reset();
    router.replace('/(tabs)');
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹</Text></TouchableOpacity>
          <MMicro size={12}>4 / 4</MMicro>
        </View>
        <MTitle size={22} style={{ marginTop: 4 }}>{`PLACE ${newHen.name.toUpperCase()}`}</MTitle>
        <MProgressBar steps={4} current={4} />
      </View>

      {/* Terrain tap-to-place */}
      <TouchableOpacity
        activeOpacity={1}
        onPress={handleTerrain}
        style={styles.terrain}
      >
        <MTerrainDots width={SW - 32} height={300} />

        {/* Poules existantes (ghost) */}
        {hens.map((h) => (
          <View
            key={h.id}
            style={{
              position: 'absolute',
              left: `${h.position.x}%`,
              top: `${h.position.y}%`,
              transform: [{ translateX: -20 }, { translateY: -20 }],
              opacity: 0.35,
              zIndex: 2,
            }}
          >
            <MemphisHen size={40} pose="top" body={h.color} crest={h.crest} />
          </View>
        ))}

        {/* Position sélectionnée */}
        {position ? (
          <View
            style={{
              position: 'absolute',
              left: `${position.x}%`,
              top: `${position.y}%`,
              transform: [{ translateX: -32 }, { translateY: -32 }],
              zIndex: 5,
            }}
          >
            <View style={styles.placementTarget}>
              <MemphisHen size={40} pose="top" body={newHen.color} crest={newHen.crest} />
            </View>
            <View style={styles.iciLabel}>
              <Text style={styles.iciText}>ICI ?</Text>
            </View>
          </View>
        ) : (
          <View style={styles.hint}>
            <Text style={styles.hintText}>TAP POUR PLACER</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Card confirmation */}
      <View style={styles.confirmCard}>
        <MCard radius={16} shadowSize="md" style={{ margin: 0 }}>
          <View style={styles.confirmInner}>
            {/* Avatar */}
            <View style={styles.confirmAvatar}>
              <MemphisHen size={46} body={newHen.color} crest={newHen.crest} beak={newHen.beak} pattern={newHen.pattern} accent={newHen.accent} />
            </View>
            {/* Infos */}
            <View style={{ flex: 1 }}>
              <MTitle size={18}>{newHen.name || 'Ma poule'}</MTitle>
              <MMicro size={12} color={COLORS.ink}>{newHen.breed}</MMicro>
            </View>
            <MChip label="NOUVELLE" color={COLORS.yellow} size="sm" />
          </View>
          {/* Actions */}
          <View style={styles.confirmActions}>
            <MBtn label="Replaçer" onPress={() => setPosition(null)} variant="ghost" style={{ flex: 1, marginRight: 8 }} size="sm" />
            <MBtn
              label="POSER ICI ✓"
              onPress={handleConfirm}
              color={COLORS.pink}
              size="sm"
              style={{ flex: 2 }}
              disabled={!position}
            />
          </View>
        </MCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.tealLt },
  header: { paddingHorizontal: 20, paddingBottom: 12, zIndex: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  back: { ...TYPOGRAPHY.display, fontSize: 28, color: COLORS.ink },
  terrain: {
    marginHorizontal: 16,
    height: 300,
    borderRadius: BORDER.radius.lg,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    overflow: 'hidden',
    position: 'relative',
    zIndex: 5,
  },
  placementTarget: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: COLORS.pink,
    backgroundColor: 'rgba(255,79,163,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iciLabel: {
    marginTop: 4,
    backgroundColor: COLORS.pink,
    borderRadius: BORDER.radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: COLORS.ink,
  },
  iciText: { ...TYPOGRAPHY.bodyBold, fontSize: 10, color: COLORS.white },
  hint: {
    position: 'absolute',
    top: '45%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hintText: { ...TYPOGRAPHY.display, fontSize: 18, color: COLORS.ink, opacity: 0.4 },
  confirmCard: {
    marginHorizontal: 16,
    marginTop: 12,
    zIndex: 10,
  },
  confirmInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  confirmAvatar: {
    width: 58,
    height: 58,
    borderRadius: BORDER.radius.md,
    backgroundColor: COLORS.yellowLt,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmActions: {
    flexDirection: 'row',
    padding: 12,
    paddingTop: 0,
  },
});

import React, { useState, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  PanResponder, Dimensions, GestureResponderEvent,
  PanResponderGestureState,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MBtn from '../../components/memphis/MBtn';
import MProgressBar from '../../components/memphis/MProgressBar';
import CoopElementComp from '../../components/coop/CoopElement';
import { COLORS, BORDER, TYPOGRAPHY } from '../../constants/tokens';
import { CoopElement, CoopElementType } from '../../types';
import { useFlockStore } from '../../store/flockStore';

const { width: SW } = Dimensions.get('window');
const TERRAIN_W = SW - 32;   // marginHorizontal 16
const TERRAIN_H = 320;

// Tailles approximatives des éléments pour le clamping
const ELEM_SIZE: Record<CoopElementType, { w: number; h: number }> = {
  cabane:    { w: 70, h: 60 },
  nid:       { w: 42, h: 42 },
  perchoir:  { w: 90, h: 20 },
  mangeoire: { w: 42, h: 30 },
  abreuvoir: { w: 32, h: 32 },
};

const ELEM_LABELS: Record<CoopElementType, string> = {
  cabane:    'Cabane',
  nid:       'Nid',
  perchoir:  'Perchoir',
  mangeoire: 'Mangeoire',
  abreuvoir: 'Abreuvoir',
};

const ELEM_ORDER: CoopElementType[] = ['cabane', 'nid', 'perchoir', 'mangeoire', 'abreuvoir'];

// Position initiale en px (centre terrain)
const DEFAULT_POSITIONS: Record<string, { x: number; y: number }> = {
  'coop-1': { x: TERRAIN_W * 0.45, y: TERRAIN_H * 0.15 },
  'coop-2': { x: TERRAIN_W * 0.20, y: TERRAIN_H * 0.55 },
  'coop-3': { x: TERRAIN_W * 0.35, y: TERRAIN_H * 0.75 },
  'coop-4': { x: TERRAIN_W * 0.65, y: TERRAIN_H * 0.35 },
  'coop-5': { x: TERRAIN_W * 0.75, y: TERRAIN_H * 0.65 },
};

const INITIAL_ELEMENTS: CoopElement[] = [
  { id: 'coop-1', type: 'cabane',    position: { x: 45, y: 15 }, placed: false },
  { id: 'coop-2', type: 'nid',       position: { x: 20, y: 55 }, placed: false },
  { id: 'coop-3', type: 'perchoir',  position: { x: 35, y: 75 }, placed: false },
  { id: 'coop-4', type: 'mangeoire', position: { x: 65, y: 35 }, placed: false },
  { id: 'coop-5', type: 'abreuvoir', position: { x: 75, y: 65 }, placed: false },
];

// ─── Composant élément draggable ───────────────────────────────────────────
interface DraggableElemProps {
  element: CoopElement;
  pixelPos: { x: number; y: number };
  onDragEnd: (id: string, x: number, y: number) => void;
}

const DraggableElem: React.FC<DraggableElemProps> = ({ element, pixelPos, onDragEnd }) => {
  const posRef = useRef(pixelPos);
  const [pos, setPos] = useState(pixelPos);

  const { w: ew, h: eh } = ELEM_SIZE[element.type];

  const clamp = (val: number, min: number, max: number) =>
    Math.max(min, Math.min(max, val));

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        posRef.current = pos;
      },
      onPanResponderMove: (_: GestureResponderEvent, gs: PanResponderGestureState) => {
        const newX = clamp(posRef.current.x + gs.dx, 0, TERRAIN_W - ew);
        const newY = clamp(posRef.current.y + gs.dy, 0, TERRAIN_H - eh);
        setPos({ x: newX, y: newY });
      },
      onPanResponderRelease: (_: GestureResponderEvent, gs: PanResponderGestureState) => {
        const newX = clamp(posRef.current.x + gs.dx, 0, TERRAIN_W - ew);
        const newY = clamp(posRef.current.y + gs.dy, 0, TERRAIN_H - eh);
        setPos({ x: newX, y: newY });
        onDragEnd(element.id, newX, newY);
      },
    })
  ).current;

  return (
    <View
      {...panResponder.panHandlers}
      style={[
        styles.draggable,
        {
          left: pos.x,
          top:  pos.y,
        },
      ]}
    >
      <CoopElementComp type={element.type} size={0.6} />
      {/* Poignée drag visuelle */}
      <View style={styles.dragHandle}>
        <Text style={styles.dragHandleText}>✥</Text>
      </View>
    </View>
  );
};

// ─── Écran principal ────────────────────────────────────────────────────────
export default function OnboardingPlace() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const setCoopLayout = useFlockStore((s) => s.setCoopLayout);

  const [elements, setElements] = useState<CoopElement[]>(INITIAL_ELEMENTS);
  // Positions en pixels pour chaque élément placé
  const [pixelPositions, setPixelPositions] = useState<Record<string, { x: number; y: number }>>(
    {} as Record<string, { x: number; y: number }>
  );

  function placeElement(id: string) {
    const el = elements.find((e) => e.id === id);
    if (!el || el.placed) return;

    // Place au centre avec légère variation
    const defaultPos = DEFAULT_POSITIONS[id] ?? { x: TERRAIN_W * 0.4, y: TERRAIN_H * 0.4 };
    setPixelPositions((prev) => ({ ...prev, [id]: defaultPos }));
    setElements((prev) =>
      prev.map((e) => (e.id === id ? { ...e, placed: true } : e))
    );
  }

  function handleDragEnd(id: string, px: number, py: number) {
    // Convertir pixels → % pour le store
    const xPct = Math.round((px / TERRAIN_W) * 100);
    const yPct = Math.round((py / TERRAIN_H) * 100);
    setElements((prev) =>
      prev.map((e) => (e.id === id ? { ...e, position: { x: xPct, y: yPct } } : e))
    );
    setPixelPositions((prev) => ({ ...prev, [id]: { x: px, y: py } }));
  }

  function handleContinue() {
    setCoopLayout(elements);
    router.push('/onboarding/name');
  }

  const placedCount = elements.filter((e) => e.placed).length;
  const placedElements = elements.filter((e) => e.placed);
  const paletteElements = ELEM_ORDER.map((type) => elements.find((e) => e.type === type)!);

  return (
    <View style={styles.screen}>
      <MTerrainDots />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.step}>2 / 3</Text>
        <Text style={styles.title}>PLANTE TON POULAILLER</Text>
        <MProgressBar steps={3} current={2} />
      </View>

      {/* Terrain interactif */}
      <View style={styles.terrain}>
        {/* Éléments placés — draggables */}
        {placedElements.map((el) => {
          const pxPos = pixelPositions[el.id] ?? DEFAULT_POSITIONS[el.id];
          return (
            <DraggableElem
              key={el.id}
              element={el}
              pixelPos={pxPos}
              onDragEnd={handleDragEnd}
            />
          );
        })}

        {/* Compteur */}
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{placedCount}/5 placés</Text>
        </View>

        {/* Hint si terrain vide */}
        {placedCount === 0 && (
          <View style={styles.emptyHint}>
            <Text style={styles.emptyHintText}>
              Tape un élément ci-dessous pour le placer,{'\n'}puis glisse-le sur le terrain
            </Text>
          </View>
        )}
      </View>

      {/* Palette objets */}
      <View style={styles.palette}>
        {paletteElements.map((el) => (
          <TouchableOpacity
            key={el.id}
            onPress={() => placeElement(el.id)}
            activeOpacity={el.placed ? 1 : 0.7}
            style={[
              styles.paletteItem,
              el.placed && styles.paletteItemPlaced,
            ]}
          >
            <View style={{ opacity: el.placed ? 0.5 : 1 }}>
              <CoopElementComp type={el.type} size={0.35} />
            </View>
            {el.placed && (
              <View style={styles.checkBadge}>
                <Text style={styles.checkText}>✓</Text>
              </View>
            )}
            <Text style={[styles.paletteLabel, el.placed && { color: COLORS.muted }]}>
              {ELEM_LABELS[el.type]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CTAs */}
      <View style={[styles.ctas, { paddingBottom: insets.bottom + 16 }]}>
        <MBtn
          label="Passer"
          onPress={handleContinue}
          variant="ghost"
          style={{ flex: 1, marginRight: 8 }}
        />
        <MBtn
          label="Nommer le cheptel →"
          onPress={handleContinue}
          color={COLORS.pink}
          style={{ flex: 2 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.tealLt },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    zIndex: 10,
  },
  step: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 12,
    color: COLORS.muted,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    ...TYPOGRAPHY.display,
    fontSize: 22,
    color: COLORS.ink,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  terrain: {
    marginHorizontal: 16,
    height: TERRAIN_H,
    backgroundColor: 'rgba(255,250,242,0.25)',
    borderRadius: BORDER.radius.lg,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    overflow: 'hidden',
    position: 'relative',
    zIndex: 10,
  },
  draggable: {
    position: 'absolute',
    zIndex: 20,
    alignItems: 'center',
  },
  dragHandle: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.paper,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragHandleText: {
    fontSize: 10,
    color: COLORS.ink,
    lineHeight: 12,
  },
  countBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.pill,
    borderWidth: 2,
    borderColor: COLORS.ink,
    paddingHorizontal: 10,
    paddingVertical: 4,
    zIndex: 30,
  },
  countText: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 11,
    color: COLORS.ink,
  },
  emptyHint: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyHintText: {
    ...TYPOGRAPHY.body,
    fontSize: 13,
    color: COLORS.ink,
    opacity: 0.4,
    textAlign: 'center',
    lineHeight: 20,
  },
  palette: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.md,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    padding: 8,
    zIndex: 10,
  },
  paletteItem: {
    flex: 1,
    alignItems: 'center',
    padding: 4,
    borderRadius: BORDER.radius.sm,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    marginHorizontal: 2,
    position: 'relative',
    minHeight: 64,
    justifyContent: 'center',
  },
  paletteItemPlaced: {
    backgroundColor: '#e7e7e3',
    opacity: 0.7,
  },
  checkBadge: {
    position: 'absolute',
    top: -6, right: -6,
    width: 18, height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.pink,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    zIndex: 2,
  },
  checkText: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 10,
    color: COLORS.white,
  },
  paletteLabel: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 9,
    color: COLORS.ink,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  ctas: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 10,
    zIndex: 10,
  },
});

import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Dimensions, Alert, PanResponder,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import MTerrainDots from '../../components/memphis/MTerrainDots';
import MTopBar from '../../components/memphis/MTopBar';
import MToggleSwitch from '../../components/memphis/MToggleSwitch';
import MHenPin from '../../components/memphis/MHenPin';
import MCard from '../../components/memphis/MCard';
import MTitle from '../../components/memphis/MTitle';
import MMicro from '../../components/memphis/MMicro';
import MChip from '../../components/memphis/MChip';
import MShape from '../../components/memphis/MShape';
import MemphisHen from '../../components/memphis/MemphisHen';
import FAB from '../../components/shared/FAB';
import WeatherBand from '../../components/shared/WeatherBand';
import CoopElementComp from '../../components/coop/CoopElement';

import { COLORS, BORDER, TYPOGRAPHY, SHADOW } from '../../constants/tokens';
import { useFlockStore } from '../../store/flockStore';
import { Hen } from '../../types';

const { width: SW, height: SH } = Dimensions.get('window');

// ─── Helper ──────────────────────────────────────────────────────────────────
const clampV = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// ─── Composant draggable générique ───────────────────────────────────────────
interface DraggableItemProps {
  id: string;
  pct: { x: number; y: number };   // position centre en %
  terrainW: number;
  terrainH: number;
  zoomRef: React.MutableRefObject<number>;
  itemW: number;
  itemH: number;
  zIndex?: number;
  onDragEnd: (id: string, xPct: number, yPct: number) => void;
  onTap: (id: string) => void;
  children: React.ReactNode;
}

const DraggableItem: React.FC<DraggableItemProps> = ({
  id, pct, terrainW, terrainH, zoomRef, itemW, itemH, zIndex = 5, onDragEnd, onTap, children,
}) => {
  const initPx = {
    x: (pct.x / 100) * terrainW - itemW / 2,
    y: (pct.y / 100) * terrainH - itemH / 2,
  };
  const startRef = useRef(initPx);
  const posRef   = useRef(initPx);
  const [pos, setPos] = useState(initPx);
  const isDragging = useRef(false);

  // Refs pour callbacks — évite stale closure dans PanResponder
  const onDragEndRef = useRef(onDragEnd);
  const onTapRef     = useRef(onTap);
  useEffect(() => { onDragEndRef.current = onDragEnd; }, [onDragEnd]);
  useEffect(() => { onTapRef.current     = onTap;     }, [onTap]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder:  () => true,
      onPanResponderGrant: () => {
        startRef.current  = { ...posRef.current };
        isDragging.current = false;
      },
      onPanResponderMove: (_, gs) => {
        if (Math.abs(gs.dx) > 5 || Math.abs(gs.dy) > 5) isDragging.current = true;
        const zoom = zoomRef.current;
        const nx = clampV(startRef.current.x + gs.dx / zoom, 0, terrainW - itemW);
        const ny = clampV(startRef.current.y + gs.dy / zoom, 0, terrainH - itemH);
        posRef.current = { x: nx, y: ny };
        setPos({ x: nx, y: ny });
      },
      onPanResponderRelease: (_, gs) => {
        if (!isDragging.current) {
          onTapRef.current(id);
          return;
        }
        const zoom = zoomRef.current;
        const nx = clampV(startRef.current.x + gs.dx / zoom, 0, terrainW - itemW);
        const ny = clampV(startRef.current.y + gs.dy / zoom, 0, terrainH - itemH);
        posRef.current = { x: nx, y: ny };
        setPos({ x: nx, y: ny });
        const xPct = Math.round(((nx + itemW / 2) / terrainW) * 100);
        const yPct = Math.round(((ny + itemH / 2) / terrainH) * 100);
        onDragEndRef.current(id, xPct, yPct);
      },
    })
  ).current;

  return (
    <View
      {...panResponder.panHandlers}
      style={{ position: 'absolute', left: pos.x, top: pos.y, zIndex }}
    >
      {children}
    </View>
  );
};

// ─── Couleurs statut ─────────────────────────────────────────────────────────
const STATUS_COLOR: Record<Hen['status'], string> = {
  'a pondu':  COLORS.pink,
  'au repos': COLORS.paper,
  'vermifuge': COLORS.teal,
  'malade':   COLORS.purple,
};

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { flockName, hens, coopLayout } = useFlockStore();
  const removeHen     = useFlockStore((s) => s.removeHen);
  const updateHen     = useFlockStore((s) => s.updateHen);
  const setCoopLayout = useFlockStore((s) => s.setCoopLayout);

  const [view, setView] = useState<0 | 1>(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoomScale, setZoomScale] = useState(1.0);

  // Ref zoomScale pour PanResponder (évite stale closure)
  const zoomRef = useRef(zoomScale);
  useEffect(() => { zoomRef.current = zoomScale; }, [zoomScale]);

  function confirmDelete(hen: Hen) {
    Alert.alert(
      `Supprimer ${hen.name} ?`,
      'Cette action est irréversible.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer', style: 'destructive',
          onPress: () => { removeHen(hen.id); setSelectedId(null); },
        },
      ]
    );
  }

  const selectedHen = hens.find((h) => h.id === selectedId) ?? null;

  // Terrain dimensions (en-dessous du toggle + weather)
  const TERRAIN_TOP = insets.top + 170;
  const TERRAIN_H = SH - TERRAIN_TOP - 64; // 64 = bottomNav height approx

  function handleHenPress(id: string) {
    setSelectedId((prev) => (prev === id ? null : id));
  }

  function handleZoom(dir: 1 | -1) {
    setZoomScale((s) => Math.max(0.7, Math.min(1.5, s + dir * 0.15)));
  }

  function handleHenDragEnd(id: string, xPct: number, yPct: number) {
    updateHen(id, { position: { x: xPct, y: yPct } });
  }

  function handleCoopDragEnd(id: string, xPct: number, yPct: number) {
    setCoopLayout(
      coopLayout.map((e) => e.id === id ? { ...e, position: { x: xPct, y: yPct } } : e)
    );
  }

  // ---- VUE CARTE ----
  if (view === 0) {
    return (
      <View style={styles.screen}>
        {/* Fond terrain */}
        <MTerrainDots />

        {/* Décor coop (éléments placés) */}
        <View
          style={[
            styles.terrainArea,
            {
              top: TERRAIN_TOP,
              height: TERRAIN_H,
              transform: [{ scale: zoomScale }],
            },
          ]}
          pointerEvents="box-none"
        >
          {/* Éléments coop draggables */}
          {coopLayout.filter((e) => e.placed).map((el) => (
            <DraggableItem
              key={el.id}
              id={el.id}
              pct={el.position}
              terrainW={SW}
              terrainH={TERRAIN_H}
              zoomRef={zoomRef}
              itemW={70}
              itemH={60}
              zIndex={2}
              onDragEnd={handleCoopDragEnd}
              onTap={() => {}}
            >
              <CoopElementComp type={el.type} size={0.55} opacity={0.7} />
            </DraggableItem>
          ))}

          {/* HenPins draggables */}
          {hens.map((hen) => (
            <DraggableItem
              key={hen.id}
              id={hen.id}
              pct={hen.position}
              terrainW={SW}
              terrainH={TERRAIN_H}
              zoomRef={zoomRef}
              itemW={64}
              itemH={64}
              zIndex={5}
              onDragEnd={handleHenDragEnd}
              onTap={handleHenPress}
            >
              <MHenPin
                hen={hen}
                selected={selectedId === hen.id}
                onPress={() => {}}
              />
            </DraggableItem>
          ))}
        </View>

        {/* TopBar flottante */}
        <View style={[styles.topBarWrap, { top: insets.top + 12 }]}>
          <MTopBar
            flockName={flockName}
            hasNotif={false}
            onBellPress={() => {}}
          />
        </View>

        {/* Toggle carte / liste */}
        <View style={[styles.toggleWrap, { top: insets.top + 74 }]}>
          <MToggleSwitch
            options={['CARTE', 'LISTE']}
            active={view}
            onChange={setView}
          />
        </View>

        {/* Bandeau météo */}
        <View style={[styles.weatherWrap, { top: insets.top + 126 }]}>
          <WeatherBand temp={18} condition="Ensoleillé" />
        </View>

        {/* Contrôles zoom */}
        <View style={[styles.zoomControls, { bottom: selectedHen ? 200 : 156 }]}>
          <TouchableOpacity onPress={() => handleZoom(1)} style={styles.zoomBtn} activeOpacity={0.8}>
            <Text style={styles.zoomText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleZoom(-1)} style={[styles.zoomBtn, { marginTop: 8 }]} activeOpacity={0.8}>
            <Text style={styles.zoomText}>–</Text>
          </TouchableOpacity>
        </View>

        {/* Card sélection poule */}
        {selectedHen && (
          <View style={[styles.selectionCard, { bottom: 80 }]}>
            <MCard radius={16} shadowSize="md" style={{ margin: 0 }}>
              <TouchableOpacity
                style={styles.selectionCardInner}
                onPress={() => router.push(`/hen/${selectedHen.id}`)}
                activeOpacity={0.9}
              >
                {/* Avatar */}
                <View style={styles.selAvatar}>
                  <MemphisHen
                    size={46}
                    body={selectedHen.color}
                    crest={selectedHen.crest}
                    beak={selectedHen.beak}
                    pattern={selectedHen.pattern}
                    accent={selectedHen.accent}
                  />
                </View>

                {/* Infos */}
                <View style={styles.selInfo}>
                  <MTitle size={18}>{selectedHen.name}</MTitle>
                  <MMicro size={12}>
                    {selectedHen.breed} · {selectedHen.status}
                  </MMicro>
                </View>

                {/* Chip oeufs */}
                <MChip
                  label={`${selectedHen.eggs} 🥚`}
                  color={COLORS.yellow}
                  size="sm"
                />

                {/* Bouton supprimer */}
                <TouchableOpacity
                  onPress={() => confirmDelete(selectedHen)}
                  style={[styles.closeBtn, { backgroundColor: COLORS.pink, borderColor: COLORS.ink }]}
                  hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
                >
                  <Text style={[styles.closeText, { fontSize: 14 }]}>🗑</Text>
                </TouchableOpacity>

                {/* Bouton fermer */}
                <TouchableOpacity
                  onPress={() => setSelectedId(null)}
                  style={styles.closeBtn}
                  hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
                >
                  <Text style={styles.closeText}>×</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            </MCard>
          </View>
        )}

        {/* FAB — masqué si poule sélectionnée */}
        {!selectedHen && (
          <FAB
            onPress={() => router.push('/add')}
            bottom={80}
            right={16}
          />
        )}
      </View>
    );
  }

  // ---- VUE LISTE ----
  return (
    <View style={styles.screen}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.paper }]} />

      {/* TopBar */}
      <View style={[styles.topBarWrap, { top: insets.top + 12 }]}>
        <MTopBar flockName={flockName} />
      </View>

      {/* Toggle */}
      <View style={[styles.toggleWrap, { top: insets.top + 74 }]}>
        <MToggleSwitch
          options={['CARTE', 'LISTE']}
          active={view}
          onChange={setView}
        />
      </View>

      {/* Bandeau météo */}
      <View style={[styles.weatherWrap, { top: insets.top + 126 }]}>
        <WeatherBand temp={18} condition="Ensoleillé" />
      </View>

      {/* Grid poules */}
      <FlatList
        data={hens}
        keyExtractor={(h) => h.id}
        numColumns={2}
        contentContainerStyle={[
          styles.grid,
          { paddingTop: insets.top + 170, paddingBottom: 80 },
        ]}
        columnWrapperStyle={{ gap: 14 }}
        renderItem={({ item: hen }) => (
          <TouchableOpacity
            style={styles.henCard}
            onPress={() => router.push(`/hen/${hen.id}`)}
            activeOpacity={0.85}
          >
            {/* Shadow */}
            <View style={[styles.henCardShadow]} />
            {/* Header visuel */}
            <View style={[styles.henCardHeader, { backgroundColor: STATUS_COLOR[hen.status] }]}>
              <MemphisHen
                size={74}
                body={hen.color}
                crest={hen.crest}
                beak={hen.beak}
                pattern={hen.pattern}
                accent={hen.accent}
              />
              {/* Bouton supprimer */}
              <TouchableOpacity
                onPress={() => confirmDelete(hen)}
                style={styles.cardDeleteBtn}
                hitSlop={{ top: 6, right: 6, bottom: 6, left: 6 }}
              >
                <Text style={styles.cardDeleteText}>🗑</Text>
              </TouchableOpacity>
            </View>
            {/* Infos */}
            <View style={styles.henCardBody}>
              <MTitle size={14}>{hen.name}</MTitle>
              <MMicro size={10.5}>{hen.breed} · {hen.eggs} 🥚</MMicro>
              <MChip
                label={hen.status}
                color={STATUS_COLOR[hen.status]}
                size="sm"
                style={{ marginTop: 4, alignSelf: 'flex-start' }}
              />
            </View>
          </TouchableOpacity>
        )}
      />

      {/* FAB */}
      <FAB onPress={() => router.push('/add')} bottom={80} right={16} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.tealLt,
  },
  terrainArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 3,
  },
  topBarWrap: {
    position: 'absolute',
    left: 12,
    right: 12,
    zIndex: 40,
  },
  toggleWrap: {
    position: 'absolute',
    alignSelf: 'center',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 30,
  },
  weatherWrap: {
    position: 'absolute',
    alignSelf: 'center',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 30,
  },
  zoomControls: {
    position: 'absolute',
    left: 16,
    zIndex: 20,
  },
  zoomBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ink,
    shadowOffset: { width: SHADOW.sm.offset, height: SHADOW.sm.offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  zoomText: {
    ...TYPOGRAPHY.display,
    fontSize: 22,
    color: COLORS.ink,
    lineHeight: 26,
  },
  selectionCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
  },
  selectionCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  selAvatar: {
    width: 58,
    height: 58,
    borderRadius: BORDER.radius.md,
    backgroundColor: COLORS.pinkLt,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selInfo: {
    flex: 1,
    gap: 2,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.paper,
    borderWidth: 2,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    ...TYPOGRAPHY.display,
    fontSize: 18,
    color: COLORS.ink,
    lineHeight: 22,
  },

  // ---- Liste ----
  grid: {
    paddingHorizontal: 14,
  },
  henCard: {
    flex: 1,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    borderRadius: BORDER.radius.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.paper,
    position: 'relative',
    // shadow md
    shadowColor: COLORS.ink,
    shadowOffset: { width: SHADOW.md.offset, height: SHADOW.md.offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
    marginBottom: 14,
  },
  henCardShadow: {
    // shadow handled via elevation
  },
  henCardHeader: {
    height: 92,
    borderBottomWidth: BORDER.width,
    borderColor: COLORS.ink,
    borderRadius: BORDER.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardDeleteBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.paper,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardDeleteText: {
    fontSize: 12,
    lineHeight: 16,
  },
  henCardBody: {
    padding: 10,
    gap: 2,
  },
});

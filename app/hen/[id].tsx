import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, BORDER, TYPOGRAPHY, SHADOW } from '../../constants/tokens';
import { useFlockStore } from '../../store/flockStore';
import MemphisHen from '../../components/memphis/MemphisHen';
import MTitle from '../../components/memphis/MTitle';
import MMicro from '../../components/memphis/MMicro';
import MChip from '../../components/memphis/MChip';
import MCard from '../../components/memphis/MCard';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MBtn from '../../components/memphis/MBtn';

export default function HenScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const hens = useFlockStore((s) => s.hens);
  const recordEgg = useFlockStore((s) => s.recordEgg);
  const removeHen = useFlockStore((s) => s.removeHen);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const hen = hens.find((h) => h.id === id);

  function handleDelete() {
    removeHen(id as string);
    router.replace('/(tabs)');
  }

  if (!hen) {
    return (
      <View style={styles.notFound}>
        <Text style={{ ...TYPOGRAPHY.display, fontSize: 20 }}>POULE INTROUVABLE</Text>
        <MBtn label="← Retour" onPress={() => router.back()} variant="ghost" style={{ marginTop: 16 }} />
      </View>
    );
  }

  // Mock 7 derniers jours ponte
  const weekEggs = [1, 0, 1, 1, 0, 1, 1];

  return (
    <>
    <ScrollView style={styles.screen} bounces={false}>
      {/* Mini-map hero */}
      <View style={[styles.miniMap, { paddingTop: insets.top }]}>
        <MTerrainDots width={400} height={200} />
        {/* Bouton retour */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { top: insets.top + 12 }]}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        {/* Poule centrée */}
        <View style={styles.miniHen}>
          <MemphisHen
            size={60}
            pose="top"
            body={hen.color}
            crest={hen.crest}
            beak={hen.beak}
            pattern={hen.pattern}
            accent={hen.accent}
          />
        </View>
      </View>

      {/* Contenu */}
      <View style={[styles.content, { paddingBottom: insets.bottom + 24 }]}>

        {/* Bloc identité */}
        <View style={styles.identityRow}>
          {/* Avatar (overlap sur mini-map) */}
          <View style={styles.avatarCard}>
            <MemphisHen
              size={76}
              body={hen.color}
              crest={hen.crest}
              beak={hen.beak}
              pattern={hen.pattern}
              accent={hen.accent}
            />
          </View>
          <View style={styles.identityInfo}>
            <MTitle size={24}>{hen.name}</MTitle>
            <MMicro size={13} color={COLORS.ink}>{hen.breed}</MMicro>
            <MChip
              label={hen.age}
              color={COLORS.purpleLt}
              size="sm"
              style={{ marginTop: 4, alignSelf: 'flex-start' }}
            />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <MCard style={styles.statCard} shadowSize="sm">
            <Text style={[styles.statValue, { color: COLORS.yellow }]}>{hen.eggs}</Text>
            <MMicro size={10}>🥚 total</MMicro>
          </MCard>
          <MCard style={styles.statCard} shadowSize="sm">
            <Text style={[styles.statValue, { color: COLORS.pink }]}>{hen.status === 'a pondu' ? '✓' : '–'}</Text>
            <MMicro size={10}>aujourd'hui</MMicro>
          </MCard>
          <MCard style={styles.statCard} shadowSize="sm">
            <Text style={[styles.statValue, { color: COLORS.purple }]}>
              {'#' + Math.max(1, (useFlockStore.getState().hens.indexOf(hen) + 1))}
            </Text>
            <MMicro size={10}>rang cheptel</MMicro>
          </MCard>
        </View>

        {/* Graphe ponte 7j */}
        <MCard style={{ marginHorizontal: 0, marginTop: 8 }} shadowSize="sm">
          <View style={styles.graphHeader}>
            <MTitle size={13}>PONTE 7 JOURS</MTitle>
          </View>
          <View style={styles.graphBars}>
            {weekEggs.map((v, i) => {
              const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
              return (
                <View key={i} style={styles.barCol}>
                  <View style={styles.barTrack}>
                    {v > 0 ? (
                      <View style={styles.barFill} />
                    ) : (
                      <View style={styles.barEmpty} />
                    )}
                  </View>
                  <MMicro size={9}>{days[i]}</MMicro>
                </View>
              );
            })}
          </View>
        </MCard>

        {/* Bouton ponte */}
        <MBtn
          label="A pondu aujourd'hui 🥚"
          onPress={() => recordEgg(hen.id)}
          color={COLORS.yellow}
          textColor={COLORS.ink}
          size="lg"
          style={{ marginTop: 12 }}
        />

        {/* Journal */}
        <View style={styles.journalSection}>
          <MTitle size={13} style={{ marginBottom: 8 }}>JOURNAL</MTitle>
          {hen.journalEntries.length === 0 ? (
            <MMicro>Pas encore d'entrées.</MMicro>
          ) : (
            hen.journalEntries.slice(0, 5).map((entry) => (
              <MCard key={entry.id} style={{ marginBottom: 6 }} shadowSize="sm">
                <View style={styles.journalRow}>
                  <MMicro size={10} style={{ width: 40 }}>{entry.date.slice(5)}</MMicro>
                  <MMicro size={11} color={COLORS.ink} style={{ flex: 1 }}>{entry.text}</MMicro>
                  <MChip
                    label={entry.tag}
                    color={entry.tag === 'ponte' ? COLORS.yellow : entry.tag === 'santé' ? COLORS.teal : COLORS.pink}
                    size="sm"
                  />
                </View>
              </MCard>
            ))
          )}
        </View>

        {/* Bouton supprimer */}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => setConfirmDelete(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteBtnText}>🗑 SUPPRIMER {hen.name.toUpperCase()}</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>

    {/* Modale confirmation suppression */}
    <Modal
      visible={confirmDelete}
      transparent
      animationType="fade"
      onRequestClose={() => setConfirmDelete(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          {/* Shadow */}
          <View style={[styles.modalShadow]} />
          <View style={styles.modalContent}>
            <MemphisHen size={64} body={hen.color} crest={hen.crest} />
            <MTitle size={18} style={{ marginTop: 12, textAlign: 'center' }}>
              {`SUPPRIMER ${hen.name.toUpperCase()} ?`}
            </MTitle>
            <MMicro size={12} color={COLORS.ink} style={{ textAlign: 'center', marginTop: 6 }}>
              {`Cette action est irréversible.\n${hen.name} et tout son historique seront supprimés.`}
            </MMicro>
            <View style={styles.modalActions}>
              <MBtn
                label="Annuler"
                onPress={() => setConfirmDelete(false)}
                variant="ghost"
                style={{ flex: 1, marginRight: 8 }}
              />
              <MBtn
                label="🗑 Supprimer"
                onPress={handleDelete}
                color="#ff3b30"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.paper },
  miniMap: {
    height: 200,
    backgroundColor: COLORS.tealLt,
    overflow: 'hidden',
    borderBottomWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    left: 14,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  backText: { ...TYPOGRAPHY.display, fontSize: 24, color: COLORS.ink, lineHeight: 28 },
  miniHen: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -30 }, { translateY: -30 }],
    zIndex: 5,
  },
  content: {
    padding: 16,
    backgroundColor: COLORS.paper,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: -36,
    marginBottom: 16,
    gap: 12,
  },
  avatarCard: {
    width: 86,
    height: 86,
    borderRadius: BORDER.radius.xl,
    backgroundColor: COLORS.pink,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ink,
    shadowOffset: { width: SHADOW.lg.offset, height: SHADOW.lg.offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
    zIndex: 5,
  },
  identityInfo: { flex: 1, paddingBottom: 4 },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    margin: 0,
  },
  statValue: {
    ...TYPOGRAPHY.display,
    fontSize: 22,
    textTransform: 'uppercase',
  },
  graphHeader: { padding: 10, paddingBottom: 4 },
  graphBars: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 10,
    gap: 6,
  },
  barCol: { flex: 1, alignItems: 'center', gap: 4 },
  barTrack: { height: 48, justifyContent: 'flex-end' },
  barFill: {
    height: 48,
    width: '100%',
    backgroundColor: COLORS.yellow,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    borderRadius: 4,
    shadowColor: COLORS.ink,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  barEmpty: {
    height: 8,
    width: '100%',
    backgroundColor: '#e7e7e3',
    borderRadius: 4,
  },
  journalSection: { marginTop: 16 },
  journalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 6,
  },
  deleteBtn: {
    marginTop: 24,
    marginBottom: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.widthThick,
    borderColor: '#ff3b30',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  deleteBtnText: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 13,
    color: '#ff3b30',
    textTransform: 'uppercase',
  },
  // Modale
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    position: 'relative',
    marginBottom: 8,
    marginRight: 8,
  },
  modalShadow: {
    position: 'absolute',
    top: 8, left: 8, right: -8, bottom: -8,
    backgroundColor: COLORS.ink,
    borderRadius: BORDER.radius.xl,
  },
  modalContent: {
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.xl,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    padding: 24,
    alignItems: 'center',
    zIndex: 1,
  },
  modalActions: {
    flexDirection: 'row',
    marginTop: 20,
    width: '100%',
  },
});

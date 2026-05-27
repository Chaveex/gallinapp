import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, BORDER, TYPOGRAPHY, SHADOW } from '../../constants/tokens';
import { useNewHenStore } from '../../store/newHenStore';
import { BREEDS, HEN_AGES } from '../../data/mockHens';
import { CrestType, HenAge } from '../../types';
import MProgressBar from '../../components/memphis/MProgressBar';
import MTitle from '../../components/memphis/MTitle';
import MMicro from '../../components/memphis/MMicro';
import MBtn from '../../components/memphis/MBtn';
import MChip from '../../components/memphis/MChip';
import MemphisHen from '../../components/memphis/MemphisHen';

const BODY_COLORS = ['#ffffff', '#222222', '#fff37a', '#b8b09a', '#ffd6a5'];
const CRESTS: CrestType[] = ['simple', 'mohawk', 'pompon', 'tuft'];

export default function AddInfo() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useNewHenStore();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹</Text></TouchableOpacity>
          <MMicro size={12}>2 / 4</MMicro>
        </View>
        <MTitle size={22} style={{ marginTop: 4 }}>INFOS POULE</MTitle>
        <MProgressBar steps={4} current={2} />
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 80 }]}>
        {/* Nom */}
        <MMicro size={11} bold color={COLORS.ink} style={{ marginBottom: 6, textTransform: 'uppercase' }}>Nom</MMicro>
        <View style={{ marginBottom: SHADOW.sm.offset }}>
          <View style={{ position: 'absolute', top: SHADOW.sm.offset, left: SHADOW.sm.offset, right: -SHADOW.sm.offset, bottom: -SHADOW.sm.offset, backgroundColor: COLORS.ink, borderRadius: BORDER.radius.pill }} />
          <TextInput
            style={styles.nameInput}
            value={store.name}
            onChangeText={(t) => store.setName(t.toUpperCase())}
            placeholder="COCOTTE"
            placeholderTextColor={COLORS.muted}
            maxLength={20}
            autoCapitalize="characters"
          />
        </View>

        {/* Race */}
        <MMicro size={11} bold color={COLORS.ink} style={{ marginTop: 16, marginBottom: 6, textTransform: 'uppercase' }}>Race</MMicro>
        <View style={styles.grid3}>
          {BREEDS.map((breed) => {
            const active = store.breed === breed;
            return (
              <TouchableOpacity
                key={breed}
                onPress={() => store.setBreed(breed)}
                style={[styles.breedCard, active && styles.breedCardActive]}
              >
                <MemphisHen size={44} body={store.color} crest={store.crest} />
                <MMicro size={10.5} bold={active} color={COLORS.ink}>{breed}</MMicro>
                {active && <View style={styles.checkCircle}><Text style={styles.checkText}>✓</Text></View>}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Couleur */}
        <MMicro size={11} bold color={COLORS.ink} style={{ marginTop: 16, marginBottom: 6, textTransform: 'uppercase' }}>Couleur</MMicro>
        <View style={styles.colorsRow}>
          {BODY_COLORS.map((c) => {
            const active = store.color === c;
            return (
              <TouchableOpacity
                key={c}
                onPress={() => store.setColor(c)}
                style={[
                  styles.colorCircle,
                  { backgroundColor: c },
                  active && styles.colorCircleActive,
                ]}
              >
                {active && <Text style={styles.checkText}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Âge */}
        <MMicro size={11} bold color={COLORS.ink} style={{ marginTop: 16, marginBottom: 6, textTransform: 'uppercase' }}>Âge</MMicro>
        <View style={styles.chipsRow}>
          {HEN_AGES.map((age) => (
            <TouchableOpacity key={age} onPress={() => store.setAge(age as HenAge)}>
              <MChip
                label={age}
                color={store.age === age ? COLORS.pink : COLORS.paper}
                textColor={store.age === age ? COLORS.white : COLORS.ink}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* CTAs */}
      <View style={[styles.ctas, { paddingBottom: insets.bottom + 16 }]}>
        <MBtn label="← Retour" onPress={() => router.back()} variant="ghost" style={{ flex: 1, marginRight: 8 }} />
        <MBtn
          label="Avatar →"
          onPress={() => router.push('/add/avatar')}
          color={COLORS.pink}
          disabled={!store.name.trim()}
          style={{ flex: 2 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper },
  header: { paddingHorizontal: 20, paddingBottom: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  back: { ...TYPOGRAPHY.display, fontSize: 28, color: COLORS.ink },
  content: { paddingHorizontal: 18 },
  nameInput: {
    ...TYPOGRAPHY.display,
    fontSize: 20,
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    paddingHorizontal: 20,
    paddingVertical: 14,
    color: COLORS.ink,
    zIndex: 1,
  },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  breedCard: {
    width: '30%',
    alignItems: 'center',
    padding: 8,
    borderRadius: BORDER.radius.md,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
    position: 'relative',
  },
  breedCardActive: {
    borderWidth: 3.5,
    backgroundColor: COLORS.pinkLt,
    shadowColor: COLORS.ink,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  checkCircle: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.pink,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.ink,
  },
  checkText: { ...TYPOGRAPHY.bodyBold, fontSize: 10, color: COLORS.white },
  colorsRow: { flexDirection: 'row', gap: 10 },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
  colorCircleActive: {
    borderWidth: 3.5,
    shadowColor: COLORS.pink,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ctas: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 12 },
});

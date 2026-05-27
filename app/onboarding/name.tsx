import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MBtn from '../../components/memphis/MBtn';
import MProgressBar from '../../components/memphis/MProgressBar';
import MemphisHen from '../../components/memphis/MemphisHen';
import { COLORS, BORDER, TYPOGRAPHY, SHADOW } from '../../constants/tokens';
import { useFlockStore } from '../../store/flockStore';

export default function OnboardingName() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('Mon Poulailler');
  const setFlockName = useFlockStore((s) => s.setFlockName);
  const markOnboardingDone = useFlockStore((s) => s.markOnboardingDone);

  function handleDone() {
    const trimmed = name.trim() || 'Mon Poulailler';
    setFlockName(trimmed);
    markOnboardingDone();
    router.replace('/(tabs)');
  }

  return (
    <View style={styles.screen}>
      <MTerrainDots />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.step}>3 / 3</Text>
        <Text style={styles.title}>NOMME TON{'\n'}CHEPTEL</Text>
        <MProgressBar steps={3} current={3} />
      </View>

      {/* Contenu */}
      <View style={styles.content}>
        {/* Poules décoratives */}
        <View style={styles.hensRow}>
          {['#222222', '#ffffff', '#fff37a'].map((color, i) => (
            <View key={i} style={[styles.henCard, { transform: [{ rotate: `${(i - 1) * 8}deg` }] }]}>
              <MemphisHen size={64} body={color} crest={i === 1 ? 'pompon' : 'simple'} />
            </View>
          ))}
        </View>

        {/* Champ nom */}
        <View style={styles.inputWrap}>
          <View style={styles.inputShadow} />
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={(t) => setName(t.toUpperCase())}
            placeholder="MON POULAILLER"
            placeholderTextColor={COLORS.muted}
            maxLength={30}
            autoCapitalize="characters"
            autoFocus
            selectTextOnFocus
          />
        </View>

        <Text style={styles.hint}>
          Ce nom apparaîtra sur ta carte et tes notifications.
        </Text>

        {/* CTA */}
        <MBtn
          label="C'est parti ! 🐔"
          onPress={handleDone}
          color={COLORS.pink}
          size="lg"
          style={{ alignSelf: 'center', marginTop: 32 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.tealLt,
  },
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
    fontSize: 26,
    color: COLORS.ink,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    zIndex: 10,
  },
  hensRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 24,
    gap: 12,
  },
  henCard: {
    width: 80,
    height: 80,
    borderRadius: BORDER.radius.md,
    backgroundColor: COLORS.paper,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputWrap: {
    width: '100%',
    marginTop: 8,
  },
  inputShadow: {
    position: 'absolute',
    top: SHADOW.sm.offset,
    left: SHADOW.sm.offset,
    right: -SHADOW.sm.offset,
    bottom: -SHADOW.sm.offset,
    backgroundColor: COLORS.ink,
    borderRadius: BORDER.radius.pill,
  },
  input: {
    ...TYPOGRAPHY.display,
    fontSize: 22,
    color: COLORS.ink,
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    paddingHorizontal: 24,
    paddingVertical: 16,
    textAlign: 'center',
    zIndex: 1,
  },
  hint: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 10,
  },
});

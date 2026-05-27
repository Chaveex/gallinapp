import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MTerrainDots from '../../components/memphis/MTerrainDots';
import MemphisHen from '../../components/memphis/MemphisHen';
import MBtn from '../../components/memphis/MBtn';
import MShape from '../../components/memphis/MShape';
import { COLORS, BORDER, TYPOGRAPHY } from '../../constants/tokens';

export default function OnboardingWelcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <MTerrainDots />

      {/* Formes décoratives */}
      <MShape type="star" size={40} color={COLORS.yellow} style={styles.decoStar} />
      <MShape type="circle" size={30} color={COLORS.pink} style={styles.decoCircle} />
      <MShape type="triangle" size={28} color={COLORS.purple} style={styles.decoTriangle} />

      {/* Contenu centré */}
      <View style={[styles.content, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
        {/* Hero poule */}
        <View style={styles.henWrap}>
          <View style={styles.henCard}>
            <MemphisHen size={120} body={COLORS.yellow} crest="pompon" accent={COLORS.pink} />
          </View>
        </View>

        {/* Titre */}
        <Text style={styles.title}>GALLINAPP</Text>
        <Text style={styles.subtitle}>Ton poulailler{'\n'}dans la poche 🐔</Text>

        {/* Description */}
        <View style={styles.descCard}>
          <Text style={styles.descText}>
            Suis tes poules, leur ponte, leur santé.{'\n'}
            Dis bonjour à ton cheptel connecté !
          </Text>
        </View>

        {/* CTA */}
        <MBtn
          label="Créer mon poulailler →"
          onPress={() => router.push('/onboarding/place')}
          color={COLORS.pink}
          size="lg"
          style={{ alignSelf: 'center', marginTop: 24 }}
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
  decoStar: {
    position: 'absolute',
    top: 60,
    right: 30,
    zIndex: 5,
  },
  decoCircle: {
    position: 'absolute',
    top: 80,
    left: 20,
    zIndex: 5,
  },
  decoTriangle: {
    position: 'absolute',
    bottom: 120,
    right: 20,
    zIndex: 5,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 10,
  },
  henWrap: {
    marginBottom: 24,
  },
  henCard: {
    width: 160,
    height: 160,
    borderRadius: BORDER.radius.xl,
    backgroundColor: COLORS.yellowLt,
    borderWidth: 3,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    // shadow lg
    shadowColor: COLORS.ink,
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
  },
  title: {
    ...TYPOGRAPHY.display,
    fontSize: 48,
    color: COLORS.ink,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  subtitle: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 18,
    color: COLORS.ink,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  descCard: {
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.lg,
    borderWidth: 2.5,
    borderColor: COLORS.ink,
    padding: 16,
    alignItems: 'center',
  },
  descText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
});

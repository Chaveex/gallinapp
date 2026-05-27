import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY, shadowStyle } from '../../constants/tokens';

interface MTopBarProps {
  flockName: string;
  hasNotif?: boolean;
  onBellPress?: () => void;
  onAvatarPress?: () => void;
}

const MTopBar: React.FC<MTopBarProps> = ({
  flockName,
  hasNotif = false,
  onBellPress,
  onAvatarPress,
}) => {
  const shadowOffset = SHADOW.sm.offset;

  return (
    <View style={{ marginBottom: shadowOffset, marginRight: shadowOffset }}>
      {/* Shadow */}
      <View style={[shadowStyle(shadowOffset, COLORS.ink, BORDER.radius.lg), { zIndex: 0 }]} />
      {/* Card */}
      <View style={styles.card}>
        {/* Avatar utilisateur */}
        <TouchableOpacity onPress={onAvatarPress} style={styles.avatarBtn} activeOpacity={0.8}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
        </TouchableOpacity>

        {/* Nom du cheptel */}
        <Text style={styles.title} numberOfLines={1}>
          {flockName}
        </Text>

        {/* Bouton cloche */}
        <View style={{ marginBottom: SHADOW.sm.offset, marginRight: SHADOW.sm.offset }}>
          <View style={[shadowStyle(SHADOW.sm.offset, COLORS.ink, BORDER.radius.pill), { zIndex: 0 }]} />
          <TouchableOpacity
            onPress={onBellPress}
            activeOpacity={0.8}
            style={styles.bellBtn}
          >
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
          {hasNotif && <View style={styles.notifBadge} />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.paper,
    borderRadius: BORDER.radius.lg,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    paddingHorizontal: 12,
    paddingVertical: 8,
    zIndex: 1,
  },
  avatarBtn: {
    marginRight: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
  },
  avatarText: {
    ...TYPOGRAPHY.display,
    fontSize: 18,
    color: COLORS.white,
    textTransform: 'uppercase',
  },
  title: {
    ...TYPOGRAPHY.display,
    fontSize: 16,
    color: COLORS.ink,
    textTransform: 'uppercase',
    flex: 1,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: BORDER.radius.pill,
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    zIndex: 1,
  },
  bellIcon: {
    fontSize: 20,
  },
  notifBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.pink,
    borderWidth: 2,
    borderColor: COLORS.ink,
    zIndex: 2,
  },
});

export default MTopBar;

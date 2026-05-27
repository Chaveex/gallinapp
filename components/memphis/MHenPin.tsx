import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MemphisHen from './MemphisHen';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY } from '../../constants/tokens';
import { Hen } from '../../types';

interface MHenPinProps {
  hen: Hen;
  selected?: boolean;
  onPress: () => void;
}

const MHenPin: React.FC<MHenPinProps> = ({ hen, selected = false, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.container}>
      {/* Ring sélection */}
      {selected && (
        <View style={styles.selectionRing} />
      )}
      {/* Avatar */}
      <View style={[styles.avatar, selected && styles.avatarSelected]}>
        <MemphisHen
          pose="top"
          size={40}
          body={hen.color}
          crest={hen.crest}
          beak={hen.beak}
          pattern={hen.pattern}
          accent={hen.accent}
        />
      </View>
      {/* Label pill */}
      <View style={styles.labelPill}>
        <Text style={styles.labelText} numberOfLines={1}>
          {hen.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 64,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSelected: {
    backgroundColor: 'rgba(255, 79, 163, 0.10)',
    borderRadius: 28,
    borderWidth: 3,
    borderColor: COLORS.pink,
  },
  selectionRing: {
    position: 'absolute',
    top: -12,
    left: -12,
    right: -12,
    bottom: -4,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: COLORS.pink,
    borderStyle: 'solid',
    opacity: 0.6,
  },
  labelPill: {
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    paddingHorizontal: 6,
    paddingVertical: 2,
    // shadow sm
    shadowColor: COLORS.ink,
    shadowOffset: { width: SHADOW.sm.offset, height: SHADOW.sm.offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
    maxWidth: 64,
  },
  labelText: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 9,
    color: COLORS.ink,
    textAlign: 'center',
  },
});

export default MHenPin;

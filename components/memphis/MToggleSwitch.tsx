import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY, shadowStyle } from '../../constants/tokens';

interface MToggleSwitchProps {
  options: [string, string];
  active: 0 | 1;
  onChange: (idx: 0 | 1) => void;
}

const MToggleSwitch: React.FC<MToggleSwitchProps> = ({ options, active, onChange }) => {
  const offset = SHADOW.sm.offset;

  return (
    <View style={{ marginBottom: offset, marginRight: offset }}>
      <View style={[shadowStyle(offset, COLORS.ink, BORDER.radius.pill), { zIndex: 0 }]} />
      <View style={styles.pill}>
        {options.map((label, i) => {
          const isActive = i === active;
          return (
            <TouchableOpacity
              key={label}
              onPress={() => onChange(i as 0 | 1)}
              activeOpacity={0.8}
              style={[
                styles.item,
                isActive && styles.itemActive,
              ]}
            >
              <Text style={[styles.text, isActive ? styles.textActive : styles.textInactive]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    padding: 3,
    zIndex: 1,
  },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: BORDER.radius.pill,
  },
  itemActive: {
    backgroundColor: COLORS.ink,
  },
  text: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  textActive: {
    color: COLORS.paper,
  },
  textInactive: {
    color: COLORS.ink,
  },
});

export default MToggleSwitch;

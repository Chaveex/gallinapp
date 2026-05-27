import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY, shadowStyle } from '../../constants/tokens';

interface MChipProps {
  label: string;
  color?: string;
  textColor?: string;
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
}

const MChip: React.FC<MChipProps> = ({
  label,
  color = COLORS.yellow,
  textColor = COLORS.ink,
  size = 'md',
  style,
}) => {
  const offset = SHADOW.sm.offset;
  const fontSize = size === 'sm' ? 10 : 12;
  const px = size === 'sm' ? 8 : 12;
  const py = size === 'sm' ? 3 : 5;

  return (
    <View style={[{ marginBottom: offset, marginRight: offset }, style]}>
      <View style={shadowStyle(offset, COLORS.ink, BORDER.radius.pill)} />
      <View
        style={[
          styles.chip,
          {
            backgroundColor: color,
            paddingHorizontal: px,
            paddingVertical: py,
          },
        ]}
      >
        <Text style={[TYPOGRAPHY.bodyBold, { fontSize, color: textColor }]}>
          {label}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    zIndex: 1,
  },
});

export default MChip;

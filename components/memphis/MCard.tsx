import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { COLORS, BORDER, SHADOW, shadowStyle } from '../../constants/tokens';

interface MCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  shadowSize?: 'sm' | 'md' | 'lg';
  bgColor?: string;
  borderWidth?: number;
}

const MCard: React.FC<MCardProps> = ({
  children,
  style,
  radius = BORDER.radius.md,
  shadowSize = 'md',
  bgColor = COLORS.paper,
  borderWidth = BORDER.width,
}) => {
  const sh = SHADOW[shadowSize];
  const offset = sh.offset;

  return (
    <View style={[{ marginBottom: offset, marginRight: offset }, style]}>
      {/* Shadow layer */}
      <View
        style={[
          shadowStyle(offset, COLORS.ink, radius),
          { zIndex: 0 },
        ]}
      />
      {/* Content layer */}
      <View
        style={[
          styles.content,
          {
            backgroundColor: bgColor,
            borderRadius: radius,
            borderWidth,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    borderColor: COLORS.ink,
    overflow: 'hidden',
    zIndex: 1,
  },
});

export default MCard;

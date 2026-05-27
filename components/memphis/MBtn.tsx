import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY, shadowStyle } from '../../constants/tokens';

type BtnVariant = 'filled' | 'ghost' | 'ink';

interface MBtnProps {
  label: string;
  onPress: () => void;
  variant?: BtnVariant;
  color?: string;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const MBtn: React.FC<MBtnProps> = ({
  label,
  onPress,
  variant = 'filled',
  color = COLORS.pink,
  textColor,
  style,
  disabled = false,
  size = 'md',
}) => {
  const offset = SHADOW.sm.offset;
  const radius = BORDER.radius.pill;
  const fontSize = size === 'sm' ? 12 : size === 'lg' ? 16 : 14;
  const py = size === 'sm' ? 8 : size === 'lg' ? 16 : 12;
  const px = size === 'sm' ? 14 : size === 'lg' ? 28 : 20;

  const bgColor =
    variant === 'ghost' ? 'transparent'
    : variant === 'ink'  ? COLORS.ink
    : color;

  const txtColor =
    textColor ??
    (variant === 'ghost' ? COLORS.ink
    : variant === 'ink'  ? COLORS.paper
    : COLORS.white);

  return (
    <View style={[{ marginBottom: offset, marginRight: offset }, style, disabled && { opacity: 0.5 }]}>
      <View style={shadowStyle(offset, COLORS.ink, radius)} />
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
        style={[
          styles.btn,
          {
            backgroundColor: bgColor,
            paddingVertical: py,
            paddingHorizontal: px,
            borderWidth: variant === 'ghost' ? BORDER.widthThick : BORDER.width,
          },
        ]}
      >
        <Text style={[TYPOGRAPHY.bodyBold, { fontSize, color: txtColor, textTransform: 'uppercase' }]}>
          {label}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  btn: {
    borderRadius: BORDER.radius.pill,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});

export default MBtn;

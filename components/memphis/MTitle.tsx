import React from 'react';
import { Text, StyleSheet, StyleProp, TextStyle } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/tokens';

interface MTitleProps {
  children: React.ReactNode;
  size?: number;
  color?: string;
  uppercase?: boolean;
  style?: StyleProp<TextStyle>;
}

const MTitle: React.FC<MTitleProps> = ({
  children,
  size = 18,
  color = COLORS.ink,
  uppercase = true,
  style,
}) => (
  <Text
    style={[
      TYPOGRAPHY.display,
      {
        fontSize: size,
        color,
        ...(uppercase && { textTransform: 'uppercase' as const }),
      },
      style,
    ]}
  >
    {children}
  </Text>
);

export default MTitle;

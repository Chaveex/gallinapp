import React from 'react';
import { Text, StyleProp, TextStyle } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/tokens';

interface MMicroProps {
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  bold?: boolean;
}

const MMicro: React.FC<MMicroProps> = ({
  children,
  size = 11,
  color = COLORS.muted,
  style,
  bold = false,
}) => (
  <Text
    style={[
      bold ? TYPOGRAPHY.bodyBold : TYPOGRAPHY.body,
      { fontSize: size, color },
      style,
    ]}
  >
    {children}
  </Text>
);

export default MMicro;
